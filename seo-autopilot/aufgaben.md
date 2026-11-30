# SEO-Autopilot – geplante Aufgaben

Beide Aufgaben laufen als geplante Cloud-Aufgaben auf claude.ai (jede Ausführung startet eine frische Sitzung).
Der Text unten ist genau das, was jede Ausführung als Auftrag bekommt.

## Gemeinsame Vereinbarungen (Schritt 1)

- Website: https://www.scale-z.ch/
- Code: GitHub `modern99/scalez-website` (Vite + React SPA, Cloudflare Pages). Push auf `main` löst automatisch Build und Deploy aus.
- Reparaturen gehen **direkt live**: committen und auf `main` pushen, ohne vorheriges OK.
- Commits, die nur `seo-autopilot/` betreffen (Berichte, Baselines), tragen `[CF-Pages-Skip]` in der Commit-Nachricht, damit kein unnötiger Deploy startet.

---

## SEO-Check (täglich 6:50 Uhr Zürich)

```
SEO-Check für https://www.scale-z.ch/ (SEO-Autopilot, täglicher Lauf).

Vereinbarungen: Website https://www.scale-z.ch/. Code liegt in GitHub modern99/scalez-website (Vite + React SPA auf Cloudflare Pages, Push auf main = automatischer Deploy). Reparaturen gehen DIREKT LIVE: auf main committen und pushen, ohne Rückfrage. Commits, die nur seo-autopilot/ betreffen, mit "[CF-Pages-Skip]" in der Nachricht.

1. Vorbereitung
   - Repository mit add_repo (owner modern99, repo scalez-website, access push) anhängen, nach /home/user/scalez-website klonen und mit register_repo_root registrieren.
   - Claude-SEO-Plugin installieren: `claude plugin marketplace add AgriciDaniel/claude-seo` und `claude plugin install claude-seo@agricidaniel-claude-seo --scope user` (bei Fehler zu --print: `env -u CLAUDECODE` davorsetzen).
   - `cd /home/user/scalez-website && source seo-autopilot/env.sh && "$SEO" setup`. env.sh muss in jedem Bash-Aufruf neu gesourct werden. Die Anleitungen der Plugin-Befehle stehen in "$CLAUDE_PLUGIN_ROOT/skills/<skill>/SKILL.md" – lies sie und halte dich daran.
2. Seitenliste: seo-autopilot/seiten.txt aus der Live-Sitemap https://www.scale-z.ch/sitemap.xml neu schreiben (höchstens 200 URLs, abrufen nur über "$SEO" run fetch_page.py). Für neue URLs ohne Baseline: `"$SEO" run drift_baseline.py <url> --skip-cwv`.
3. /seo drift compare --skip-cwv für jede Seite aus seo-autopilot/seiten.txt (`"$SEO" run drift_compare.py <url> --skip-cwv`).
4. /seo technical für die Startseite nach skills/seo-technical/SKILL.md (ohne Core Web Vitals, falls kein API-Schlüssel).
5. Zusätzlich für jede URL im rohen HTML (ohne JavaScript) prüfen: Statuscode, Titel und Beschreibung vorhanden und seitenübergreifend eindeutig, kein falsches noindex, Canonical zeigt auf die eigene URL, interne Links führen nicht ins Leere, Sitemap enthält nur erreichbare, indexierbare URLs.
6. Reparieren, aber NUR diese Fehlerarten: kaputte Links, fehlende oder doppelte Titel und Beschreibungen, falsches noindex oder canonical, Sitemap-Fehler. Titel/Beschreibungen fester Seiten stehen in src/data/pageMeta.ts, Jobs und Blogartikel in src/data/content.ts, Sitemap und statische Köpfe in scripts/prerender.ts. Halte dich an CLAUDE.md des Repos. Keine Fakten über ScaleZ erfinden. Vor dem Push muss `npm ci && npm run build` fehlerfrei durchlaufen. Dann auf main committen und pushen.
7. Nach einem Push ca. 3 Minuten warten, live prüfen, dass die Reparatur angekommen ist, und für jede geänderte Seite `"$SEO" run drift_baseline.py <url> --skip-cwv` neu anlegen.
8. Kurzen Bericht auf Deutsch nach seo-autopilot/berichte/JJJJ-MM-TT-seo-check.md schreiben: geprüfte Seiten, Funde (mit URL), was repariert wurde (Commit), was offen ist. Bericht, seiten.txt und seo-autopilot/drift/baselines.db committen ("[CF-Pages-Skip]") und auf main pushen.
Bei Push-Konflikten: `git fetch --depth=50 origin main` und rebase, nie force-push.
```

---

## SEO-Konkurrenz (montags 7:45 Uhr Zürich)

```
SEO-Konkurrenz für https://www.scale-z.ch/ (SEO-Autopilot, wöchentlicher Lauf).

Vereinbarungen: Website https://www.scale-z.ch/. Code liegt in GitHub modern99/scalez-website (Vite + React SPA auf Cloudflare Pages, Push auf main = automatischer Deploy). Änderungen gehen DIREKT LIVE: auf main committen und pushen, ohne Rückfrage. Commits, die nur seo-autopilot/ betreffen, mit "[CF-Pages-Skip]" in der Nachricht.

1. Vorbereitung
   - Repository mit add_repo (owner modern99, repo scalez-website, access push) anhängen, nach /home/user/scalez-website klonen und mit register_repo_root registrieren.
   - Claude-SEO-Plugin installieren: `claude plugin marketplace add AgriciDaniel/claude-seo` und `claude plugin install claude-seo@agricidaniel-claude-seo --scope user` (bei Fehler zu --print: `env -u CLAUDECODE` davorsetzen).
   - `cd /home/user/scalez-website && source seo-autopilot/env.sh && "$SEO" setup`. env.sh muss in jedem Bash-Aufruf neu gesourct werden. Die Anleitungen stehen in "$CLAUDE_PLUGIN_ROOT/skills/<skill>/SKILL.md" – lies sie und halte dich daran.
2. `"$SEO" run google_auth.py --check`. Ist kein Search-Console-Zugang eingerichtet (Umgebungsvariable GOOGLE_SEO_SA_JSON_B64 fehlt): kurzen Bericht schreiben, dass die Google-Verbindung fehlt und wie sie eingerichtet wird (Abschnitt "Google verbinden" in seo-autopilot/aufgaben.md), committen, pushen, fertig.
3. /seo google gsc für scale-z.ch (skills/seo-google/SKILL.md, `gsc_query.py --domain scale-z.ch`, letzte 28 Tage, Dimensionen Suchbegriff und Seite). Davon die drei Suchbegriffe mit durchschnittlicher Position 8 bis 20 und den meisten Impressionen wählen, jeweils mit der Seite von scale-z.ch, die dafür rankt.
4. Für jeden Suchbegriff /seo content-brief im Modus "bestehende Seite verbessern" (skills/seo-content-brief/SKILL.md) mit dieser Seite: Was machen die Top 5 bei Google besser (Suchintention, Abdeckung der Unterthemen, Titel/Beschreibung, Überschriften, Antworten auf typische Fragen, interne Links)?
5. Genau diese Stellen auf der Seite verbessern. Feste Seiten: src/pages/* und src/data/pageMeta.ts. Blogartikel und Jobs: src/data/content.ts (Format laut CLAUDE.md). KEINE Fakten über das Angebot von ScaleZ erfinden: Leistungen, Zahlen, Preise, Fristen, Referenzen, Standorte nur verwenden, wenn sie schon auf der Website stehen. Allgemeines Fachwissen nur mit belastbarer Quelle. Stelleninserate inhaltlich nicht verändern. `npm ci && npm run build` muss fehlerfrei sein, dann auf main committen und pushen. Nach dem Deploy (ca. 3 Min.) für geänderte Seiten `"$SEO" run drift_baseline.py <url> --skip-cwv`.
6. Kurzen Bericht auf Deutsch nach seo-autopilot/berichte/JJJJ-MM-TT-seo-konkurrenz.md: die drei Suchbegriffe mit Position, Impressionen, Klicks, Seite; was die Top 5 besser machen; was geändert wurde (Commit). Bericht und baselines.db committen ("[CF-Pages-Skip]") und pushen.
Bei Push-Konflikten: `git fetch --depth=50 origin main` und rebase, nie force-push.
```

---

## Google verbinden (für SEO-Konkurrenz)

1. https://console.cloud.google.com → Projekt „Claude SEO“ anlegen → **APIs & Dienste › Bibliothek** → „Google Search Console API“ aktivieren.
2. Falls „Erstellen von Dienstkontoschlüsseln ist deaktiviert“: Organisation auswählen → **IAM** → dir die Rolle **Administrator für Organisationsrichtlinien** geben → Projekt „Claude SEO“ wählen → **Organisationsrichtlinien** → `iam.disableServiceAccountKeyCreation` → **Richtlinie verwalten** → *Übergeordnete Richtlinie überschreiben* → Regel *Erzwingung: Aus* → speichern.
3. **IAM & Verwaltung › Dienstkonten** → `claude-seo` anlegen → **Schlüssel › Neuen Schlüssel › JSON** herunterladen.
4. Search Console → scale-z.ch → **Einstellungen › Nutzer und Berechtigungen** → `client_email` aus der JSON-Datei mit Berechtigung *Uneingeschränkt* hinzufügen.
5. JSON-Datei base64-codieren (Mac: `base64 -i DATEI.json | tr -d '\n' | pbcopy`) und in der Cloud-Umgebung (Titelleiste › Umgebung › **Edit**) als Umgebungsvariable `GOOGLE_SEO_SA_JSON_B64` eintragen. Bei einer URL-Präfix-Property zusätzlich `GOOGLE_SEO_GSC_PROPERTY=https://www.scale-z.ch/`. Nie ins Repository legen.
