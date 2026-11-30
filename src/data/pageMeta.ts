// Titel und Beschreibungen der festen Seiten. Wird von den Seiten (Seo-Komponente)
// und von scripts/prerender.ts genutzt, damit Google die Werte schon im statischen
// HTML sieht, ohne JavaScript auszuführen. Neue feste Route: hier und in prerender.ts ergänzen.
export type PageMeta = { title: string; description: string };

export const PAGE_META = {
  "/": {
    title: "ScaleZ – Fachkräftevermittlung & Headhunting Zürich",
    description:
      "ScaleZ ist die Schweizer Recruiting-Boutique für Bauwesen, Immobilien, Gebäudetechnik und Industrie. Direkt, diskret, ergebnisorientiert – Sitz in Zürich.",
  },
  "/unternehmen": {
    title: "Personalvermittlung für Unternehmen – ScaleZ Zürich",
    description:
      "Diskrete Direktansprache, handverlesene Shortlist in unter 30 Tagen. ScaleZ besetzt Schlüsselpositionen in Bauwesen, Immobilien, Gebäudetechnik und Industrie.",
  },
  "/kandidaten": {
    title: "Diskret den nächsten Karriereschritt finden – ScaleZ",
    description:
      "ScaleZ vermittelt Fach- und Führungskräfte vertraulich in passende Positionen. Verdeckte Stellen, bessere Konditionen, keine Kosten für Kandidat:innen.",
  },
  "/jobs": {
    title: "Offene Stellen bei ScaleZ Partnern in der Schweiz",
    description:
      "Handverlesene Positionen in Bauwesen, Immobilien, Gebäudetechnik, Elektrotechnik und Industrie – vermittelt über ScaleZ aus Zürich.",
  },
  "/blog": {
    title: "Blog – Markt, Talent und Perspektive | ScaleZ",
    description:
      "Praxisnahe Einblicke, Markttrends und Know-how zu Recruiting, Karriere und der Besetzung anspruchsvoller Positionen in der DACH-Region.",
  },
  "/ueber-uns": {
    title: "Über ScaleZ – Schweizer Recruiting-Boutique",
    description:
      "Hinter ScaleZ stehen Menschen mit klarer Meinung und direktem Stil. Executive Search in Zürich für Bauwesen, Immobilien und Industrie.",
  },
  "/kontakt": {
    title: "Kontakt – ScaleZ GmbH Zürich",
    description:
      "Direkt mit ScaleZ in Kontakt: Kontaktformular, Telefon +41 79 704 60 00, E-Mail info@scale-z.ch. Antwort innerhalb von 48 Stunden.",
  },
  "/impressum": {
    title: "Impressum – ScaleZ GmbH",
    description:
      "Impressum der ScaleZ GmbH, Frankentalerstrasse 54, 8049 Zürich. Angaben zu Geschäftsführung und Handelsregister.",
  },
  "/datenschutz": {
    title: "Datenschutzerklärung – ScaleZ GmbH",
    description:
      "Wie ScaleZ Personendaten nach revDSG und DSGVO bearbeitet: Datenkategorien, Zwecke, Rechtsgrundlagen, Empfänger und Ihre Rechte.",
  },
} as const satisfies Record<string, PageMeta>;
