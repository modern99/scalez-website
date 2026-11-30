// Läuft nach `vite build` (siehe package.json): erzeugt pro Stellenanzeige eine
// statische HTML-Seite mit JobPosting-JSON-LD (Google for Jobs liest das Markup
// so ohne JavaScript-Rendering), dazu statische Köpfe (Titel, Beschreibung,
// Canonical) für alle festen Seiten und Blogartikel, und generiert die sitemap.xml.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blogPosts, jobPostings } from "../src/data/content";
import { PAGE_META } from "../src/data/pageMeta";
import { SITE_URL, buildJobPostingJsonLd, escapeHtml, jobUrl } from "../src/lib/jobPostingSchema";

const MARKER_START = "<!-- seo:defaults:start -->";
const MARKER_END = "<!-- seo:defaults:end -->";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");

function fail(message: string): never {
  console.error(`[prerender] FEHLER: ${message}`);
  process.exit(1);
}

function isValidIsoDate(value: string): boolean {
  return ISO_DATE_PATTERN.test(value) && !Number.isNaN(new Date(value).getTime());
}

function validateJobs(): void {
  const seen = new Set<string>();
  for (const job of jobPostings) {
    if (!SLUG_PATTERN.test(job.slug)) {
      fail(`Ungültiger Slug "${job.slug}" (nur lowercase, Ziffern, Bindestriche).`);
    }
    if (seen.has(job.slug)) {
      fail(`Doppelter Slug "${job.slug}".`);
    }
    seen.add(job.slug);
    if (!isValidIsoDate(job.datePosted)) {
      fail(`Job "${job.slug}": datePosted "${job.datePosted}" ist kein gültiges ISO-Datum (YYYY-MM-DD).`);
    }
    if (job.validThrough && !isValidIsoDate(job.validThrough)) {
      fail(`Job "${job.slug}": validThrough "${job.validThrough}" ist kein gültiges ISO-Datum (YYYY-MM-DD).`);
    }
  }
}

function truncate(text: string, max = 155): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

type HeadData = {
  title: string;
  description: string;
  canonical: string;
  type?: "website" | "article";
  jsonLd?: object | null;
};

function buildHead({ title: rawTitle, description: rawDescription, canonical, type = "website", jsonLd }: HeadData): string {
  const title = escapeHtml(rawTitle);
  const description = escapeHtml(truncate(rawDescription));
  const ogImage = `${SITE_URL}/og-image.png`;

  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:locale" content="de_CH" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:site_name" content="ScaleZ" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
  ];

  if (jsonLd) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
    );
  }

  return lines.map((line) => `    ${line}`).join("\n");
}

function buildJobHead(job: (typeof jobPostings)[number]): string {
  return buildHead({
    title: `${job.title} | ScaleZ Jobs`,
    description: job.teaser,
    canonical: jobUrl(job.slug),
    jsonLd: buildJobPostingJsonLd(job),
  });
}

function pageUrl(route: string): string {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

function replaceSeoDefaults(template: string, replacement: string): string {
  const start = template.indexOf(MARKER_START);
  const end = template.indexOf(MARKER_END);
  return template.slice(0, start) + replacement.trimStart() + template.slice(end + MARKER_END.length);
}

function isExpired(job: (typeof jobPostings)[number]): boolean {
  return Boolean(
    job.validThrough && new Date(`${job.validThrough}T23:59:59`).getTime() < Date.now(),
  );
}

const GERMAN_MONTHS: Record<string, number> = {
  januar: 1, februar: 2, "märz": 3, maerz: 3, april: 4, mai: 5, juni: 6,
  juli: 7, august: 8, september: 9, oktober: 10, november: 11, dezember: 12,
};

/** "16. Mai 2026" oder "2026-05-16" → "2026-05-16"; sonst undefined. */
function toIsoDate(value: string): string | undefined {
  const trimmed = value.trim();
  if (isValidIsoDate(trimmed)) return trimmed;
  const match = /^(\d{1,2})\.\s*([A-Za-zÄÖÜäöü]+)\s+(\d{4})$/.exec(trimmed);
  const month = match ? GERMAN_MONTHS[match[2].toLowerCase()] : undefined;
  if (!match || !month) return undefined;
  const iso = `${match[3]}-${String(month).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
  return isValidIsoDate(iso) ? iso : undefined;
}

function newest(dates: (string | undefined)[]): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1);
}

function sitemapEntry(loc: string, lastmod?: string): string {
  return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
}

function buildSitemap(): string {
  const activeJobs = jobPostings.filter((job) => !isExpired(job));
  const blogDates = new Map<string, string | undefined>();
  for (const post of blogPosts) {
    const iso = toIsoDate(post.publishedAt);
    if (!iso) {
      console.warn(`[prerender] Warnung: Blog "${post.slug}": publishedAt "${post.publishedAt}" nicht lesbar, kein lastmod.`);
    }
    blogDates.set(post.slug, iso);
  }

  // lastmod nur, wo ein verlässliches Datum existiert: Übersichtsseiten erhalten das
  // Datum des neuesten Eintrags. Die übrigen festen Seiten haben kein Änderungsdatum
  // in den Daten – ein geratenes lastmod würde Google eher schaden, daher weggelassen.
  const routeLastmod: Record<string, string | undefined> = {
    "/jobs": newest(activeJobs.map((job) => job.datePosted)),
    "/blog": newest([...blogDates.values()]),
  };

  const entries: string[] = [
    ...Object.keys(PAGE_META).map((route) =>
      sitemapEntry(`${SITE_URL}${route === "/" ? "/" : route}`, routeLastmod[route]),
    ),
    ...blogPosts.map((post) => sitemapEntry(`${SITE_URL}/blog/${post.slug}`, blogDates.get(post.slug))),
    ...activeJobs.map((job) => sitemapEntry(jobUrl(job.slug), job.datePosted)),
  ];

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries,
    `</urlset>`,
    ``,
  ].join("\n");
}

function main(): void {
  validateJobs();

  const templatePath = path.join(distDir, "index.html");
  const template = readFileSync(templatePath, "utf8");
  if (!template.includes(MARKER_START) || !template.includes(MARKER_END)) {
    fail(`SEO-Marker (${MARKER_START} / ${MARKER_END}) fehlen in dist/index.html.`);
  }

  mkdirSync(path.join(distDir, "jobs"), { recursive: true });
  for (const job of jobPostings) {
    const html = replaceSeoDefaults(template, buildJobHead(job));
    writeFileSync(path.join(distDir, "jobs", `${job.slug}.html`), html, "utf8");
  }

  // Feste Seiten: "/kontakt" → kontakt.html (Cloudflare Pages liefert /kontakt ohne
  // Endung aus). Sonst sähen Crawler ohne JavaScript überall dieselben Standard-
  // Metadaten aus index.html. "/" bleibt index.html: Die Datei ist zugleich der
  // SPA-Fallback für unbekannte URLs und darf daher kein Canonical tragen; ihre
  // Standardwerte in index.html entsprechen PAGE_META["/"].
  for (const [route, meta] of Object.entries(PAGE_META)) {
    if (route === "/") continue;
    const html = replaceSeoDefaults(template, buildHead({ ...meta, canonical: pageUrl(route) }));
    writeFileSync(path.join(distDir, `${route.slice(1)}.html`), html, "utf8");
  }

  mkdirSync(path.join(distDir, "blog"), { recursive: true });
  for (const post of blogPosts) {
    if (!SLUG_PATTERN.test(post.slug)) {
      fail(`Ungültiger Blog-Slug "${post.slug}" (nur lowercase, Ziffern, Bindestriche).`);
    }
    const html = replaceSeoDefaults(
      template,
      buildHead({
        title: `${post.title} | ScaleZ Blog`,
        description: post.teaser ?? post.title,
        canonical: `${SITE_URL}/blog/${post.slug}`,
        type: "article",
      }),
    );
    writeFileSync(path.join(distDir, "blog", `${post.slug}.html`), html, "utf8");
  }

  // 404-Seite: Cloudflare Pages liefert dist/404.html mit HTTP-Status 404 für alle
  // URLs ohne passende Datei (es gibt bewusst keinen SPA-Fallback in _redirects).
  // Die React-App rendert dort NotFound. noindex steht schon im statischen HTML,
  // damit Google unbekannte URLs nicht als Kopie der Startseite (Soft-404) sieht.
  const ROBOTS_INDEX = /<meta name="robots" content="[^"]*" \/>/;
  if (!ROBOTS_INDEX.test(template)) {
    fail('Robots-Meta-Tag in dist/index.html nicht gefunden (für 404.html benötigt).');
  }
  const notFoundHead = buildHead({
    title: "Seite nicht gefunden – ScaleZ",
    description: "Die angeforderte Seite existiert nicht. Zurück zur Startseite.",
    canonical: `${SITE_URL}/`,
  }).replace(/\n\s*<link rel="canonical"[^>]*>/, "");
  const notFoundHtml = replaceSeoDefaults(template, notFoundHead).replace(
    ROBOTS_INDEX,
    '<meta name="robots" content="noindex, follow" />',
  );
  writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

  const sitemap = buildSitemap();
  writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

  // Admin-Seite: Turnstile-Sitekey (Build-Env) in den Platzhalter injizieren
  const adminPath = path.join(distDir, "admin", "index.html");
  if (existsSync(adminPath)) {
    const adminHtml = readFileSync(adminPath, "utf8");
    const siteKey = process.env.VITE_TURNSTILE_SITE_KEY ?? "";
    writeFileSync(adminPath, adminHtml.replace("__TURNSTILE_SITE_KEY__", siteKey), "utf8");
    console.log(`[prerender] Admin-Seite: Turnstile-Sitekey ${siteKey ? "injiziert" : "leer (Widget deaktiviert)"}.`);
  }

  const urlCount = (sitemap.match(/<loc>/g) ?? []).length;
  console.log(
    `[prerender] ${Object.keys(PAGE_META).length} feste Seite(n), ${blogPosts.length} Blog-Seite(n) und ${jobPostings.length} Job-Seite(n) geschrieben, sitemap.xml mit ${urlCount} URLs generiert.`,
  );
}

main();
