export interface JobPosting {
  slug: string;
  title: string;
  region: string;
  employmentType: string;
  focus: string;
  teaser: string;
  compensation: string;
  startDate: string;
  tasks: string[];
  requirements: string[];
  /** Optional: Benefits/Vorteile, werden auf der Detailseite als dritte Spalte angezeigt */
  benefits?: string[];
  /** Optional: Schlussabsatz(-Absätze), erscheint am Ende der Detailseite */
  closingNote?: string[];
  note: string;
  /** Publikationsdatum im ISO-Format "YYYY-MM-DD" – Pflicht für Google for Jobs */
  datePosted: string;
  /** Bewerbungsfrist im ISO-Format "YYYY-MM-DD" – weglassen, wenn offen */
  validThrough?: string;
  /** Ort für Google Jobs, z.B. "Zürich" */
  addressLocality?: string;
  /** Kantonskürzel für Google Jobs, z.B. "ZH" */
  addressRegion?: string;
  /** Ländercode, Default "CH" – nur setzen, wenn nicht Schweiz */
  addressCountry?: string;
}

export interface ArticleSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  teaser: string;
  intro: string;
  sections: ArticleSection[];
}

export const jobPostings: JobPosting[] = [
  {
    slug: "bauingenieur-infrastruktur-bern",
    title: "Bauingenieur:in Infrastruktur (m/w/d)",
    region: "Kanton Zürich",
    employmentType: "Festanstellung, 60–100%",
    focus: "Tiefbau · Zürich",
    teaser:
      "Etabliertes, interdisziplinäres Ingenieur- und Planungsbüro im Raum Bern sucht eine:n Bauingenieur:in Infrastruktur mit Herzblut für den Tiefbau – Strassen, Werkleitungen, Entwässerung, Kunstbauten.",
    compensation: "CHF 90'000 – 115'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Du planst und projektierst Tiefbauvorhaben über alle Phasen, vom Vorprojekt bis zur Ausführung",
      "Du rechnest, dimensionierst und findest die elegante Lösung, wo andere nur das Problem sehen",
      "Du koordinierst mit Bauherrschaft, Behörden und Fachplanern auf Augenhöhe",
      "Du bist auf der Baustelle präsent und behältst Termine, Kosten und Qualität im Griff",
    ],
    requirements: [
      "Abschluss FH/ETH in Bauingenieurwesen",
      "Erfahrung im Tiefbau in der Schweiz oder frischer Tatendrang, wenn Du am Anfang stehst",
      "Sicherer Umgang mit gängiger Fach- und CAD-Software",
      "Verhandlungssicheres Deutsch",
    ],
    benefits: [
      "Mindestens 5 Wochen Ferien plus zusätzliche Brückentage",
      "13. Monatslohn und Beteiligung am Unternehmenserfolg",
      "Flexible Arbeitszeiten und Homeoffice-Möglichkeit",
      "Firmenfahrzeug, auch zur privaten Nutzung",
      "Gezielte Förderung Deiner Weiterbildung und echte Karrierechancen im Betrieb",
      "Moderne Arbeitsplätze an einem gut erreichbaren Standort",
      "Team-Events, gemeinsame Ausflüge und ein Sommerfest mit Begleitung",
      "Kostenloser Zugang zu externer Gesundheitsberatung",
      "Kaffee geht aufs Haus",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-12-10",
    validThrough: "2027-01-10",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "projektleiter-siedlungswasserwirtschaft-werkleitungen",
    title: "Projektleiter Siedlungswasserwirtschaft und Werkleitungen (m/w/d)",
    region: "Cham, Zürich, Kemptthal (bald auch Pfäffikon SZ)",
    employmentType: "Festanstellung, 80–100%",
    focus: "Tiefbau · Zürich",
    teaser:
      "Extrem erfolgreiches Familienunternehmen, das die Energie- und Gebäudetechnik von morgen mitgestaltet, sucht eine:n Projektleiter:in Siedlungswasserwirtschaft und Werkleitungen mit echter Machermentalität.",
    compensation: "CHF 110'000 – 135'000 / Jahr",
    startDate: "Ab sofort",
    tasks: [
      "Du übernimmst die komplette Planung und Leitung anspruchsvoller Projekte im Bereich Werkleitungen und Siedlungswasserwirtschaft, vom ersten Konzept bis zur Realisierung",
      "Die präzise Ausarbeitung von Entwässerungskonzepten, technischen Berichten und komplexen Berechnungen liegt in Deiner Hand",
      "Du projektierst fortschrittliche Retentionen und Versickerungsanlagen und prägst damit die nachhaltige Infrastruktur von morgen",
      "Als Drehpunkt koordinierst Du Dich auf Augenhöhe mit Bauherrschaften, Gemeinden, Architekten und weiteren Projektbeteiligten",
      "Du erstellst klare Ausschreibungsunterlagen und garantierst die Einhaltung von Terminen, Kosten und Qualitätsstandards",
      "Du führst kleine, motivierte Planungsteams und unterstützt Deine Mitarbeitenden bei fachlichen Herausforderungen im Arbeitsalltag",
    ],
    requirements: [
      "Fundierte Ausbildung in Gebäudetechnik, Sanitärbereich, Tiefbau oder einer vergleichbaren technischen Richtung",
      "Weiterbildung als Fachperson für Grundstücksentwässerung VSA",
      "Mehrjährige Praxiserfahrung im Tiefbau, Werkleitungsbau oder in der Siedlungswasserwirtschaft",
      "Sicherer Umgang mit modernen CAD-Programmen, Kenntnisse in Revit oder AutoCAD von Vorteil",
      "Professionelles Auftreten, mitdenkender Machertyp mit stilsicherer Kommunikation auf Deutsch",
      "Selbstständige Arbeitsweise, Teamgeist und routinierter Umgang mit der Microsoft-Office-Palette",
    ],
    benefits: [
      "Flexible Arbeitszeiten und Homeoffice-Möglichkeit",
      "Moderne Technologie und ergonomisch eingerichtete Arbeitsplätze",
      "Individuelle Förderung Deiner beruflichen Weiterentwicklung",
      "Langfristige Anstellung in einem Familienunternehmen mit starkem Zusammenhalt",
      "Ehrliche Feedbackkultur und Raum für eigene Ideen",
      "Möglichkeit, Dich in der Ausbildung der nächsten Generation an Planungsfachkräften zu engagieren",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-19",
    validThrough: "2026-12-31",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "service-elektroinstallateur-efz-kriens",
    title: "Service-Elektroinstallateur EFZ (m/w/d)",
    region: "Kanton Luzern",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektrotechnik · Kriens",
    teaser:
      "Etablierter Betrieb mit rund 300 Mitarbeitenden und 50 Lernenden im Raum Kriens sucht einen echten Macher für den Servicebereich – gelebte DU-Kultur, flache Hierarchien und starker Teamzusammenhalt statt starrer Strukturen.",
    compensation: "CHF 75'000 – 90'000 / Jahr",
    startDate: "Ab sofort",
    tasks: [
      "Du wickelst selbstständig komplexe Serviceaufträge im Bereich Starkstrom und Schwachstrom ab und löst technische Probleme direkt beim Kunden vor Ort",
      "Dein Einsatzgebiet ist extrem abwechslungsreich und reicht von modernen Wohnbauten bis hin zu grossen Industrieanlagen und Gewerbeobjekten",
      "Als Gesicht des Unternehmens pflegst Du den direkten Kundenkontakt und berätst die Auftraggeber kompetent sowie lösungsorientiert",
      "Zettelwirtschaft gibt es bei Dir nicht – Du erledigst Deine auftragsbezogenen administrativen Aufgaben maximal effizient und komplett digital",
      "Du bist ein echtes Vorbild auf der Baustelle und begleitest unsere Lernenden aktiv, um Dein wertvolles technisches Knowhow direkt weiterzugeben",
      "Du agierst bei jedem Einsatz extrem flexibel und bringst smarte Technik sowie höchste Qualität präzise auf den Punkt zusammen",
    ],
    requirements: [
      "Erfolgreich abgeschlossene Ausbildung als Elektroinstallateur EFZ oder Montage-Elektriker EFZ",
      "Handfeste Berufserfahrung im dynamischen Servicealltag",
      "Offene und kommunikative Art sowie positive Energie im Team",
      "Absolute Organisationsstärke und sicheres Auftreten im Kundenkontakt auf Augenhöhe",
      "Sicherer Umgang mit digitalen Tools sowie der gesamten MS-Office-Palette",
      "Pragmatischer Typ, der auch bei unerwarteten Problemen sofort die richtige Lösung parat hat",
    ],
    benefits: [
      "Geschäftsfahrzeug, das Du ausdrücklich auch privat nutzen darfst",
      "Eigenes Smartphone und Tablet für Deine Aufträge",
      "Finanzielle und zeitliche Unterstützung Deiner Weiterbildungspläne",
      "Etablierter Betrieb mit 300 Mitarbeitenden und fairen Sozialleistungen",
      "Offene Firmenkultur mit kurzen, direkten Entscheidungswegen",
      "Hohe Eigenverantwortung und Gestaltungsfreiraum im Arbeitsalltag",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Kriens",
    addressRegion: "LU",
  },
  {
    slug: "projektleiter-projektingenieur-infrastruktur-strassen-kunstbauten-zuerich",
    title: "Projektleiter und Projektingenieur Infrastruktur für Strassen und Kunstbauten (m/w/d)",
    region: "Kanton Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Tiefbau · Wallisellen",
    teaser:
      "Extrem erfolgreiches, globales Ingenieurbüro in Zürich Oerlikon, das die Infrastruktur von morgen mitgestaltet, sucht eine:n Projektleiter:in und Projektingenieur:in Infrastruktur für Strassen und Kunstbauten mit echten Macherqualitäten.",
    compensation: "CHF 95'000 – 130'000 / Jahr",
    startDate: "Ab sofort",
    tasks: [
      "Du planst und leitest anspruchsvolle Projekte im kommunalen sowie kantonalen Tiefbau",
      "Du verantwortest die Projektierung von der ersten Studie bis zur finalen Inbetriebnahme",
      "Du erstellst technische Berichte, Kostenschätzungen und detaillierte Ausschreibungsunterlagen",
      "Du koordinierst Behörden, Fachplaner und alle weiteren involvierten Projektbeteiligten",
      "Du begleitest die Bauleitung während der gesamten Realisierungsphase vor Ort",
      "Du treibst den Einsatz von digitalen Planungsmethoden wie BIM aktiv voran",
      "Du integrierst nachhaltige Lösungen wie Schwammstadt-Konzepte und Klimaadaptation",
    ],
    requirements: [
      "Erfolgreich abgeschlossenes Studium als Bauingenieur:in an einer ETH oder FH",
      "Fundierte Berufserfahrung im Strassenbau, Werkleitungsbau oder Tiefbau",
      "Sichere Steuerung von Projekten in Bezug auf Qualität, Termine und Finanzen",
      "Professionelles und souveränes Auftreten gegenüber Bauherrschaften und Behörden",
      "Starkes unternehmerisches Denken und strukturiertes Handeln",
      "Stilsichere mündliche sowie schriftliche Kommunikation auf Deutsch",
      "Unbedingter Wille, Verantwortung zu übernehmen und selbstständig zu arbeiten",
    ],
    benefits: [
      "Flexible Arbeitszeiten und Homeoffice für Deine ideale Work-Life-Balance",
      "Moderne und top ausgestattete Büroräumlichkeiten in Zürich",
      "Kostenfreies Training im Fitnesscenter direkt im Gebäude",
      "Modernste digitale Tools und Systeme für Deine tägliche Arbeit",
      "Zugang zu attraktiven Weiterbildungsangeboten und klaren Karriereperspektiven",
      "Austausch in einem internationalen Netzwerk mit Spezialisten auf der ganzen Welt",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-07-29",
    validThrough: "2026-12-29",
    addressLocality: "Wallisellen",
    addressRegion: "ZH",
  },
  {
    slug: "zeichner-efz-konstrukteur-kunstbauten-zuerich",
    title: "Zeichner EFZ Konstrukteur Kunstbauten (m/w/d)",
    region: "Kanton Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Ingenieurbau · Zürich",
    teaser:
      "Extrem erfolgreiches, globales Büro für Ingenieurwesen und Architektur in Zürich sucht eine:n Zeichner:in EFZ Konstrukteur:in Kunstbauten mit echten Macherqualitäten.",
    compensation: "CHF 70'000 – 87'000 / Jahr",
    startDate: "Ab sofort",
    tasks: [
      "Du erstellst Projektpläne und Ausführungspläne für Kunstbauten wie Brücken, Stützmauern und Durchlässe",
      "Du modellierst tragende Konstruktionen und Infrastrukturbauwerke in 3D mit Civil 3D oder Revit",
      "Du übernimmst die Koordination und führst Kollisionsprüfungen der Fachmodelle im BIM-Gesamtmodell durch",
      "Du setzt statische Vorgaben sowie Detailkonstruktionen in Stahlbeton und Verbund zeichnerisch präzise um",
      "Du pflegst die Dokumentation und sicherst die Qualität der Pläne nach strikten Projektstandards",
      "Du unterstützt die Projektleitung aktiv bei anspruchsvollen Projekten von der Vorplanung bis zur Ausführung",
    ],
    requirements: [
      "Erfolgreich abgeschlossene Ausbildung als Zeichner:in EFZ Fachrichtung Ingenieurbau oder als Konstrukteur:in",
      "Fundierte Praxiserfahrung in der 3D-Modellierung mit Tools wie Civil 3D oder Revit",
      "Kenntnis der fachlichen und zeichnerischen Anforderungen im konstruktiven Ingenieurbau und bei Kunstbauten",
      "Idealerweise bereits Erfahrung mit der BIM-Methodik und Verständnis der Modellkoordination",
      "Extrem genaue, fehlerfreie Arbeitsweise mit sehr hohem Qualitätsanspruch",
      "Nahtlose Teamintegration und strukturierte Zusammenarbeit mit der Projektleitung",
    ],
    benefits: [
      "Echte Homeoffice-Möglichkeiten und flexible Arbeitszeiten für Deine Work-Life-Balance",
      "Top moderne Büros in Zürich mit kostenfreier Nutzung des Fitnesscenters im Gebäude",
      "Teil eines weltweiten Netzwerks mit internationalem Austausch unter absoluten Spezialisten",
      "Zugriff auf modernste digitale Arbeitsmittel und die aktuellste Planungssoftware",
      "Langfristige Förderung durch attraktive Weiterbildungsangebote und klare Perspektiven",
      "Mitwirkung an innovativen und nachhaltigen Projekten, die unsere Infrastruktur von morgen prägen",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-07-29",
    validThrough: "2026-12-29",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "verkaufsingenieur-hlk-gebaeudeautomation-zuerich",
    title: "Verkaufsingenieur HLK und Gebäudeautomation (m/w/d)",
    region: "Zürich mit Reisegebiet Basel und Aargau",
    employmentType: "Festanstellung, 100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "Extrem erfolgreiches Technologieunternehmen, das die Energie- und Gebäudetechnik von morgen mitgestaltet, sucht eine:n Verkaufsingenieur:in HLK und Gebäudeautomation mit echten Macherqualitäten für den Grossraum Basel und Aargau.",
    compensation: "CHF 97'000 – 117'000 / Jahr (ohne Bonus)",
    startDate: "Ab sofort",
    tasks: [
      "Du betreust HLK-Planer sowie Installateure und baust langfristige Kundenbeziehungen im Grossraum Basel aktiv aus",
      "Du berätst Kunden kompetent und verkaufst moderne Regeltechnikkomponenten sowie komplette HLK-Systeme",
      "Du kalkulierst Offerten komplett selbstständig und führst die Verhandlungen bis zum erfolgreichen Abschluss",
      "Du unterstützt Anspruchsgruppen mit Deiner technischen Expertise bei komplexen Ausschreibungen und Projekten",
      "Du begleitest strategische Grossprojekte von der ersten Planung bis zur finalen Abwicklung",
      "Du arbeitest bei der Projektumsetzung durchgehend eng mit den internen Fachabteilungen zusammen",
    ],
    requirements: [
      "Technische Grundausbildung in Heizung, Lüftung, Klima oder Gebäudeautomation",
      "Fundierte und nachweisbare Verkaufserfahrung im HLK-Bereich",
      "Idealerweise ergänzende betriebswirtschaftliche Weiterbildung",
      "Begeisterung für technische Beratung und Offenheit für neue Entwicklungen in der Gebäudeautomation",
      "Hohe Reisebereitschaft für das Gebiet Basel und Aargau, Wohnsitz idealerweise direkt in dieser Region",
      "Fliessendes Deutsch, gute Englischkenntnisse von Vorteil",
    ],
    benefits: [
      "6 Wochen Ferien für eine optimale Erholung neben Deinem Arbeitsalltag",
      "Feste finanzielle Pauschale für die geschäftliche Nutzung Deines Privatautos",
      "Vergünstigtes ÖV-Abo sowie Gratisparkplätze direkt vor Ort",
      "Vielfältige Weiterbildungsmöglichkeiten für Deine persönliche und fachliche Entwicklung",
      "Direkter Zugang zu exklusiven Aktienplänen für Mitarbeitende",
      "Flexible Arbeitsmodelle und mobiles Arbeiten für eine ausgewogene Work-Life-Balance",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-08-03",
    validThrough: "2026-12-31",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "projektleiter-gebaeudeautomation",
    title: "Projektleiter Gebäudeautomation (m/w/d)",
    region: "Kanton Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "KNX-, SPS- und DALI-Projekte selbst führen, vom Pflichtenheft bis zur Inbetriebnahme. Mit Firmenfahrzeug auch privat und Weiterbildung bis HF oder FH.",
    compensation: "CHF 85'000 – 110'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du leitest Gebäudeautomationsprojekte eigenverantwortlich, mit KNX, SPS und DALI",
      "Du programmierst, parametrierst und nimmst die Anlagen direkt beim Kunden in Betrieb",
      "Du erstellst technische Konzepte, Pflichtenhefte und die Anlagendokumentation",
      "Du koordinierst die internen und externen Montagepartner fachlich",
    ],
    requirements: [
      "Grundbildung als Elektroinstallateur:in EFZ, Automatiker:in EFZ oder vergleichbar",
      "Erste Erfahrung in der Programmierung von Gebäudeautomation, zum Beispiel mit KNX",
      "Fliessendes Deutsch und Freude am Kontakt mit Kunden",
      "Eine Weiterbildung auf Stufe HF oder FH ist von Vorteil, auch wenn du gerade daran bist",
      "Erfahrung mit SPS oder DALI ist ein Plus, aber kein Muss",
    ],
    benefits: [
      "Firmenfahrzeug, das du auch privat nutzen darfst",
      "Zeitliche und finanzielle Unterstützung bei Weiterbildungen",
      "Flexible Jahresarbeitszeit und Homeoffice",
      "Kleines Team mit kurzen Entscheidungswegen",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch beim Betrieb. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist. Fragen vorab?",
      "Ruf Kevin Kigle direkt an unter 076 391 03 35.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-08",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "servicemonteur-elektro",
    title: "Servicemonteur Elektro (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektroinstallation · Zürich",
    teaser:
      "Selbstständig unterwegs und nah am Kunden! Wir suchen einen engagierten Servicemonteur Elektro für vielseitige Einsätze im Raum Zürich.",
    compensation: "CHF 78'000 – 92'000 / Jahr inkl. Firmenfahrzeug (auch für den Arbeitsweg)",
    startDate: "Ab sofort",
    tasks: [
      "Selbstständige Abwicklung von Service-, Unterhalts- und Reparaturaufträgen bei Privat- und Gewerbekunden",
      "Fehlersuche und Behebung von Störungen an elektrischen Anlagen sowie Ausführung von Kleinumbauten",
      "Erstellen von sauberen Rapporten und Ausmassen direkt vor Ort beim Kunden",
      "Kundenberatung vor Ort bezüglich kleinerer technischer Anpassungen und Erweiterungen",
    ],
    requirements: [
      "Abgeschlossene Berufslehre als Elektroinstallateur EFZ oder Montage-Elektriker EFZ",
      "Erste Berufserfahrung im Servicebereich oder in der selbstständigen Kundenbetreuung von Vorteil",
      "Führerausweis Kat. B ist zwingend erforderlich",
      "Kundenorientiertes, gepflegtes Auftreten sowie einwandfreie Deutschkenntnisse",
    ],
    benefits: [
      "Eigenes, top ausgerüstetes Servicefahrzeug zur privaten Nutzung",
      "Hohe Eigenverantwortung und abwechslungsreiche Kundeneinsätze ohne Schichtarbeit",
      "Zweiundzwanzig bis dreissig Ferientage sowie volle Unterstützung bei fachlichen Weiterbildungen",
      "Ein eingespieltes, kollegiales Team mit flachen Hierarchien",
    ],
    closingNote: [
      "Du bewirbst Dich nicht ins Leere. Wir prüfen Deine Unterlagen umgehend und nehmen innerhalb kürzester Zeit direkt Kontakt mit Dir auf.",
      "Wir bereiten Dich optimal auf das Gespräch vor und begleiten Dich diskret durch den gesamten Prozess bis zur erfolgreichen Anstellung.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-12",
    validThrough: "2026-12-31",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "elektroinstallateur-efz-teamleiter-service-unterhalt-zuerich",
    title: "Elektroinstallateur:in EFZ als Teamleiter:in Service & Unterhalt (m/w/d)",
    region: "Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Elektro / Gebäudetechnik · Zürich",
    teaser:
      "Vom Monteur zur Führungskraft. Leite in Zürich eigene Service- und Umbauprojekte im Elektrobereich und führe dein eigenes Montageteam. Du steuerst AVOR, Materialplanung und Ausführung, bist direkte Ansprechperson für Kundschaft und Planer und arbeitest mit modernen digitalen Werkzeugen statt Zettelwirtschaft. Ein etablierter Elektro-Betrieb mit ausgezeichneter Arbeitgeberkultur sucht dich unbefristet.",
    compensation: "CHF 84'500 – 95'000 / Jahr Nach Vereinbarung",
    startDate: "Ab sofort",
    tasks: [
      "Eigenverantwortliche Leitung von Service-, Umbau- und Neubauprojekten in Gewerbe, Industrie und Wohnbau, von der Planung bis zur Übergabe",
      "Fachliche Führung und Einsatzplanung deines Montageteams sowie Begleitung der Lernenden",
      "Steuerung von AVOR, Materialbewirtschaftung und Baustellenadministration mit modernen digitalen Hilfsmitteln",
      "Direkte Zusammenarbeit mit Kundschaft, Architektinnen und Planern über den gesamten Projektverlauf",
      "Sicherstellung von Qualität, Termintreue und Arbeitssicherheit auf deinen Baustellen",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Elektroinstallateur:in EFZ mit mehrjähriger Praxis",
      "Erfahrung oder klare Ambition in der fachlichen Führung eines Teams",
      "Strukturierte, qualitäts- und verantwortungsbewusste Arbeitsweise",
      "Organisationsstärke und Freude am Umgang mit anspruchsvoller Kundschaft",
      "Führerausweis Kategorie B",
    ],
    benefits: [
      "Führungsrolle mit echter Eigenverantwortung ab dem ersten Tag",
      "Unbefristete Festanstellung in einem mehrfach ausgezeichneten Arbeitsumfeld",
      "Abwechslungsreiche Projekte statt Routine, quer durch Gewerbe, Industrie und Wohnbau",
      "Moderne digitale Arbeitsmittel und kurze Entscheidungswege",
      "Firmenfahrzeug zur beruflichen Nutzung",
    ],
    closingNote: [
      "Passt das zu deinem nächsten Schritt? Dann lass uns unverbindlich sprechen. In einem kurzen, vertraulichen Gespräch klären wir gemeinsam, ob die Rolle wirklich zu dir passt, bevor du dich formell bewirbst.",
      "ScaleZ begleitet dich diskret durch den gesamten Prozess.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "bauleiter-tiefbau-entwicklungsperspektive-zuerich",
    title: "Bauleiter:in Infrastruktur, Einstieg mit Perspektive (m/w/d)",
    region: "Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Bau / Tiefbau · Zürich",
    teaser:
      "Deine Baustelle, deine Verantwortung. Führe in Zürich anspruchsvolle Tiefbauprojekte im Strassen-, Werkleitungs- und Kunstbau vor Ort und wachse Schritt für Schritt in eigene Baustellen hinein. Du überwachst Qualität, Kosten und Termine, koordinierst Unternehmer, Werke und Fachplaner und wirst dabei von erfahrenen Chefbauleitern gezielt weiterentwickelt. Ein etabliertes Ingenieur- und Infrastrukturbüro mit modernen Strukturen in Zürich-Oerlikon sucht dich unbefristet.",
    compensation: "CHF 90'000 – 115'000 / Jahr Nach Vereinbarung",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Örtliche Bauleitung von Projekten im Strassen-, Werkleitungs- und Ingenieurbau",
      "Überwachung von Bauausführung, Qualität, Kosten, Terminen und Arbeitssicherheit",
      "Koordination von Unternehmern, Fachplanern, Werken und weiteren Projektbeteiligten",
      "Organisation von Baustellensitzungen sowie Führung von Protokollen, Rapporten und Ausmassen",
      "Unterstützung der Projekt- und Chefbauleitung über die Ausführungsphasen bis zur Übergabe",
    ],
    requirements: [
      "Ausbildung als Techniker:in HF Tiefbau, Bauingenieur:in FH/ETH oder vergleichbare Qualifikation",
      "Erste Erfahrung in Bauleitung oder Projektierung von Infrastrukturprojekten von Vorteil",
      "Interesse an Strassenbau, Werkleitungsbau und Kunstbauten sowie technisches Verständnis",
      "Selbstständige, strukturierte und zuverlässige Arbeitsweise mit unternehmerischem Denken",
      "Sehr gute Deutschkenntnisse (mind. C1) und Führerausweis Kategorie B",
    ],
    benefits: [
      "Abwechslungsreiche Infrastrukturprojekte für Städte, Gemeinden, Kantone und private Bauherrschaften",
      "Gezielte Entwicklung durch erfahrene Chefbauleiter, mit Perspektive zu Senior Bauleiter, Chefbauleiter oder Projektleiter",
      "Hohe Eigenverantwortung und rascher Aufbau eigener Baustellen",
      "Flexible Arbeitszeiten und Homeoffice-Anteil für administrative Tätigkeiten",
      "Moderne digitale Arbeitsmittel und Büro in Zürich-Oerlikon",
    ],
    closingNote: [
      "Passt das zu deinem nächsten Schritt? Dann lass uns unverbindlich sprechen. In einem kurzen, vertraulichen Gespräch klären wir gemeinsam, ob die Rolle wirklich zu dir passt, bevor du dich formell bewirbst. Auch wenn du noch nicht jede Anforderung erfüllst, lohnt sich der Austausch.",
      "ScaleZ begleitet dich diskret durch den gesamten Prozess.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Zürich-Oerlikon",
    addressRegion: "ZH",
  },
  {
    slug: "servicetechniker-elektro-notstromanlagen",
    title: "Servicetechniker:in Elektro und Notstromanlagen (m/w/d)",
    region: "Deutschschweiz",
    employmentType: "Festanstellung, 100%",
    focus: "Elektro · Zürich",
    teaser:
      "Kein Alltag am Bürotisch. Sicherheitskritische Elektroanlagen in der Deutschschweiz brauchen dich vor Ort. Du übernimmst Wartungen, Reparaturen und Inbetriebnahmen an Notstromanlagen, USV-Systemen und Sicherheitsbeleuchtungen bei Kunden aus Industrie, Spitälern, Hotellerie und öffentlichen Betrieben. Ein etabliertes Schweizer Serviceunternehmen mit klaren Prozessen und eingespieltem Team sucht dich unbefristet.",
    compensation: "CHF 80'000 – 105'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Wartung, Reparatur und Inbetriebnahme von Notstromanlagen, USV-Systemen und Sicherheitsbeleuchtungen",
      "Selbstständige Fehlersuche und Störungsbehebung bei Kunden vor Ort",
      "Durchführung von periodischen Prüfungen gemäss SEV- und SUVA-Vorgaben",
      "Dokumentation der Serviceeinsätze und Rapportierung an die Einsatzleitung",
      "Beratung der Kunden zu Optimierungen, Ersatzteilen und Systemerweiterungen",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Elektroinstallateur:in EFZ, Elektromonteur:in EFZ oder gleichwertig",
      "Weiterbildung als Servicetechniker:in oder mehrjährige Erfahrung im technischen Service von Vorteil",
      "Kenntnisse in NIN, NIV und den relevanten Schweizer Normen",
      "Selbstständige, kundenorientierte und lösungsorientierte Arbeitsweise",
      "Sehr gute Deutschkenntnisse (mind. C1) und Führerausweis Kategorie B",
    ],
    benefits: [
      "Vollständig ausgestattetes Servicefahrzeug zur privaten Nutzung",
      "Modernste Mess- und Prüfgeräte sowie mobile Dokumentationstools",
      "Klare Weiterbildungspfade zum Servicespezialist:in oder Einsatzleitung",
      "Faire Pikettentschädigung und geregelte Rotation im Team",
      "5 Wochen Ferien und flexible Zeiterfassung",
    ],
    closingNote: [
      "Wenn dich sicherheitskritische Anlagen und echte Kundennähe reizen, freuen wir uns auf deine Bewerbung. Wir melden uns innerhalb von zwei Arbeitstagen zurück und besprechen mit dir alle Details in einem kurzen Erstgespräch.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-12-10",
    validThrough: "2027-01-10",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "servicetechniker-heizung-waermepumpen",
    title: "Servicetechniker:in Heizung und Wärmepumpen (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "Wärme ist Grundversorgung. Wenn eine Heizung ausfällt, zählt jede Stunde. Du sorgst dafür, dass Wärmepumpen, Gas- und Ölheizungen sowie moderne Hybridsysteme im Grossraum Zürich zuverlässig laufen. Wartung, Störungsbehebung, Inbetriebnahmen. Ein etabliertes Schweizer Haustechnikunternehmen mit langjährig treuem Kundenstamm sucht dich unbefristet.",
    compensation: "CHF 78'000 – 100'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Wartung und Reparatur von Wärmepumpen, Öl- und Gasheizungen sowie Hybridsystemen",
      "Inbetriebnahme neuer Anlagen inklusive hydraulischer und regelungstechnischer Einstellung",
      "Fehlerdiagnose und Störungsbehebung im Alltags- und Notfalldienst",
      "Beratung der Kunden zu Effizienzoptimierungen und Modernisierungen",
      "Zusammenarbeit mit der Planungs- und Verkaufsabteilung bei Ersatzangeboten",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Heizungsinstallateur:in EFZ, Servicetechniker:in Heizung oder gleichwertig",
      "Erfahrung mit gängigen Wärmepumpensystemen (z.B. Viessmann, Hoval, CTA, Stiebel Eltron) von Vorteil",
      "Gute Kenntnisse in Hydraulik, Regelungstechnik und aktuellen Effizienzstandards",
      "Selbstständige, kundenorientierte und zuverlässige Arbeitsweise",
      "Sehr gute Deutschkenntnisse (mind. C1) und Führerausweis Kategorie B",
    ],
    benefits: [
      "Vollständig ausgestattetes Servicefahrzeug zur privaten Nutzung",
      "Regelmässige herstellerzertifizierte Schulungen und Weiterbildungen",
      "Klarer Entwicklungspfad zum Servicespezialist:in oder Teamleiter:in Service",
      "Faire Pikettentschädigung und geregelte Rotation",
      "Familiäres Team mit langjährig treuen Kunden im Grossraum Zürich",
    ],
    closingNote: [
      "Wenn du eine Servicerolle mit direktem Kundenkontakt, klarer Weiterentwicklung und einem stabilen Team suchst, freuen wir uns auf dich. Wir melden uns innerhalb von zwei Arbeitstagen mit einem konkreten nächsten Schritt.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-09-09",
    validThrough: "2026-12-30",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "zeichner-efz-ingenieurbau-architektur",
    title: "Zeichner:in EFZ Fachrichtung Ingenieurbau oder Architektur (m/w/d)",
    region: "Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Ingenieurbau · Zürich",
    teaser:
      "Deine Pläne, deine Handschrift. Von der ersten Skizze bis zur ausführungsreifen Werkplanung übernimmst du die zeichnerische Umsetzung von Bau- und Infrastrukturprojekten in Zürich. Du arbeitest eng mit Projektleitung und Bauleitung zusammen, entwickelst dich mit anspruchsvollen Projekten weiter und wirst gezielt zur nächsten Karrierestufe geführt. Ein etabliertes Zürcher Ingenieur- oder Architekturbüro mit moderner digitaler Infrastruktur sucht dich unbefristet.",
    compensation: "CHF 75'000 – 95'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Erstellen von Vor-, Bau- und Ausführungsplänen in CAD (AutoCAD, Revit oder Allplan)",
      "Umsetzung von Skizzen und Vorgaben der Projekt- und Bauleitung in präzise Planwerke",
      "Erstellen von Detailplänen, Schnitten, Grundrissen und Ansichten",
      "Mitarbeit bei der Erstellung von Massen- und Mengenermittlungen",
      "Koordination mit Fachplanern und Projektbeteiligten",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Zeichner:in EFZ Fachrichtung Ingenieurbau, Architektur oder Innenarchitektur",
      "Sichere Anwendung von mindestens einem CAD-System (AutoCAD, Revit, Allplan oder ArchiCAD)",
      "Erste Erfahrung mit BIM oder klarer Wille zur Einarbeitung",
      "Strukturierte, sorgfältige und präzise Arbeitsweise",
      "Sehr gute Deutschkenntnisse (mind. C1)",
    ],
    benefits: [
      "Anspruchsvolle Projekte für Städte, Gemeinden, Kantone und private Bauherrschaften",
      "Moderne digitale Arbeitsmittel und aktuelle Softwarelizenzen",
      "Gezielte Weiterentwicklung Richtung Techniker HF, BIM-Koordination oder Teamleitung",
      "Flexible Arbeitszeiten und Homeoffice-Anteil",
      "Modernes Büro in Zürich mit guter ÖV-Erschliessung",
    ],
    closingNote: [
      "Wenn du deine zeichnerische Präzision in einem Umfeld einsetzen willst, das echte Entwicklungsperspektiven bietet, freuen wir uns auf deine Bewerbung. Ein kurzer Anruf reicht für die ersten Fragen.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-12-10",
    validThrough: "2027-01-11",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "bauleitender-monteur-elektroinstallationen",
    title: "Bauleitender Monteur:in Elektroinstallationen (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Elektro · Zürich",
    teaser:
      "Deine Baustelle. Dein Team. Deine Verantwortung. Du führst kleinere und mittlere Elektroinstallationsprojekte im Wohn-, Gewerbe- und Industriebau vor Ort und koordinierst Monteure, Lernende und Subunternehmer. Zwischen Werkstatt und Baustelle sorgst du dafür, dass Termine, Qualität und Sicherheit stimmen und dass dein Team gut arbeiten kann. Ein etablierter Elektroinstallationsbetrieb im Grossraum Zürich sucht dich unbefristet.",
    compensation: "CHF 82'000 – 105'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Führen von Elektroinstallationsprojekten im Wohn-, Gewerbe- und Industriebau vor Ort",
      "Koordination und Führung des Baustellenteams inklusive Monteuren und Lernenden",
      "Ausführungsplanung, Materialbestellung und Terminplanung in Absprache mit der Projektleitung",
      "Ansprechperson für Kunden, Bauleitung und Fachplaner auf der Baustelle",
      "Überwachung von Qualität, Sicherheit und Termineinhaltung sowie Erstellung von Rapporten",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Elektroinstallateur:in EFZ mit mehrjähriger Berufserfahrung",
      "Weiterbildung als Elektro-Projektleiter:in oder Teamleiter:in mit Prüfungszertifikat nach EIT.swiss von Vorteil",
      "Führungserfahrung auf der Baustelle oder ausgeprägte Bereitschaft, in diese Rolle hineinzuwachsen",
      "Gute Kenntnisse in NIN, NIV und aktuellen Schweizer Normen",
      "Selbstständige, strukturierte Arbeitsweise mit unternehmerischem Denken",
    ],
    benefits: [
      "Eigenverantwortliche Projekte mit direktem Kundenkontakt",
      "Klare Karriereperspektive Richtung Projektleiter:in oder Bauleiter:in Elektro",
      "Unterstützung bei Weiterbildungen wie Elektro-Teamleiter:in oder Sicherheitsberater:in",
      "Servicefahrzeug oder Poolfahrzeug",
      "5 Wochen Ferien und faire Überstundenregelung",
    ],
    closingNote: [
      "Wenn du bereit bist, Verantwortung auf der Baustelle zu übernehmen und dein Team weiterzuentwickeln, freuen wir uns auf dich. Ein Erstgespräch dauert 30 Minuten und klärt alle Fragen zu Position, Betrieb und Perspektive.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-12-10",
    validThrough: "2027-02-17",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "polier-hochbau",
    title: "Polier:in Hochbau (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Hochbau · Zürich",
    teaser:
      "Deine Baustelle. Deine Crew. Dein Takt. Du führst als Polier:in Hochbauprojekte im Wohn-, Gewerbe- und Industriebau vor Ort, koordinierst zwischen Bauleitung, Unternehmern und deinem Team und sorgst dafür, dass Termine, Qualität und Sicherheit stimmen. Ein etabliertes Zürcher Bauunternehmen mit anspruchsvollem Projektportfolio und wertschätzender Führungskultur sucht dich unbefristet.",
    compensation: "CHF 95'000 – 125'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Operative Führung der Baustelle im Hochbau von der Aushubphase bis zur Übergabe",
      "Führung des Baustellenteams inklusive Facharbeiter:innen, Hilfskräften und Lernenden",
      "Koordination von Unternehmern, Lieferanten und Kranarbeiten in enger Abstimmung mit der Bauleitung",
      "Sicherstellung von Terminen, Qualität, Arbeitssicherheit und Baustellenordnung",
      "Rapportierung, Ausmasse und Materialdisposition sowie Wochenplanung",
    ],
    requirements: [
      "Abgeschlossene Weiterbildung als Polier:in Hochbau mit eidg. Diplom oder gleichwertige Qualifikation",
      "Mehrjährige Erfahrung als Vorarbeiter:in oder Polier:in im Hochbau",
      "Ausgeprägte Führungsstärke, Durchsetzungsvermögen und Teamgeist",
      "Selbstständige, strukturierte Arbeitsweise mit unternehmerischem Denken",
      "Sehr gute Deutschkenntnisse (mind. C1) und Führerausweis Kategorie B",
    ],
    benefits: [
      "Anspruchsvolle Hochbauprojekte im Grossraum Zürich mit klarer Führungsverantwortung",
      "Servicefahrzeug zur privaten Nutzung",
      "Klare Entwicklungsperspektive Richtung Bauführer:in oder Oberpolier:in",
      "Unterstützung bei Weiterbildungen wie Bauführer:in HF oder Baumeister:in",
      "Faire Überstundenregelung und geregelte Arbeitszeiten mit familienfreundlicher Grundhaltung",
      "Modernste digitale Baustellentools und BIM-Anbindung",
    ],
    closingNote: [
      "Wenn du bereit bist, deine Erfahrung auf anspruchsvollen Baustellen einzusetzen und dein Team weiterzuentwickeln, freuen wir uns auf dich. Ein Erstgespräch dauert 30 Minuten und klärt alle Fragen zu Position, Betrieb und Perspektive.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-09-28",
    validThrough: "2026-12-21",
    addressLocality: "Wallisellen",
    addressRegion: "ZH",
  },
  {
    slug: "servicetechniker-sanitaer",
    title: "Servicetechniker:in Sanitär (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "Wasser und Abwasser sind Grundversorgung. Wenn etwas nicht funktioniert, zählt jede Stunde. Du übernimmst Reparaturen, Wartungen und Umbauten an Sanitäranlagen in Wohn-, Gewerbe- und Industrieobjekten im Grossraum Zürich. Zwischen Erstkontakt beim Kunden und sauberer Übergabe bist du die Person, die den Unterschied macht. Ein etabliertes Schweizer Sanitärunternehmen mit treuer Stammkundschaft sucht dich unbefristet.",
    compensation: "CHF 78'000 – 98'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Reparatur und Wartung von Sanitärinstallationen in Bad, Küche und Technikräumen",
      "Installation neuer Apparate, Armaturen und Ablaufsysteme bei Um- und Ersatzbauten",
      "Fehlerdiagnose und Störungsbehebung im Alltags- und Notfalldienst",
      "Beratung der Kunden zu Optimierungen, Ersatzteilen und Modernisierungen",
      "Sorgfältige Rapportierung und Zusammenarbeit mit der Einsatzleitung und Werkstatt",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Sanitärinstallateur:in EFZ oder gleichwertig",
      "Erfahrung im Service oder Bereitschaft zur Einarbeitung in kundenorientierte Serviceeinsätze",
      "Freundlicher und professioneller Umgang mit Kund:innen",
      "Selbstständige, lösungsorientierte und zuverlässige Arbeitsweise",
      "Sehr gute Deutschkenntnisse (mind. C1) und Führerausweis Kategorie B",
    ],
    benefits: [
      "Vollständig ausgestattetes Servicefahrzeug zur privaten Nutzung",
      "Moderne Werkzeuge, Mess- und Diagnosegeräte",
      "Klarer Entwicklungspfad zum Servicespezialist:in oder Teamleiter:in Service",
      "Faire Pikettentschädigung und geregelte Rotation im Team",
      "5 Wochen Ferien und flexible Zeiterfassung",
      "Familiäres Team mit langjährig treuen Kunden im Grossraum Zürich",
    ],
    closingNote: [
      "Wenn du eine Servicerolle mit direktem Kundenkontakt und echter Verantwortung suchst, freuen wir uns auf deine Bewerbung. Wir melden uns innerhalb von zwei Arbeitstagen zurück und besprechen mit dir alle Details in einem kurzen Erstgespräch.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-09-28",
    validThrough: "2026-12-21",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "elektroplaner-projektierung",
    title: "Elektroplaner:in EFZ oder mit Weiterbildung (m/w/d)",
    region: "Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektro · Zürich",
    teaser:
      "Du entwickelst die Elektroplanung, bevor jemand einen Kabelkanal in die Hand nimmt. Von der ersten Studie bis zur Ausschreibung planst du elektrische Anlagen für Wohn-, Gewerbe- und Sonderbauten in Zürich, koordinierst mit Architekt:innen und Fachplaner:innen und triffst die Entscheidungen, die später auf der Baustelle funktionieren müssen. Ein etabliertes Zürcher Elektroingenieur- oder Planungsbüro mit BIM-basierten Prozessen sucht dich unbefristet.",
    compensation: "CHF 85'000 – 115'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Elektroplanung für Wohn-, Gewerbe- und Sonderbauten von der Vor- bis zur Ausführungsphase",
      "Erstellen von Prinzipschemata, Verteilerplänen und Installationsplänen in CAD (Elcad, Plancal Nova oder Revit)",
      "Erstellen von Ausschreibungsunterlagen, Devis und Massenermittlungen",
      "Koordination mit Architekt:innen, HLKS-Fachplaner:innen und Bauherrschaften",
      "Fachliche Begleitung der Ausführungsphase in enger Zusammenarbeit mit der Bauleitung",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Elektroplaner:in EFZ oder Elektroinstallateur:in EFZ mit Weiterbildung Richtung Planung",
      "Erste bis mehrjährige Erfahrung in der Elektroplanung von Vorteil",
      "Sichere Anwendung von mindestens einem CAD-System (Elcad, Plancal Nova, Revit oder Allplan)",
      "Interesse an BIM oder klarer Wille zur Einarbeitung",
      "Strukturierte, sorgfältige Arbeitsweise mit gutem technischem Verständnis",
      "Sehr gute Deutschkenntnisse (mind. C1)",
    ],
    benefits: [
      "Anspruchsvolle Projekte für private Bauherrschaften, Städte und Kantone",
      "Moderne digitale Arbeitsmittel, aktuelle CAD- und BIM-Lizenzen",
      "Gezielte Weiterentwicklung Richtung Techniker HF Elektro, Projektleitung oder BIM-Koordination",
      "Flexible Arbeitszeiten und Homeoffice-Anteil für administrative Tätigkeiten",
      "Modernes Büro in Zürich mit guter ÖV-Erschliessung",
      "Kollegiales Team mit flachen Hierarchien",
    ],
    closingNote: [
      "Wenn du in einem Umfeld arbeiten willst, in dem Planungspräzision zählt und Weiterentwicklung mehr als ein Versprechen ist, freuen wir uns auf deine Bewerbung. Ein kurzer Anruf reicht für die ersten Fragen.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-09-28",
    validThrough: "2026-12-21",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "gebaeudetechnikplaner-hlks",
    title: "Gebäudetechnikplaner EFZ Heizung, Lüftung oder Sanitär (m/w/d)",
    region: "Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "Heizungs-, Lüftungs- oder Sanitäranlagen für Wohn- und Sonderbauten in Zürich planen. Mit BIM, Homeoffice und einem Weg Richtung Techniker HF.",
    compensation: "CHF 78'000 – 105'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Du planst Heizungs-, Lüftungs- oder Sanitäranlagen von der Vorstudie bis zur Ausführungsplanung",
      "Du zeichnest Anlageschemata, Grundrisse und Details in CAD, zum Beispiel in Plancal Nova oder Revit MEP",
      "Du erstellst Ausschreibungen, Devis sowie Massen- und Kostenermittlungen",
      "Du stimmst dich mit Architektur, weiteren Fachplanungen und Bauleitung ab",
      "Du begleitest Ausführung und Inbetriebnahme bis zur Abnahme",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Gebäudetechnikplaner:in EFZ Heizung, Lüftung oder Sanitär",
      "Sicherer Umgang mit mindestens einem CAD-System wie Plancal Nova oder Revit MEP",
      "Sehr gute Deutschkenntnisse",
      "Erste Erfahrung in der Fachplanung ist von Vorteil, aber kein Muss",
      "Interesse an BIM, Wärmepumpen oder PV-Integration",
    ],
    benefits: [
      "Projekte mit viel gestalterischer Freiheit in nachhaltiger Gebäudetechnik",
      "Aktuelle CAD- und BIM-Lizenzen und moderne Arbeitsmittel",
      "Weiterbildungsbudget, etwa für Minergie, MuKEn oder BIM-Koordination",
      "Entwicklung Richtung Techniker HF, Projektleitung oder Fachbauleitung",
      "Flexible Arbeitszeiten, Homeoffice-Anteil und Büro mit sehr guter ÖV-Anbindung",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch im Büro. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist.",
      "Fragen vorab? Ruf Kevin Kigle direkt an unter 076 391 03 35.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-08",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "projektleiter-heizung-lueftung-klima",
    title: "Projektleiter Heizung, Lüftung und Klima (m/w/d)",
    region: "Grossraum Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Dübendorf",
    teaser:
      "HLK-Projekte im Grossraum Zürich von der Kalkulation bis zur Schlussrechnung führen. Volle Auftragsbücher, Bonus und fünf Wochen Ferien.",
    compensation: "CHF 95'000 – 140'000 / Jahr plus Erfolgsbeteiligung",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Du leitest Heizungs-, Lüftungs- und Klimaprojekte in Neubau, Umbau und Sanierung von der Kalkulation bis zur Übergabe",
      "Du kalkulierst, offerierst und verhandelst mit Bauherrschaften und Generalunternehmen",
      "Du planst Ausführung, Material und Termine und führst das Montageteam",
      "Du behältst Kosten, Termine und Qualität im Griff und rapportierst an die Geschäftsleitung",
      "Du bist die Ansprechperson für Kundschaft, Bauleitung und Fachplanung",
    ],
    requirements: [
      "Grundbildung als Heizungs-, Lüftungs- oder Sanitärinstallateur:in EFZ",
      "Mehrjährige Erfahrung als Projektleiter:in in Heizung, Lüftung, Klima oder Kälte",
      "Gutes Verständnis von Hydraulik und Regelungstechnik",
      "Sehr gute Deutschkenntnisse und Fahrausweis Kategorie B",
      "Weiterbildung als Projektleiter:in Gebäudetechnik oder Techniker:in HF ist von Vorteil",
    ],
    benefits: [
      "Volle Auftragsbücher mit anspruchsvollen Projekten im Grossraum Zürich",
      "Erfolgsbeteiligung, fünf Wochen Ferien und flexible Zeiterfassung",
      "Service- oder Poolfahrzeug",
      "Weiterbildungsbudget für Techniker HF, eidgenössisches Diplom oder Herstellerschulungen",
      "Klarer Weg Richtung Bereichsleitung oder Geschäftsleitung",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch beim Betrieb. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist.",
      "Fragen vorab? Ruf Kevin Kigle direkt an unter 076 391 03 35.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-07",
    addressLocality: "Dübendorf",
    addressRegion: "ZH",
  },
  {
    slug: "zeichner-tiefbau-mit-berufsbildungsfunktion",
    title: "Zeichner Tiefbau mit Berufsbildungsfunktion (m/w/d)",
    region: "Bern",
    employmentType: "Festanstellung, 80–100%",
    focus: "Tiefbau · Bern",
    teaser:
      "Du planst mit Präzision und gibst dein Wissen gerne an die nächste Generation weiter? Als Zeichner/in Tiefbau gestaltest du bei uns spannende Infrastrukturprojekte mit und begleitest gleichzeitig unsere Lernenden auf ihrem Weg ins Berufsleben. Werde Teil unseres Teams und bau mit uns an der Zukunft, im Tiefbau wie im Nachwuchs.",
    compensation: "CHF 68'000 – 80'000 / Jahr",
    startDate: "Ab sofort",
    tasks: [
      "Erstellen von Projekt-, Ausführungs- und Detailplänen im Tiefbau (Strassen, Werkleitungen, Kanalisation, Wasserversorgung)",
      "Mengenermittlung und Mithilfe bei Ausschreibungsunterlagen",
      "Nachführen von Werkleitungskatastern und Erstellen von Ausführungsdokumentationen",
      "Betreuung und Ausbildung unserer Lernenden Zeichner/in EFZ Fachrichtung Ingenieurbau",
      "Planung der Ausbildung, Begleitung im Arbeitsalltag und Führen der Lerndokumentation",
      "Mitwirkung bei der Rekrutierung neuer Lernender (Schnupperlehren, Auswahlgespräche)",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Zeichner/in EFZ Fachrichtung Ingenieurbau bzw. Bauzeichner/in Tiefbau oder gleichwertige Qualifikation",
      "Erste Berufserfahrung im Tiefbau",
      "Sichere Kenntnisse in einem oder mehreren CAD-Programme",
      "Freude an der Arbeit mit jungen Menschen, Geduld und Einfühlungsvermögen",
      "Gute Deutschkenntnisse in Wort und Schrift",
    ],
    benefits: [
      "Abwechslungsreiche Projekte von der Planung bis zur Ausführung",
      "Gezielte Weiterbildungsmöglichkeiten (z. B. Techniker/in HF, Berufsbildung)",
      "Moderne Arbeitsplätze und aktuelle Software",
      "Home-Office Möglichkeiten",
      "Attraktive Anstellungsbedingungen und fortschrittliche Sozialleistungen",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-12",
    validThrough: "2026-12-31",
    addressLocality: "Bern",
    addressRegion: "BE",
  },
  {
    slug: "elektro-sicherheitsberater-muenchenstein",
    title: "Elektro-Sicherheitsberater:in mit Kontrollkompetenz (m/w/d)",
    region: "Region Basel",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektro · Münchenstein",
    teaser:
      "Du planst und führst Sicherheitskontrollen und elektrotechnische Prüfungen in Wohn-, Büro-, Industrie- und Spezialanlagen durch. Von Photovoltaik bis Ex-Zonen. Ein etablierter Elektro- und Gebäudetechnikbetrieb in der Region Basel sucht dich unbefristet.",
    compensation: "CHF 95'000 – 120'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Planung, Durchführung und Dokumentation von Sicherheitskontrollen und elektrotechnischen Prüfungen in kleinen und mittleren Objekten",
      "Prüfungen in anspruchsvollen Umgebungen wie Spitälern, Werkstätten, explosionsgefährdeten Zonen sowie an Photovoltaikanlagen und E-Ladestationen",
      "Entwicklung individueller Lösungen für den eigenen Kundenstamm und Aufbau nachhaltiger Kundenbeziehungen über einzelne Projekte hinaus",
      "Fachliche Unterstützung des Teams und der Kundschaft bei technischen Fragestellungen rund um Anlagen, Installationen und Normabklärungen",
      "Zusammenarbeit mit weiteren Fachpersonen bei grösseren Anlagen und Projekten",
    ],
    requirements: [
      "Abgeschlossene Grundbildung in der Elektrotechnik",
      "Abgeschlossene Weiterbildung oder im letzten Ausbildungsjahr als Elektroprojektleiter:in Installation und Sicherheit, Sicherheitsberater:in oder Elektrokontrolleur:in",
      "Erfahrung im Projektmanagement und gute methodische Fähigkeiten",
      "Verhandlungssichere Deutschkenntnisse (mind. C1)",
    ],
    benefits: [
      "Vielseitiges Einsatzgebiet von Standard- bis Spezialanlagen in der gesamten Region Basel",
      "Modernste digitale Arbeitsmittel und top ausgestattete Räumlichkeiten",
      "Jährliche Entwicklungsgespräche und individuelle Karriere- und Entwicklungswege",
      "Vielfältige interne und externe Weiterbildungsangebote",
      "Kostengünstiges Personalrestaurant und kostenloser Fitnessraum vor Ort",
      "Attraktive Mitarbeitervergünstigungen und betriebliche Sozialberatung",
    ],
    closingNote: [
      "Wenn du Verantwortung übernehmen willst in einem Umfeld, das Sicherheitskompetenz ernst nimmt und dir echten Entwicklungsraum bietet, freuen wir uns auf deine Bewerbung. Wir melden uns innerhalb von zwei Arbeitstagen zurück und besprechen alle Details in einem kurzen Erstgespräch.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Münchenstein",
    addressRegion: "BL",
  },
  {
    slug: "projektleiter-elektroengineering-muenchenstein",
    title: "Projektleiter:in Elektroengineering und Elektroplanung (m/w/d)",
    region: "Region Basel",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektro · Münchenstein",
    teaser:
      "Du leitest Umbau- und Neubauprojekte im Elektroengineering von der Angebotserstellung bis zur Übergabe. Verantwortung über das gesamte Projektteam und die Kundenbeziehung. Ein etabliertes Elektro-Ingenieurunternehmen in der Region Basel sucht dich unbefristet.",
    compensation: "CHF 105'000 – 135'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Eigenverantwortliche Leitung von Umbau- und Neubauprojekten im Bereich Elektroengineering von der Angebotserstellung bis zur Abrechnung und Übergabe",
      "Fachliche und organisatorische Führung des Projektteams durch alle Projektphasen",
      "Analyse und Bewertung von Vergabeanträgen sowie Mitwirkung bei der Ausarbeitung von Werk- und Ingenieurverträgen",
      "Selbstständige Erstellung von Spezifikationen, Ausschreibungsunterlagen und Leistungsverzeichnissen",
      "Aufbau und Pflege langfristiger Kundenbeziehungen über einzelne Projekte hinaus",
    ],
    requirements: [
      "Abgeschlossene elektrotechnische Grundausbildung",
      "Geplante oder abgeschlossene Weiterbildung als Elektroingenieur:in FH, Elektrotechniker:in HF oder vergleichbar",
      "Erfahrung in der Projektleitung Elektroplanung",
      "Gute Kenntnisse in CAD- und CAE-Zeichnungsprogrammen, idealerweise auch BIM",
      "Verhandlungssichere Deutschkenntnisse (mind. C1), jede weitere Sprache willkommen",
    ],
    benefits: [
      "Anspruchsvolle Projekte mit voller Verantwortung von der Konzeption bis zur Übergabe",
      "Modernste digitale Arbeitsmittel und top ausgestattete Räumlichkeiten",
      "Jährliche Entwicklungsgespräche und individuelle Karrierepfade",
      "Vielfältige Weiterbildungsangebote, intern und extern",
      "Attraktive Mitarbeitervergünstigungen und betriebliche Sozialberatung",
      "Fitnessraum und Personalrestaurant am Standort",
    ],
    closingNote: [
      "Wenn du echte Verantwortung in einem Umfeld suchst, das Elektroengineering als Zukunftsfeld versteht und dir Freiraum zur Gestaltung lässt, freuen wir uns auf deine Bewerbung. Ein 10-minütiges Erstgespräch klärt alle offenen Fragen.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Münchenstein",
    addressRegion: "BL",
  },
  {
    slug: "elektro-baustellenleiter-gebaeudeinstallation-muenchenstein",
    title: "Elektro-Baustellenleiter:in Gebäudeinstallation (m/w/d)",
    region: "Region Basel",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektro · Münchenstein",
    teaser:
      "Du führst Elektroinstallationsteams und koordinierst Projekte im Gewerbe-, Industrie- und Dienstleistungsbereich. Verantwortung für Planung, Durchführung und Qualität. Ein etablierter Elektroinstallationsbetrieb in der Region Basel sucht dich unbefristet.",
    compensation: "CHF 90'000 – 115'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Führung von Elektroinstallationsteams und Koordination vielseitiger Projekte im Gewerbe-, Industrie- und Dienstleistungsbereich",
      "Verantwortung für Planung und Durchführung von Neuinstallationen, Unterhaltsarbeiten und Reparaturen",
      "Enge Zusammenarbeit mit Bauleitung, Lieferanten und Handwerkern anderer Gewerke zur Sicherstellung reibungsloser Projektabläufe",
      "Systematische Prüfung und Störungsbehebung bei Installationen",
      "Weitergabe von Fachwissen an Mitarbeitende und Lernende zur Ausbildung der nächsten Fachkräfte-Generation",
    ],
    requirements: [
      "Abgeschlossene Grundbildung als Elektroinstallateur:in EFZ, Montage-Elektriker:in EFZ, ESTI-Gleichwertigkeit oder vergleichbar",
      "Mindestens 3 Jahre Erfahrung in der Baustellenleitung oder Teamführung",
      "Sichere Kommunikation mit Bauleitung, Lieferanten und Handwerkern aller Gewerke",
      "Gültiger Führerausweis Kategorie B und Flexibilität in der Region Basel und Umgebung",
      "Verhandlungssichere Deutschkenntnisse (mind. C1)",
    ],
    benefits: [
      "Modernste digitale Arbeitsmittel und gut ausgestattete Werkzeuge, komplett papierloser Arbeitsalltag",
      "Exklusive Mitarbeitervergünstigungen auf Haushaltsgeräte, Werkzeuge, Elektroinstallationsmaterial und Fahrzeuge",
      "Kostenlose betriebliche Sozialberatung bei persönlichen, familiären oder finanziellen Herausforderungen",
      "Jährliche Entwicklungsgespräche und klare Karrierepfade",
      "Verschiedene Teamevents und jährliche Gesundheitswoche",
      "Fitnessraum und Personalrestaurant am Standort",
    ],
    closingNote: [
      "Wenn du Teamführung mit echter Baustellenverantwortung verbinden willst, in einem Betrieb, der digital arbeitet und seine Mitarbeitenden ernst nimmt, freuen wir uns auf deine Bewerbung. Ein kurzes Erstgespräch klärt alle Details.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Münchenstein",
    addressRegion: "BL",
  },
  {
    slug: "elektro-projektleiter-ladenbau-muenchenstein",
    title: "Elektro-Projektleiter:in mit Schwerpunkt Ladenbau und Mieterausbau (m/w/d)",
    region: "Basel",
    employmentType: "Festanstellung, 80–100%",
    focus: "Elektro · Münchenstein",
    teaser:
      "Du leitest anspruchsvolle Umbau- und Ausbauprojekte im Ladenbau, Büro- und Mieterausbau in Einkaufszentren, Geschäftshäusern und Bürokomplexen. Volle Verantwortung für die gesamte Projektabwicklung. Ein etablierter Elektroinstallationsbetrieb in der Region Basel sucht dich unbefristet.",
    compensation: "CHF 100'000 – 130'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Projektleitung anspruchsvoller Umbau- und Ausbauprojekte im Ladenbau, Büro- und Mieterausbau in Einkaufszentren, Geschäftshäusern und Bürokomplexen",
      "Verantwortung für die gesamte Abwicklung von Konzeption und Planung über Offertstellung, technische Ausarbeitung, Bauleitung bis zur Abrechnung und Übergabe",
      "Erstellung von Ausschreibungen, technischen Dokumentationen und Projektunterlagen",
      "Pflege professioneller und proaktiver Kundenkommunikation als erste Ansprechperson",
      "Fachliche und organisatorische Führung des Projektteams inklusive Personaleinsatzplanung",
      "Teilnahme an Fachmessen, Weiterbildungen und Branchentreffen zur fachlichen Weiterentwicklung",
    ],
    requirements: [
      "Abgeschlossene Grundbildung in der Elektrotechnik",
      "Abgeschlossene Weiterbildung oder auf der Zielgeraden als Elektro-Projektleiter:in Installation und Sicherheit",
      "Mindestens drei Jahre Berufserfahrung als Elektroinstallateur:in oder Elektroplaner:in, idealerweise im Ladenbau",
      "Verhandlungssichere Deutschkenntnisse (mind. C1), Französischkenntnisse willkommen",
    ],
    benefits: [
      "Anspruchsvolle Projekte mit Kundenkontakt zu Global Playern und regionalen Marken",
      "Jährliche Entwicklungsgespräche und individuelle Karrierepfade",
      "Vielfältige interne und externe Weiterbildungsangebote",
      "Top ausgestattete Büros und Sitzungsräume in modernem Hauptgebäude mit zahlreichen Parkmöglichkeiten",
      "Personalrestaurant, Fitnessraum und verschiedene Teamevents",
      "Betriebliche Sozialberatung und attraktive Mitarbeitervergünstigungen",
    ],
    closingNote: [
      "Wenn du Projektleitung mit vielseitigen Ladenbau-Projekten verbinden willst, in einem Umfeld das Gestaltungsfreiraum und persönliche Entwicklung ernst nimmt, freuen wir uns auf deine Bewerbung. Ein 30-minütiges Erstgespräch klärt alle offenen Fragen.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Münchenstein",
    addressRegion: "BL",
  },
  {
    slug: "elektro-grossprojektleiter-pharma-muenchenstein",
    title: "Elektro-Grossprojektleiter:in für Pharma und Life Sciences (m/w/d)",
    region: "Region Basel",
    employmentType: "Festanstellung, 100%",
    focus: "Elektro · Münchenstein",
    teaser:
      "Du leitest Grossprojekte für Prozessanlagen, Reinräume und Automatisierungssysteme in der Pharma- und Life-Sciences-Industrie. Zentrale Ansprechperson für industrielle Grosskunden. Ein etablierter Elektroinstallationsbetrieb in der Region Basel sucht dich unbefristet.",
    compensation: "CHF 120'000 – 155'000 / Jahr",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Zentrale Ansprechperson für industrielle Grossprojekte in den Bereichen Prozessanlagen, Reinräume, Automatisierungssysteme und spezialisierte elektrische Infrastrukturen",
      "Verantwortung für die Leitung von Grossprojekten von der Angebotsphase über Planung, Umsetzung und Controlling bis zur Übergabe",
      "Fachliche und organisatorische Führung des Projektteams inklusive Personaleinsatzplanung",
      "Aufbau und Pflege langfristiger, vertrauensvoller Kundenbeziehungen in der Pharma- und Chemiebranche",
      "Repräsentation des Unternehmens an Fachvorträgen und Messen als kompetente Anlaufstelle für Industrieinstallationen",
    ],
    requirements: [
      "Abgeschlossene Grundbildung in der Elektrotechnik",
      "Abgeschlossene Weiterbildung als Elektro-Projektleiter:in Installation und Sicherheit oder vergleichbar",
      "Fundiertes Wissen über GMP, geltende Industrienormen und branchenspezifische Vorschriften",
      "Mehrjährige Erfahrung in der Leitung von Grossprojekten, idealerweise im industriellen oder pharmazeutischen Umfeld",
      "Verhandlungssichere Deutschkenntnisse (mind. C1), Englischkenntnisse willkommen",
    ],
    benefits: [
      "Flexible Arbeitsmodelle und Homeoffice-Möglichkeiten für ausgewogene Work-Life-Balance",
      "Übernahme zusätzlicher Verantwortung und aktive Gestaltung des eigenen Karrierewegs",
      "Vielfältige interne und externe Weiterbildungsangebote",
      "Attraktive Mitarbeitervergünstigungen auf Haushaltsgeräte, Werkzeuge und Fahrzeuge",
      "Personalrestaurant, Fitnessraum und verschiedene Teamevents am Standort",
      "Betriebliche Sozialberatung bei persönlichen und familiären Herausforderungen",
    ],
    closingNote: [
      "der Pharma- und Life-Sciences-Industrie verbinden willst, in einem Umfeld das echte Verantwortung bietet und Entwicklung aktiv fördert, freuen wir uns auf deine Bewerbung. Ein 30-minütiges Erstgespräch klärt alle Details.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-10-15",
    validThrough: "2026-12-31",
    addressLocality: "Münchenstein",
    addressRegion: "BL",
  },
  {
    slug: "immobilienbewirtschafter-zuerich",
    title: "Immobilienbewirtschafter (m/w/d)",
    region: "Stadt Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Immobilien · Zürich",
    teaser:
      "Ein eigenes Immobilienportfolio in Zürich mit Budgetverantwortung bewirtschaften und eine Sachbearbeitung fachlich führen. Mit Du-Kultur.",
    compensation: "CHF 90'000 – 106'000 / Jahr bei 100%",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Du bewirtschaftest ein eigenes, abwechslungsreiches Immobilienportfolio und bist erste Ansprechperson für Eigentümerschaft, Mieterschaft, Behörden und Handwerk",
      "Du verantwortest Budget und Budgetkontrolle, Reportings und Zustandsberichte",
      "Du legst Marktmieten fest, planst den Unterhalt und setzt Mietvertrags- und Mietzinsänderungen um",
      "Du vermietest, übergibst und nimmst Objekte ab und begleitest Gesamtsanierungen und Neubauprojekte",
      "Du führst eine Sachbearbeiterin oder einen Sachbearbeiter fachlich",
    ],
    requirements: [
      "Kaufmännische Grundausbildung mit Weiterbildung im Immobilienbereich, idealerweise eidg. Fachausweis Immobilienbewirtschaftung",
      "Mehrjährige Erfahrung in der Immobilienbewirtschaftung in einer ähnlichen Rolle",
      "Sicherer Umgang mit MS Office, Erfahrung mit GARAIO REM ist von Vorteil",
      "Freude am Kontakt mit Eigentümerschaft, Mieterschaft und Handwerk",
      "Sehr gute Deutschkenntnisse",
    ],
    benefits: [
      "Eigenes Portfolio mit viel Eigenverantwortung",
      "Fachliche Führung und Raum für eigene Ideen",
      "Flache Hierarchien und Du-Kultur über alle Ebenen",
      "Eingespieltes Team mit gemeinsamen Aktivitäten",
      "Etabliertes Immobilienunternehmen mit langer Tradition",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch beim Unternehmen. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist.",
      "Fragen vorab? Ruf Max Schönpflug direkt an unter 079 704 60 00.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-09",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "architekt-entwurfsplanung-zug",
    title: "Architekt Entwurfsplanung (m/w/d)",
    region: "Kanton Zug",
    employmentType: "Festanstellung, 80–100%",
    focus: "Architektur · Baar",
    teaser:
      "Entwürfe für architektonisch anspruchsvolle Hochbauprojekte im Kanton Zug entwickeln, mit viel Gestaltungsraum in einem grösseren Büro der Zentralschweiz.",
    compensation: "CHF 105'000 – 145'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du entwickelst Entwürfe für anspruchsvolle Hochbauprojekte, von der ersten Idee bis zum ausgereiften Projekt",
      "Du arbeitest in engagierten Projektteams und bringst deine gestalterischen Ideen ein",
      "Du erstellst Pläne, 3D-Modelle und Visualisierungen in ArchiCAD und gängigen Bildbearbeitungsprogrammen",
      "Du prüfst deine Entwürfe auf Baugesetze und Vorschriften und stimmst sie mit der Projektleitung ab",
    ],
    requirements: [
      "Mindestens drei Jahre Planungserfahrung in der Schweiz",
      "Erfahrung in der Entwurfsplanung und sicherer Umgang mit den gängigen Baugesetzen",
      "Hoher gestalterischer Anspruch und eigenverantwortliche, vorausschauende Arbeitsweise",
      "Professioneller Umgang mit ArchiCAD in 3D und mit gängigen Bildbearbeitungsprogrammen",
      "Sehr gute Deutschkenntnisse in Wort und Schrift",
    ],
    benefits: [
      "Architektonisch anspruchsvolle und abwechslungsreiche Projekte",
      "Viel Gestaltungsraum in engagierten Projektteams",
      "Zeitgemässe Anstellungsbedingungen",
      "Modernes, zentral gelegenes Büro im Kanton Zug",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf und ein paar Projekte aus deinem Portfolio, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch im Büro. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist.",
      "Fragen vorab? Ruf Max Schönpflug direkt an unter 079 704 60 00.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-09",
    addressLocality: "Baar",
    addressRegion: "ZG",
  },
  {
    slug: "entwurfsarchitekt-zuerich",
    title: "Entwurfsarchitekt (m/w/d)",
    region: "Stadt Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Architektur · Zürich",
    teaser:
      "Entwürfe für Bauten im Luxussegment in einem renommierten Zürcher Architekturbüro. Mit Erfahrung auch als Kader und bis CHF 180'000.",
    compensation: "CHF 110'000 – 180'000 / Jahr je nach Erfahrung, mit Kaderfunktion",
    startDate: "Nach Vereinbarung",
    tasks: [
      "Du entwickelst Entwürfe für hochwertige Bauten im Luxussegment, von der ersten Skizze bis zum ausgereiften Projekt",
      "Du übersetzt die Wünsche anspruchsvoller Bauherrschaften in eine klare architektonische Haltung",
      "Du arbeitest an Materialisierung, Details und Visualisierungen auf höchstem Niveau",
      "Du präsentierst Entwürfe gegenüber der Bauherrschaft und vertrittst sie überzeugend",
      "Mit entsprechender Erfahrung übernimmst du Verantwortung im Kader und führst ein Entwurfsteam",
    ],
    requirements: [
      "Abgeschlossenes Architekturstudium an einer ETH oder Fachhochschule",
      "Mehrjährige Erfahrung in der Entwurfsplanung in der Schweiz, idealerweise im gehobenen Wohnungsbau",
      "Ausgeprägtes Gespür für Proportion, Material und Detail",
      "Sicherer Umgang mit gängiger CAD- und Visualisierungssoftware",
      "Sehr gute Deutschkenntnisse und ein souveräner Auftritt gegenüber Bauherrschaften",
    ],
    benefits: [
      "Projekte im Luxussegment mit hohem gestalterischem Anspruch",
      "Lohn bis CHF 180'000 und Kaderfunktion je nach Erfahrung",
      "Renommiertes Architekturbüro in der Stadt Zürich",
      "Gut erreichbar mit dem ÖV, ab Zug ist Zürich HB in rund 25 Minuten erreichbar",
    ],
    closingNote: [
      "Du wohnst zwischen Zürich und Zug, im Knonaueramt oder am Zimmerberg, oder pendelst gern? Dann passt diese Stelle auch geografisch.",
      "Du schickst uns deinen Lebenslauf und eine Auswahl aus deinem Portfolio, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht. Du hörst nach jedem Schritt von uns, auch wenn es eine Absage ist.",
      "Fragen vorab? Ruf Max Schönpflug direkt an unter 079 704 60 00.",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-09",
    validThrough: "2027-01-09",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "servicetechniker-brandmeldeanlagen-aargau",
    title: "Servicetechniker Brandmeldeanlagen (m/w/d)",
    region: "Kanton Aargau",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Aarau",
    teaser:
      "Brandmeldeanlagen im Aargau warten und in Betrieb nehmen, mit eigenem Elektroauto auch für privat und freier Planung deiner Einsätze.",
    compensation: "CHF 80'000 – 100'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du wartest, inspizierst und reparierst Brandmeldeanlagen bei der Kundschaft und dokumentierst deine Einsätze digital",
      "Du analysierst Störungen und behebst sie direkt vor Ort",
      "Du nimmst neue Anlagen in Betrieb und erweiterst bestehende Systeme",
      "Du begleitest Abnahmen und Kontrollen durch die Behörden und führst Systemtests durch",
      "Du unterstützt dein Team im Pikettdienst",
    ],
    requirements: [
      "Technische Grundbildung, zum Beispiel als Elektroinstallateur:in EFZ oder Automatiker:in EFZ",
      "Mehrjährige Erfahrung in Service, Unterhalt oder Instandhaltung technischer Anlagen",
      "Gute IT-Anwenderkenntnisse und Freude an digitalen Arbeitsmitteln",
      "Erfahrung mit Brandmeldeanlagen und den VKF-Brandschutzvorschriften ist von Vorteil, aber kein Muss",
      "Sehr gute Deutschkenntnisse und Freude am Kontakt mit der Kundschaft",
    ],
    benefits: [
      "Eigenes Elektroauto, das du auch privat nutzen darfst",
      "Freiheit bei der Planung deiner Einsätze",
      "Bezahlte Weiterbildungen und klare Entwicklungsmöglichkeiten",
      "Stabile Aufträge in einer Branche, die immer gebraucht wird",
      "Eine Aufgabe mit Sinn, deine Arbeit schützt Menschen",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch und begleiten dich bis zur Unterschrift. Dein Dossier geht nur mit deiner Zustimmung weiter. Fragen vorab? Buch dir direkt einen kurzen Termin bei uns!",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Aarau",
    addressRegion: "AG",
  },
  {
    slug: "servicetechniker-sicherheitsanlagen-olten",
    title: "Servicetechniker Sicherheitsanlagen (m/w/d)",
    region: "Region Olten, Solothurn und Basel",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Olten",
    teaser:
      "Gaswarn- und Sicherheitsanlagen in der Industrie betreuen, zwischen Olten und Basel. Mit eigenem Elektroauto und Aktienprogramm.",
    compensation: "CHF 82'000 – 105'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du nimmst stationäre Gaswarnanlagen in Betrieb, modernisierst und erweiterst sie",
      "Du behebst Störungen und führst die periodische Wartung bestehender Anlagen durch",
      "Du berätst die Kundschaft vor Ort zu Anforderungen und Sicherheitsfragen",
      "Du erstellst und pflegst die technische Dokumentation der Anlagen",
      "Du instruierst Elektriker:innen und Betreiber und leistest Pikettdienst",
    ],
    requirements: [
      "Technische Grundbildung, zum Beispiel als Elektroinstallateur:in EFZ oder Automatiker:in EFZ",
      "Erfahrung in Service, Unterhalt oder Instandhaltung technischer Anlagen",
      "Freude an der Arbeit in Industrieumgebungen mit klaren Sicherheitsvorschriften",
      "Erfahrung mit Brandmelde- oder anderen Sicherheitsanlagen ist von Vorteil",
      "Sehr gute Deutschkenntnisse und Fahrausweis Kategorie B",
    ],
    benefits: [
      "Eigenes Elektroauto, das du auch privat nutzen darfst",
      "Selbstständiges Arbeiten mit Freiheit bei der Einsatzplanung",
      "Bezahlte Weiterbildungen und viele Entwicklungsmöglichkeiten",
      "Zugang zu einem Aktienprogramm für Mitarbeitende",
      "Abwechslungsreiche Einsätze in der Industrie",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch und begleiten dich bis zur Unterschrift. Dein Dossier geht nur mit deiner Zustimmung weiter. Fragen vorab? Buch dir direkt einen kurzen Termin bei uns!",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Olten",
    addressRegion: "SO",
  },
  {
    slug: "verkaufsingenieur-gebaeudeautomation-zuerich",
    title: "Verkaufsingenieur Gebäudeautomation (m/w/d)",
    region: "Stadt Zürich",
    employmentType: "Festanstellung, 80–100%",
    focus: "Gebäudetechnik · Zürich",
    teaser:
      "Gebäudeautomation modernisieren und verkaufen, vom ersten Anlagencheck bis zum Vertrag. Zürich, 2 bis 3 Tage Homeoffice pro Woche.",
    compensation: "CHF 100'000 – 125'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du betreust und entwickelst bestehende Kund:innen und analysierst ihre Gebäudeautomationsanlagen",
      "Du erkennst Potenziale für Modernisierung und Migration und erarbeitest mit Fachpersonen massgeschneiderte Lösungen",
      "Du erstellst Angebote, verfolgst sie nach und baust deine Pipeline aktiv auf",
      "Du berätst deine Kundschaft technisch und wirtschaftlich bis zum Vertragsabschluss",
      "Du arbeitest eng mit Service, Engineering und Projektabwicklung zusammen",
    ],
    requirements: [
      "Technische Ausbildung in Gebäudeautomation, Automation, Elektrotechnik oder HLK",
      "Fundiertes Wissen in Gebäudeautomation, vom Management- bis zur Feldebene",
      "Erfahrung mit Modernisierungen, Migrationen oder im technischen Verkauf beziehungsweise in der Projektleitung",
      "Unternehmerisches Denken und ein überzeugendes Auftreten",
      "Sehr gute Deutsch- und gute Englischkenntnisse",
    ],
    benefits: [
      "Zwei bis drei Tage Homeoffice pro Woche als Standard",
      "Vergünstigtes ÖV-Abo und Gratisparkplätze",
      "Pauschale für die geschäftliche Nutzung deines Privatautos",
      "Vielfältige Weiterbildungsmöglichkeiten",
      "Zugang zu einem Aktienprogramm für Mitarbeitende",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht. Passt es für beide Seiten, organisieren wir das Gespräch und begleiten dich bis zur Unterschrift. Dein Dossier geht nur mit deiner Zustimmung weiter.",
      "Fragen vorab? Buch dir direkt einen kurzen Termin mit uns!",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
  {
    slug: "projektingenieur-niederspannungsschaltanlagen-zuerich",
    title: "Projektingenieur Niederspannungsschaltanlagen (m/w/d)",
    region: "Stadt Zürich",
    employmentType: "Festanstellung, 60–100%",
    focus: "Elektro · Zürich",
    teaser:
      "Niederspannungsschaltanlagen projektieren, von der Spezifikation bis zur Abnahme. Zürich, ab 60 %, mit 2 bis 3 Tagen Homeoffice pro Woche.",
    compensation: "CHF 95'000 – 130'000 / Jahr bei 100%",
    startDate: "Ab sofort",
    tasks: [
      "Du projektierst Niederspannungsschaltanlagen und erarbeitest technisch und wirtschaftlich optimale Lösungen",
      "Du setzt Spezifikationen und Ausschreibungen in Projektierungs-, Dokumentations- und Fertigungsunterlagen um",
      "Du führst Berechnungen und Dimensionierungen durch und unterstützt bei Netzberechnungen",
      "Du klärst Schnittstellen zu Stromschienen, Netzersatzanlagen, USV-Systemen und Elektroinstallationen",
      "Du begleitest Projekte von der Auftragsklärung bis zur Abnahme",
    ],
    requirements: [
      "Grundbildung als Elektroinstallateur:in EFZ, Automatiker:in EFZ oder vergleichbar",
      "Weiterbildung in Elektro- oder Energietechnik auf Stufe HF, FH oder HFP, auch wenn du gerade daran bist",
      "Erfahrung in der Projektierung von Schaltanlagen oder Energieverteilungen",
      "Kenntnisse in EPLAN oder AutoCAD sind von Vorteil",
      "Verhandlungssicheres Deutsch und gute Englischkenntnisse",
    ],
    benefits: [
      "Zwei bis drei Tage Homeoffice pro Woche als Standard",
      "Flexibles Pensum ab 60 Prozent",
      "Vergünstigtes ÖV-Abo und Gratisparkplätze",
      "Vielfältige Weiterbildungsmöglichkeiten",
      "Zugang zu einem Aktienprogramm für Mitarbeitende",
    ],
    closingNote: [
      "Du schickst uns deinen Lebenslauf, ein Motivationsschreiben brauchen wir nicht. Innert zwei Arbeitstagen rufen wir dich an und erzählen dir in 15 Minuten alles, was nicht im Inserat steht.",
      "Passt es für beide Seiten, organisieren wir das Gespräch und begleiten dich bis zur Unterschrift. Dein Dossier geht nur mit deiner Zustimmung weiter. Fragen vorab? Buch dir direkt einen kurzen Termin mit uns!",
    ],
    note: "Diskrete Besetzung · Alle Angaben vertraulich",
    datePosted: "2026-11-20",
    validThrough: "2027-01-10",
    addressLocality: "Zürich",
    addressRegion: "ZH",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "headhunter-fuer-fachkraefte",
    title: "Was macht ein Headhunter für Fachkräfte? Ablauf, Kosten und Diskretion",
    category: "Markt",
    readTime: "6 Min.",
    publishedAt: "10. Dezember 2026",
    teaser:
      "Was ein Headhunter für dich tut, was er kosten darf und woran du einen guten erkennst.",
    intro:
      "Ein Headhunter sucht im Auftrag einer Firma gezielt nach Fachkräften und spricht sie direkt an, oft für Stellen, die nie ausgeschrieben werden. Für dich ist das in der Regel kostenlos, denn die Firma bezahlt die Suche. Das Gesetz erlaubt zwar eine kleine Gebühr von Stellensuchenden, seriöse Headhunter in der Schweiz verlangen aber nichts.",
    sections: [
      {
        id: "was-macht-ein-headhunter-genau",
        title: "Was macht ein Headhunter genau?",
        paragraphs: [
          "Ein Headhunter bekommt von einer Firma den Auftrag, eine bestimmte Stelle zu besetzen. Er sucht dafür passende Leute, meist solche, die gar nicht aktiv suchen. Er ruft sie an, klärt im Gespräch, ob die Stelle passt, und stellt nur die passenden Profile vor.",
          "Für dich heisst das, du musst nicht selbst suchen und keine Bewerbung schreiben. Der Headhunter kennt die Firma, das Team und die Gründe, warum die Stelle frei ist. Er bereitet dich auf die Gespräche vor und hilft dir beim Lohn.",
        ],
      },
      {
        id: "was-ist-der-unterschied-zum-temporaerbuero",
        title: "Was ist der Unterschied zum Temporärbüro?",
        paragraphs: [
          "Ein Headhunter vermittelt dich in eine Festanstellung. Dein Arbeitsvertrag läuft direkt mit der neuen Firma. Bei einem Temporärbüro bist du dagegen beim Büro selbst angestellt und wirst an eine Firma ausgeliehen. Das Gesetz nennt das Personalverleih.",
        ],
      },
      {
        id: "kostet-mich-ein-headhunter-etwas",
        title: "Kostet mich ein Headhunter etwas?",
        paragraphs: [
          "In der Regel nicht. Die Firma, die eine Stelle besetzen will, bezahlt den Headhunter. Bei ScaleZ zahlst du nichts, weder vorher noch nachher.",
          "Das Arbeitsvermittlungsgesetz erlaubt Vermittlern trotzdem, von Stellensuchenden Geld zu verlangen. Die Einschreibegebühr beträgt höchstens CHF 45. Eine Provision darf höchstens 5 % des ersten Bruttojahreslohns ausmachen und ist nur geschuldet, wenn du über den Vermittler einen Vertrag abschliesst. Verlangt jemand Geld von dir, lies den Vertrag genau, bevor du unterschreibst.",
        ],
      },
      {
        id: "erfaehrt-mein-chef-davon",
        title: "Erfährt mein Chef davon?",
        paragraphs: [
          "Nein, sofern der Headhunter seriös arbeitet. Das Gesetz verpflichtet Vermittler, Daten über Stellensuchende geheim zu halten und nur so weit zu bearbeiten, wie es für die Vermittlung nötig ist.",
          "In der Praxis heisst das, dein Profil geht nur an Firmen, denen du vorher zugestimmt hast. Auf Wunsch zuerst ohne Namen. Bei ScaleZ telefonieren wir zu Zeiten, die dir passen, und schreiben an deine private Adresse.",
        ],
      },
      {
        id: "woher-hat-der-headhunter-meine-nummer",
        title: "Woher hat der Headhunter meine Nummer?",
        paragraphs: [
          "Meist aus deinem LinkedIn Profil, aus Empfehlungen von Kollegen oder aus dem eigenen Netzwerk in der Branche. Ein seriöser Headhunter sagt dir offen, wie er auf dich gekommen ist, wenn du fragst.",
        ],
      },
      {
        id: "wie-laeuft-die-zusammenarbeit-ab",
        title: "Wie läuft die Zusammenarbeit ab?",
        paragraphs: [
          "Alles beginnt mit einem ersten Gespräch von 15 bis 30 Minuten am Telefon. Ihr klärt dabei, was du suchst und was nicht. Danach stellt dir der Headhunter passende Stellen vor, mit Firma, Aufgaben und Rahmenbedingungen.",
          "Erst wenn du einverstanden bist, geht dein Profil mit seiner Empfehlung an die Firma. Vor den Gesprächen bereitet er dich vor, danach holt er das Feedback der Firma ein. Kommt ein Angebot, hilft er dir, es einzuordnen, und verhandelt Lohn, Pensum und Startdatum mit.",
        ],
      },
      {
        id: "was-bringt-dir-ein-headhunter-gegenueber-einer-normalen-bewerbung",
        title: "Was bringt dir ein Headhunter gegenüber einer normalen Bewerbung?",
        paragraphs: [
          "Der grösste Unterschied ist die Rückmeldung. Laut einer Umfrage von Indeed aus dem Mai 2026 hat die grosse Mehrheit der Stellensuchenden in der Schweiz zuletzt auf eine Bewerbung gar keine Antwort bekommen. Ein Headhunter holt das Feedback für dich ein, auch wenn es ein Nein ist.",
          "Dazu kommt der Zugang. Viele Firmen lassen gezielt suchen, ohne ein Inserat zu schalten. Diese Stellen findest du auf keinem Jobportal.",
        ],
      },
      {
        id: "woran-erkennst-du-einen-serioesen-headhunter",
        title: "Woran erkennst du einen seriösen Headhunter?",
        paragraphs: [
          "Ein seriöser Headhunter nennt dir die Firma, bevor er dein Profil weitergibt, und schickt deinen Lebenslauf nie ohne deine Zustimmung. Er kennt deinen Beruf und stellt dir konkrete Fragen dazu.",
          "Geld verlangt er von dir keines. Er meldet sich auch dann, wenn es nicht klappt. Er verlangt auch nicht, dass du nur mit ihm arbeitest, denn solche Klauseln sind nach Gesetz nichtig.",
        ],
      },
      {
        id: "soll-ich-zurueckrufen-wenn-ich-gar-nicht-suche",
        title: "Soll ich zurückrufen, wenn ich gar nicht suche?",
        paragraphs: [
          "Ja, ein kurzes Gespräch kostet dich nichts. Du erfährst, was dein Profil am Markt wert ist, und kannst danach immer noch Nein sagen.",
        ],
      },
      {
        id: "darf-ich-mit-mehreren-headhuntern-gleichzeitig-arbeiten",
        title: "Darf ich mit mehreren Headhuntern gleichzeitig arbeiten?",
        paragraphs: [
          "Ja. Klauseln, die dir das verbieten, sind nichtig. Sag aber offen, wo du schon vorgestellt wurdest, damit keine Firma dein Profil doppelt bekommt.",
        ],
      },
      {
        id: "schickt-ein-headhunter-meinen-lebenslauf-ohne-erlaubnis-weiter",
        title: "Schickt ein Headhunter meinen Lebenslauf ohne Erlaubnis weiter?",
        paragraphs: [
          "Ein seriöser Headhunter nie. Frag am Anfang nach, wie er das handhabt. Bei ScaleZ geht kein Profil ohne dein Okay an eine Firma.",
        ],
      },
      {
        id: "bekomme-ich-eine-rueckmeldung-wenn-es-nicht-klappt",
        title: "Bekomme ich eine Rückmeldung, wenn es nicht klappt?",
        paragraphs: [
          "Bei ScaleZ ja, auf jede Anfrage. Frag bei jedem Headhunter am Anfang, wann und wie er sich meldet.",
        ],
      },
      {
        id: "lust-auf-ein-erstes-gespraech",
        title: "Lust auf ein erstes Gespräch?",
        paragraphs: [
          "15 Minuten mit Kevin oder Max reichen, um zu klären, ob ein Wechsel für dich Sinn macht. Kostenlos und diskret.",
        ],
      },
    ],
  },
  {
    slug: "kuendigen-schweiz",
    title: "Richtig kündigen in der Schweiz. Fristen, Form und Vorlage",
    category: "Prozess",
    readTime: "5 Min.",
    publishedAt: "10. Dezember 2026",
    teaser:
      "Welche Frist gilt, wann deine Kündigung ankommen muss und was ins Schreiben gehört. Einfach erklärt nach Schweizer Recht.",
    intro:
      "Du kündigst in der Schweiz richtig, wenn deine Kündigung vor Beginn der Frist bei deinem Arbeitgeber eintrifft. Ohne andere Regel im Vertrag gilt nach der Probezeit im ersten Dienstjahr ein Monat, vom zweiten bis neunten Dienstjahr zwei Monate und danach drei Monate, jeweils auf Ende Monat. Schriftlich kündigen musst du nicht, ein eingeschriebener Brief schützt dich aber vor Streit.",
    sections: [
      {
        id: "welche-kuendigungsfrist-gilt-fuer-mich",
        title: "Welche Kündigungsfrist gilt für mich?",
        paragraphs: [
          "Das hängt davon ab, wie lange du schon in der Firma arbeitest. Steht in deinem Arbeitsvertrag oder im GAV nichts anderes, gelten die Fristen aus dem Obligationenrecht.",
          "In der Probezeit beträgt die Frist 7 Kalendertage, und du kannst auf jeden beliebigen Tag kündigen. Im ersten Dienstjahr gilt eine Frist von einem Monat. Vom zweiten bis zum neunten Dienstjahr sind es zwei Monate, ab dem zehnten Dienstjahr drei Monate. Nach der Probezeit endet die Frist immer auf Ende eines Monats.",
          "Quelle SECO, Art. 335b und 335c OR. Schau trotzdem zuerst in deinen Vertrag. Viele Firmen vereinbaren längere Fristen, gerade für Kader und Projektleitung.",
        ],
      },
      {
        id: "wann-muss-die-kuendigung-beim-arbeitgeber-sein",
        title: "Wann muss die Kündigung beim Arbeitgeber sein?",
        paragraphs: [
          "Massgebend ist der Tag, an dem die Kündigung ankommt, nicht der Poststempel. Willst du mit einem Monat Frist auf Ende August gehen, muss deine Kündigung spätestens am 31. Juli bei deinem Arbeitgeber sein.",
          "Verschick einen eingeschriebenen Brief deshalb rund zehn Tage vor Beginn der Frist. Denk daran, dass am Samstag keine eingeschriebene Post zugestellt wird. Gibst du die Kündigung persönlich ab, lass dir den Empfang mit Datum und Unterschrift bestätigen.",
          "Kommt die Kündigung zu spät an, ist sie nicht ungültig. Dein Arbeitsverhältnis endet dann einfach erst am nächsten möglichen Termin, also oft einen Monat später als geplant. Das kann deinen Start beim neuen Arbeitgeber gefährden.",
        ],
      },
      {
        id: "muss-ich-schriftlich-kuendigen",
        title: "Muss ich schriftlich kündigen?",
        paragraphs: [
          "Nein, nach Gesetz gilt auch eine mündliche Kündigung. Schriftlich musst du nur kündigen, wenn dein Vertrag, ein GAV oder ein Normalarbeitsvertrag das verlangt. Trotzdem empfehlen wir immer einen Brief, denn im Streitfall musst du beweisen, wann du gekündigt hast.",
          "Eine Begründung brauchst du nicht. Nur wenn dein Arbeitgeber es verlangt, musst du den Grund schriftlich nennen.",
        ],
      },
      {
        id: "was-gehoert-in-ein-kuendigungsschreiben",
        title: "Was gehört in ein Kündigungsschreiben?",
        paragraphs: [
          "Ein gutes Kündigungsschreiben ist kurz und eindeutig. Es braucht keine Erklärung und keine Entschuldigung. Schreib oben deinen Namen und deine Adresse hin, darunter Firma und Adresse deines Arbeitgebers. Danach folgen Ort und Datum sowie der Betreff «Kündigung meines Arbeitsvertrags».",
          "Der wichtigste Satz nennt den Termin, zum Beispiel «Hiermit kündige ich meinen Arbeitsvertrag fristgerecht per 31. März 2027.» Bitte danach um eine schriftliche Bestätigung und um ein Arbeitszeugnis. Ein kurzer Dank ist freiwillig, er hinterlässt aber einen guten Eindruck. Zum Schluss unterschreibst du von Hand.",
          "Mehr braucht es nicht. Halte dein Schreiben kurz und bleib sachlich, auch wenn du nicht im Guten gehst.",
        ],
      },
      {
        id: "kann-ich-meine-ferien-waehrend-der-kuendigungsfrist-beziehen",
        title: "Kann ich meine Ferien während der Kündigungsfrist beziehen?",
        paragraphs: [
          "Ja, grundsätzlich schon. Offene Ferien solltest du wenn möglich noch während der Kündigungsfrist beziehen. Wann genau, sprichst du mit deinem Arbeitgeber ab. Plane das früh, damit am letzten Tag kein Guthaben übrig bleibt, über das ihr streiten müsst.",
        ],
      },
      {
        id: "darf-ich-waehrend-der-kuendigungsfrist-zu-vorstellungsgespraechen",
        title: "Darf ich während der Kündigungsfrist zu Vorstellungsgesprächen?",
        paragraphs: [
          "Ja. Sobald gekündigt ist, muss dir dein Arbeitgeber Zeit für die Stellensuche geben, egal wer gekündigt hat. Bei einer Vollzeitstelle gilt etwa ein halber Tag pro Woche als angemessen. Sprich die Termine mit deinem Vorgesetzten ab.",
        ],
      },
      {
        id: "wann-bekomme-ich-mein-arbeitszeugnis",
        title: "Wann bekomme ich mein Arbeitszeugnis?",
        paragraphs: [
          "Du kannst jederzeit ein Arbeitszeugnis verlangen, nicht erst am letzten Tag. Verlang es früh, denn du brauchst es oft schon für die nächste Bewerbung. Lies es genau durch und bitte um eine Korrektur, wenn etwas fehlt oder nicht stimmt.",
        ],
      },
      {
        id: "was-gilt-wenn-ich-nach-der-kuendigung-krank-werde",
        title: "Was gilt, wenn ich nach der Kündigung krank werde?",
        paragraphs: [
          "Die Sperrfristen bei Krankheit oder Unfall schützen dich vor einer Kündigung durch den Arbeitgeber. Kündigst du selbst, kannst du dich darauf nicht berufen. Du darfst also auch kündigen, während du krank bist, und deine Frist läuft normal weiter.",
        ],
      },
      {
        id: "wann-ist-der-richtige-zeitpunkt-fuer-die-kuendigung",
        title: "Wann ist der richtige Zeitpunkt für die Kündigung?",
        paragraphs: [
          "Kündige erst, wenn dein neuer Vertrag unterschrieben ist. Eine mündliche Zusage reicht nicht. Rechne dann rückwärts. Wann willst du beim neuen Arbeitgeber starten, wie lang ist deine Frist, und bis wann muss die Kündigung ankommen?",
          "Wenn du mit ScaleZ wechselst, rechnen wir das mit dir durch und stimmen den Starttermin mit der neuen Firma ab.",
        ],
      },
      {
        id: "kann-ich-per-e-mail-kuendigen",
        title: "Kann ich per E-Mail kündigen?",
        paragraphs: [
          "Wenn dein Vertrag keine Schriftform verlangt, ist auch eine Kündigung per E-Mail gültig. Sie ist im Streitfall aber schwer zu beweisen. Verlangt dein Vertrag Schriftform, reicht eine E-Mail in der Regel nicht.",
        ],
      },
      {
        id: "wie-kuendige-ich-in-der-probezeit",
        title: "Wie kündige ich in der Probezeit?",
        paragraphs: [
          "In der Probezeit beträgt die Frist 7 Kalendertage und endet an jedem beliebigen Tag. Die Kündigung muss noch während der Probezeit bei deinem Arbeitgeber eintreffen.",
        ],
      },
      {
        id: "was-passiert-wenn-ich-die-frist-falsch-berechne",
        title: "Was passiert, wenn ich die Frist falsch berechne?",
        paragraphs: [
          "Dann endet dein Arbeitsverhältnis erst am nächsten zulässigen Termin. Die Kündigung bleibt gültig, du bleibst einfach länger angestellt.",
        ],
      },
      {
        id: "muss-ich-bis-zum-letzten-tag-arbeiten",
        title: "Muss ich bis zum letzten Tag arbeiten?",
        paragraphs: [
          "Ja, ausser dein Arbeitgeber stellt dich frei oder ihr vereinbart etwas anderes. Offene Ferien kannst du in der Regel in die Kündigungsfrist legen.",
        ],
      },
      {
        id: "hast-du-ein-neues-angebot",
        title: "Hast du ein neues Angebot?",
        paragraphs: [
          "Bevor du kündigst, lohnt sich ein zweiter Blick auf Lohn, Pensum und Startdatum. Wir gehen das Angebot mit dir durch, kostenlos und diskret.",
          "Melde Dich gerne bei uns für ein unverbindliches Erstgespräch!",
        ],
      },
    ],
  },
  {
    slug: "lohn-immobilienbewirtschafter-schweiz-2026",
    title: "Lohn Immobilienbewirtschafter Schweiz 2026",
    category: "Markt",
    readTime: "6 Min.",
    publishedAt: "20. November 2026",
    teaser:
      "Immobilienbewirtschafter verdienen in der Schweiz im Schnitt rund CHF 85'000, erfahrene über CHF 100'000. Löhne nach Erfahrung, Region und Fachausweis.",
    intro:
      "Immobilienbewirtschafter:innen verdienen in der Schweiz laut den Lohnangaben auf jobs.ch im Schnitt rund CHF 85'000 pro Jahr, im Kanton Zürich rund CHF 92'000. In der Sachbearbeitung liegt der Durchschnitt bei rund CHF 65'000, der Schritt zur eigenen Bewirtschaftung ist also einer der grössten Lohnsprünge der Branche. Hier findest du die Löhne nach Erfahrung, den Unterschied zwischen Zürich und dem Rest der Schweiz und den Weg dorthin.",
    sections: [
      {
        id: "was-verdient-ein-immobilienbewirtschafter-in-der-schweiz",
        title: "Was verdient ein Immobilienbewirtschafter in der Schweiz?",
        paragraphs: [
          "Der Durchschnittslohn für Immobilienbewirtschafter:innen liegt laut jobs.ch bei rund CHF 85'000 pro Jahr, das sind bei 13 Monatslöhnen etwa CHF 6'500 pro Monat. Im Kanton Zürich sind es mit rund CHF 92'300 deutlich mehr, basierend auf über 600 Lohnangaben allein in diesem Kanton.",
          "Ein zweiter Lohnrechner bestätigt dieses Bild. Auf kununu liegt der Durchschnitt bei CHF 86'500, basierend auf 459 Lohnangaben, die meisten Angaben liegen zwischen rund CHF 79'500 und 89'300. Die gesamte Spanne reicht von CHF 69'700 bis CHF 118'600.",
          "Die Bezeichnungen sind nicht einheitlich. Immobilienverwalter:in und Immobilienbewirtschafter:in meinen meist dieselbe Funktion, und auch die Lohnangaben auf jobs.ch liegen für beide Begriffe praktisch gleich.",
        ],
      },
      {
        id: "wie-entwickelt-sich-der-lohn-mit-der-erfahrung",
        title: "Wie entwickelt sich der Lohn mit der Erfahrung?",
        paragraphs: [
          "In den ersten zwei Jahren als Bewirtschafter:in liegt der Durchschnitt laut jobs.ch bei rund CHF 76'700, nach drei bis fünf Jahren bei rund CHF 79'300. Nach sechs bis acht Jahren sind es rund CHF 85'000, nach neun bis elf Jahren rund CHF 88'700.",
          "Wer über 21 Jahre im Beruf ist, kommt im Schnitt auf rund CHF 102'200. Der Lohn steigt also stetig, ohne grosse Sprünge innerhalb derselben Funktion. kununu kommt zu einem ähnlichen Ergebnis. Mit weniger als drei Jahren Erfahrung liegt der Lohn dort im Schnitt bei CHF 78'500, nach zehn Jahren Erfahrung bei CHF 100'700.",
        ],
      },
      {
        id: "von-der-sachbearbeitung-in-die-bewirtschaftung",
        title: "Von der Sachbearbeitung in die Bewirtschaftung",
        paragraphs: [
          "Der grösste Schritt passiert beim Wechsel aus der Sachbearbeitung in die eigene Bewirtschaftung. Sachbearbeiter:innen Immobilienbewirtschaftung verdienen laut jobs.ch im Schnitt rund CHF 65'000 pro Jahr, in Zürich rund CHF 66'000.",
          "Wer ein eigenes Portfolio übernimmt, startet im Schnitt bereits bei rund CHF 76'700. Der Abstand von gut CHF 10'000 zeigt, wie viel die Verantwortung für eigene Liegenschaften, Budgets und Eigentümerschaften wert ist.",
          "Der übliche Weg dorthin führt über eine kaufmännische Grundausbildung, erste Jahre in der Sachbearbeitung und die Berufsprüfung Immobilienbewirtschafter:in mit eidgenössischem Fachausweis. Viele Inserate für Bewirtschaftungsstellen nennen diesen Fachausweis ausdrücklich.",
        ],
      },
      {
        id: "quereinstieg-aus-kv-und-banken",
        title: "Quereinstieg aus KV und Banken",
        paragraphs: [
          "Die Immobilienbewirtschaftung ist ein naheliegender Schritt für Leute mit kaufmännischem Hintergrund, auch aus Banken und Versicherungen. Zahlen, Verträge und Kundenkontakt kennen sie bereits, neu dazu kommen Mietrecht, Unterhalt und der Umgang mit Handwerk und Mieterschaft.",
          "Wer quer einsteigt, beginnt meist in der Sachbearbeitung und baut parallel den Fachausweis auf. Mit Erfahrung aus der Finanzbranche kann der Weg in die Bewirtschaftung oder in Richtung Portfolio- und Asset-Management kürzer sein.",
        ],
      },
      {
        id: "was-den-lohn-in-der-immobilienbewirtschaftung-bewegt",
        title: "Was den Lohn in der Immobilienbewirtschaftung bewegt",
        paragraphs: [
          "Am stärksten wirken Grösse und Art des Portfolios. Wer Gewerbeliegenschaften, Stockwerkeigentum oder Sanierungen und Neubauprojekte begleitet, trägt mehr Verantwortung als bei einem reinen Wohnportfolio.",
          "Dazu kommen Führungsaufgaben, etwa die fachliche Führung einer Sachbearbeitung, und die Region. Zürich liegt im Schnitt rund CHF 7'000 über dem Schweizer Durchschnitt.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-immobilienbewirtschafter-pro-monat",
        title: "Wie viel verdient ein Immobilienbewirtschafter pro Monat?",
        paragraphs: [
          "Im Schnitt rund CHF 6'500 brutto pro Monat bei 13 Monatslöhnen, im Kanton Zürich rund CHF 7'100.",
        ],
      },
      {
        id: "was-verdient-ein-sachbearbeiter-immobilienbewirtschaftung",
        title: "Was verdient ein Sachbearbeiter Immobilienbewirtschaftung?",
        paragraphs: [
          "Laut den Lohnangaben auf jobs.ch im Schnitt rund CHF 65'000 pro Jahr, in Zürich rund CHF 66'000.",
        ],
      },
      {
        id: "braucht-man-fuer-die-bewirtschaftung-einen-fachausweis",
        title: "Braucht man für die Bewirtschaftung einen Fachausweis?",
        paragraphs: [
          "Gesetzlich nicht, viele Arbeitgeber setzen ihn aber voraus oder wünschen ihn. Die Berufsprüfung Immobilienbewirtschafter:in mit eidgenössischem Fachausweis ist der übliche Weg aus der Sachbearbeitung in die eigene Bewirtschaftung.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Wir besetzen aktuell Stellen in der Immobilienbewirtschaftung in Zürich und wissen, was Verwaltungen und Immobilienunternehmen für welches Profil gerade bezahlen.",
          "Wenn du wissen willst, wo du stehst, buch dir 30 Minuten mit uns: https://bookings.cloud.microsoft/bookwithme/user/cfb807b567ee40399f96d9976d93cb62%40scale-z.ch. Unsere offenen Stellen findest du unter scale-z.ch/jobs.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Lohnangaben Immobilienbewirtschafter, Schweiz und Zürich, jobs.ch: https://www.jobs.ch/de/lohn/?canton=ch&term=immobilienbewirtschafter und https://www.jobs.ch/de/lohn/?canton=zh&term=immobilienbewirtschafter",
          "Lohnangaben Sachbearbeiter Immobilienbewirtschaftung, jobs.ch: https://www.jobs.ch/de/lohn/?canton=ch&term=sachbearbeiter+immobilienbewirtschaftung",
          "Löhne im Kanton Zürich, jobs.ch: https://www.jobs.ch/de/lohn/kanton/?canton=zh Lohnangaben Immobilienbewirtschafter:in Schweiz, kununu: https://www.kununu.com/ch/gehalt/immobilienbewirtschafter-in-19422",
        ],
      },
    ],
  },
  {
    slug: "lohn-architekt-schweiz-2026",
    title: "Lohn Architekt Schweiz 2026 nach Erfahrung und Region",
    category: "Markt",
    readTime: "6 Min.",
    publishedAt: "20. November 2026",
    teaser:
      "Architekt:innen verdienen in der Schweiz im Schnitt rund CHF 82'000, in der Gesamtprojektleitung bei GU oder TU auch um CHF 150'000. Alle Löhne 2026.",
    intro:
      "Architekt:innen verdienen in der Schweiz laut den Lohnangaben auf jobs.ch im Schnitt rund CHF 82'000 pro Jahr, das sind etwa CHF 6'300 pro Monat bei 13 Monatslöhnen. Mit über zwölf Jahren Erfahrung sind es im Schnitt knapp CHF 99'000, und in der Gesamtprojektleitung bei General- und Totalunternehmen bewegen sich die Löhne bis in den Bereich von CHF 150'000. Hier findest du die Löhne nach Erfahrung, Kanton und Rolle, vom Entwurf bis zur Gesamtprojektleitung.",
    sections: [
      {
        id: "was-verdient-ein-architekt-in-der-schweiz",
        title: "Was verdient ein Architekt in der Schweiz?",
        paragraphs: [
          "Der Durchschnittslohn für Architekt:innen liegt laut jobs.ch bei rund CHF 82'000 pro Jahr, basierend auf über 3'000 Lohnangaben. Für die Jahre 2024 bis 2026 weist jobs.ch mit rund CHF 87'000 einen höheren Durchschnitt aus als in früheren Jahren.",
          "Die Spanne ist gross. Zwischen einem Berufseinstieg nach dem Studium und einer Kaderfunktion in einem renommierten Büro liegen leicht CHF 100'000. Für dich zählt deshalb vor allem, wo du mit deinem Profil in dieser Spanne stehst.",
        ],
      },
      {
        id: "wie-entwickelt-sich-der-lohn-mit-der-erfahrung",
        title: "Wie entwickelt sich der Lohn mit der Erfahrung?",
        paragraphs: [
          "Die Lohnangaben auf jobs.ch zeigen eine klare Treppe. In den ersten zwei Berufsjahren liegt der Durchschnitt bei rund CHF 70'000, nach drei bis fünf Jahren bei rund CHF 74'000 und nach sechs bis acht Jahren bei rund CHF 82'000.",
          "Mit neun bis elf Jahren Erfahrung sind es im Schnitt rund CHF 88'000, mit zwölf bis einundzwanzig Jahren knapp CHF 99'000. Wer über 21 Jahre im Beruf ist, liegt im Schnitt bei rund CHF 109'000.",
          "Die grössten Sprünge kommen also später, wenn Verantwortung für Projekte, Teams oder Bauherrschaften dazukommt.",
        ],
      },
      {
        id: "was-verdienen-architekten-in-zuerich-zug-und-bern",
        title: "Was verdienen Architekten in Zürich, Zug und Bern?",
        paragraphs: [
          "Zwischen den Kantonen sind die Unterschiede kleiner, als viele denken. Laut jobs.ch liegt der Durchschnitt im Kanton Zürich bei rund CHF 82'100, im Kanton Zug bei rund CHF 87'100, im Kanton Bern bei rund CHF 83'000 und im Aargau bei rund CHF 88'000.",
          "Wichtiger als der Kanton ist das Büro. Ein grosses Büro mit Wettbewerbserfolgen oder ein Spezialist für Bauten im Luxussegment zahlt für dieselbe Erfahrung oft anders als ein kleines Büro mit regionalen Aufträgen.",
        ],
      },
      {
        id: "entwurf-ausfuehrung-oder-projektleitung",
        title: "Entwurf, Ausführung oder Projektleitung?",
        paragraphs: [
          "Im Entwurf entscheidet die gestalterische Qualität. Wer überzeugende Entwürfe liefert und sie gegenüber Bauherrschaften vertreten kann, ist in guten Büros sehr gefragt, gerade im gehobenen Wohnungsbau. In unserem aktuellen Mandat für eine Entwurfsarchitektin oder einen Entwurfsarchitekten im Luxussegment in Zürich liegt das Lohnband bei CHF 110'000 bis 180'000, die obere Grenze mit Kaderfunktion.",
          "In der Ausführungsplanung und Projektleitung zählen Kosten, Termine und Koordination mit Fachplanern und Unternehmern. Diese Rollen sind meist näher am Bau und bieten einen klaren Weg in die Gesamtleitung.",
          "Auf der Stufe davor arbeiten Zeichner:innen. In unserem aktuellen Mandat für Zeichner:innen EFZ Fachrichtung Architektur oder Ingenieurbau in Zürich liegt das Band bei CHF 75'000 bis 95'000.",
        ],
      },
      {
        id: "was-verdient-ein-gesamtprojektleiter-architektur-bei-gu-und-tu",
        title: "Was verdient ein Gesamtprojektleiter Architektur bei GU und TU?",
        paragraphs: [
          "Am oberen Ende der Lohnskala stehen Architekt:innen, die als Gesamtprojektleiter:in bei einem Generalunternehmen oder Totalunternehmen arbeiten. Dort tragen sie gegenüber der Bauherrschaft die Verantwortung für Kosten, Termine und Qualität eines ganzen Projekts und führen Planer, Unternehmer und Bauleitung.",
          "Laut den Lohnangaben auf jobs.ch verdienen Gesamtprojektleiter:innen im Raum Zürich im Schnitt rund CHF 104'000, für die Jahre 2024 bis 2026 liegt der Durchschnitt bei rund CHF 108'000. Die obere Spanne reicht bis rund CHF 154'000, basierend auf über 2'500 Lohnangaben. Ein aktuelles Inserat für eine Projektleitung Architektur in Zürich vom Oktober 2026 nennt CHF 125'000 bis 130'000.",
          "Wer grosse Projekte bei einem GU oder TU führt und dafür ein Team verantwortet, landet also realistisch im Bereich um CHF 150'000. Entscheidend sind Projektvolumen, Führungsverantwortung und die Erfahrung mit Werkverträgen und Kostengarantien.",
        ],
      },
      {
        id: "was-den-lohn-als-architekt-bewegt",
        title: "Was den Lohn als Architekt bewegt",
        paragraphs: [
          "Am stärksten wirken Verantwortung und Referenzen. Ein Portfolio mit realisierten Projekten, die du selbst entworfen oder geleitet hast, ist in Lohnverhandlungen mehr wert als jeder Titel.",
          "Danach zählen Spezialisierungen wie BIM, Bauen im Bestand, Holzbau oder Bauten im Luxussegment und die Frage, ob du Bauherrschaften selbst führst. Wer diese Rolle übernimmt, verhandelt aus einer deutlich stärkeren Position.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-architekt-pro-monat",
        title: "Wie viel verdient ein Architekt pro Monat?",
        paragraphs: [
          "Im Schnitt rund CHF 6'300 brutto pro Monat bei 13 Monatslöhnen. Mit über zwölf Jahren Erfahrung sind es im Schnitt rund CHF 7'600.",
        ],
      },
      {
        id: "wo-verdienen-architekten-in-der-schweiz-am-meisten",
        title: "Wo verdienen Architekten in der Schweiz am meisten?",
        paragraphs: [
          "Laut den Lohnangaben auf jobs.ch liegen Zug und der Aargau mit rund CHF 87'000 bis 88'000 vorne. Entscheidender als der Kanton sind aber das Büro, die Projekte und die Verantwortung.",
        ],
      },
      {
        id: "was-verdient-ein-gesamtprojektleiter-bei-einem-gu",
        title: "Was verdient ein Gesamtprojektleiter bei einem GU?",
        paragraphs: [
          "Im Raum Zürich im Schnitt rund CHF 104'000 pro Jahr laut jobs.ch, mit einer oberen Spanne bis rund CHF 154'000. Mit grossen Projekten und Führungsverantwortung sind Löhne um CHF 150'000 realistisch.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Wir besetzen Stellen in der Architektur zwischen Zürich und der Zentralschweiz, vom Entwurf bis zur Projektleitung, und wissen, was Büros für welches Profil gerade bezahlen.",
          "Wenn du wissen willst, wo du stehst, buch dir direkt ein unverbindliches Erstgespräch über unser Kontaktformular.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Lohnangaben Architekt Schweiz und nach Kanton, jobs.ch: https://www.jobs.ch/de/lohn/?canton=ch&term=architekt und https://www.jobs.ch/de/lohn/?canton=zh&term=architekt",
          "Lohnangaben 2024 bis 2026, jobs.ch: https://www.jobs.ch/de/lohn/?canton=ch&term=architect",
          "Lohnbänder aus den Stelleninseraten von ScaleZ, Stand November 2026: https://www.scale-z.ch/jobs",
        ],
      },
    ],
  },
  {
    slug: "loehne-gebaeudetechnik-hlk-schweiz-2026",
    title: "Löhne Gebäudetechnik und HLK Schweiz 2026",
    category: "Markt",
    readTime: "7 Min.",
    publishedAt: "16. November 2026",
    teaser:
      "Heizungs- und Sanitärinstallateure EFZ verdienen nach GAV mindestens CHF 4'600, Projektleiter HLK oft über CHF 100'000. Alle Löhne 2026 im Überblick.",
    intro:
      "In der Schweizer Gebäudetechnik verdienst du 2026 als Installateur:in EFZ mindestens CHF 4'600 pro Monat, 13 Mal pro Jahr. Gebäudetechnikplaner:innen liegen im Schnitt bei rund CHF 69'000 im Jahr, Projektleiter:innen HLK in aktuellen Inseraten meist zwischen CHF 95'000 und 135'000. Hier findest du die Mindestlöhne nach GAV, die Marktlöhne nach Funktion und was deinen Lohn wirklich bewegt.",
    sections: [
      {
        id: "welche-mindestloehne-gelten-in-der-gebaeudetechnik-2026",
        title: "Welche Mindestlöhne gelten in der Gebäudetechnik 2026?",
        paragraphs: [
          "Für Heizungs-, Lüftungs-, Sanitär- und Spenglerbetriebe gilt der allgemeinverbindliche Gesamtarbeitsvertrag der Gebäudetechnikbranche, abgeschlossen zwischen suissetec und den Gewerkschaften Unia und Syna. Er legt die Mindestlöhne nach Ausbildung und Berufsjahren fest, der 13. Monatslohn ist Teil des GAV.",
          "Als Installateur:in EFZ verdienst du 2026 mindestens CHF 4'600 pro Monat ab Lehrabschluss, CHF 5'100 ab dem dritten und CHF 5'300 ab dem fünften Jahr nach der Lehre. Mit Berufsattest EBA oder einer handwerklichen Lehre in einer metallverarbeitenden Branche sind es CHF 4'100, 4'300 und 4'500. Ohne Ausbildung, ab 20 Jahren, gelten CHF 4'000, 4'100 und 4'300.",
          "Aufs Jahr gerechnet heisst das für Installateur:innen EFZ mindestens CHF 59'800 direkt nach der Lehre und CHF 68'900 ab dem fünften Berufsjahr. Weil die Teuerung per Ende August 2025 nur 0,2 Prozent betrug, blieben die Mindestlöhne für 2026 unverändert.",
        ],
      },
      {
        id: "was-verdient-ein-gebaeudetechnikplaner-in-der-schweiz",
        title: "Was verdient ein Gebäudetechnikplaner in der Schweiz?",
        paragraphs: [
          "Gebäudetechnikplaner:innen verdienen laut den Lohnangaben auf jobs.ch im Schnitt rund CHF 69'300 pro Jahr, basierend auf über 500 Einträgen. Für die Jahre 2024 bis 2026 liegt der Durchschnitt mit CHF 76'700 deutlich höher als in früheren Jahren.",
          "Im Raum Zürich zahlen Planungsbüros für erfahrene Leute mehr. Ein aktuelles Inserat für eine:n Gebäudetechnikplaner:in HLK nennt CHF 85'000 bis 90'000. In unserem eigenen Mandat in Zürich liegt das Lohnband bei CHF 78'000 bis 105'000 bei 100 Prozent.",
          "Für Planungsfunktionen legt der GAV keine eigenen Mindestlöhne fest, seine Lohnkategorien beziehen sich auf Installateur:innen. Der Lohn als Planer:in wird frei verhandelt, und genau deshalb lohnt sich der Blick auf den Markt.",
        ],
      },
      {
        id: "was-verdient-ein-projektleiter-hlk",
        title: "Was verdient ein Projektleiter HLK?",
        paragraphs: [
          "Projektleiter:innen in Heizung, Lüftung und Klima gehören zu den bestbezahlten Funktionen der Gebäudetechnik. Öffentliche Inserate aus dem Oktober 2026 nennen CHF 100'000 bis 105'000 für eine Projektleitung Heizung in Luzern, CHF 105'000 bis 120'000 für eine Projektleitung Sanitär in Zürich und CHF 110'000 bis 135'000 für eine Projektleitung Heizung und Kälte in Winterthur.",
          "In unserem aktuellen Mandat in Dübendorf liegt das Band für eine Projektleitung HLK bei CHF 95'000 bis 125'000, zusätzlich mit Erfolgsbeteiligung. Wer zusätzlich Kälte, grosse Sanierungen oder ein Team verantwortet, landet am oberen Ende.",
        ],
      },
      {
        id: "was-verdienen-servicetechniker-in-der-gebaeudetechnik",
        title: "Was verdienen Servicetechniker in der Gebäudetechnik?",
        paragraphs: [
          "Im Service liegen die Löhne in der Regel über der reinen Montage, weil Pikett, Fehlersuche und Kundenkontakt dazukommen. In unseren aktuellen Mandaten im Grossraum Zürich liegt das Lohnband für Servicetechniker:innen Heizung und Wärmepumpen bei CHF 78'000 bis 100'000, für Servicetechniker:innen Sanitär bei CHF 78'000 bis 98'000.",
          "Gerade Wärmepumpen sind gefragt, weil viele ältere Öl- und Gasheizungen ersetzt werden. Wer Kältetechnik und Steuerungen beherrscht, ist besonders gesucht.",
        ],
      },
      {
        id: "was-verdient-ein-verkaufsingenieur-in-der-gebaeudetechnik",
        title: "Was verdient ein Verkaufsingenieur in der Gebäudetechnik?",
        paragraphs: [
          "Technischer Verkauf ist der Weg für Leute, die Technik verstehen und gern mit Kundschaft arbeiten. In unserem aktuellen Mandat für Verkaufsingenieur:innen HLK und Gebäudeautomation liegt das Lohnband bei CHF 97'000 bis 117'000, ohne Bonus.",
        ],
      },
      {
        id: "was-den-lohn-in-der-gebaeudetechnik-bewegt",
        title: "Was den Lohn in der Gebäudetechnik bewegt",
        paragraphs: [
          "Am stärksten wirkt der Schritt von der Ausführung in Planung, Projektleitung oder Verkauf. Danach zählen Spezialgebiete wie Kälte, Wärmepumpen oder Gebäudeautomation und Weiterbildungen, etwa zur Projektleiterin oder zum Projektleiter Gebäudetechnik mit eidgenössischem Fachausweis oder zum Techniker HF.",
          "Auch der Arbeitgeber spielt mit. Grosse Planungsbüros, Generalunternehmen und Industriebetriebe zahlen für dieselbe Funktion oft anders als kleine Installationsbetriebe. Vergleiche deshalb immer das ganze Paket mit Lohn, Fahrzeug, Pikett und Weiterbildung.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-heizungsinstallateur-efz-pro-monat",
        title: "Wie viel verdient ein Heizungsinstallateur EFZ pro Monat?",
        paragraphs: [
          "Nach dem GAV der Gebäudetechnik 2026 mindestens CHF 4'600 brutto ab Lehrabschluss, CHF 5'100 ab dem dritten und CHF 5'300 ab dem fünften Berufsjahr, jeweils 13 Mal pro Jahr.",
        ],
      },
      {
        id: "gilt-der-gav-gebaeudetechnik-auch-fuer-planer-und-projektleiter",
        title: "Gilt der GAV Gebäudetechnik auch für Planer und Projektleiter?",
        paragraphs: [
          "Die Mindestlöhne des GAV sind nach Installateur-Kategorien festgelegt. Für Planungs- und Projektleitungsfunktionen nennt er keine eigenen Mindestlöhne, der Lohn wird frei verhandelt.",
        ],
      },
      {
        id: "steigen-die-mindestloehne-in-der-gebaeudetechnik-2026",
        title: "Steigen die Mindestlöhne in der Gebäudetechnik 2026?",
        paragraphs: [
          "Nein. Weil die Teuerung per Ende August 2025 nur 0,2 Prozent betrug, blieben die Mindestlöhne für 2026 unverändert.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Wir sprechen jede Woche mit Betrieben der Gebäudetechnik in der Deutschschweiz, vom Installationsbetrieb bis zum Planungsbüro, und wissen, was für welches Profil gerade bezahlt wird.",
          "Wenn du wissen willst, wo du stehst, dann buche dir einen Termin mit uns.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Mindestlöhne 2026, suissetec: https://suissetec.ch/files/PDFs/Recht/GAV_Salaer/Deutsch/Mindestl%C3%B6hne%202026-d.pdf Information zur Lohnanpassung 2026, suissetec: https://suissetec.ch/de/news-detail/information-zur-lohnanpassung-2026.html",
          "Lohnangaben Gebäudetechnikplaner, jobs.ch: https://www.jobs.ch/de/lohn/?canton=ch&term=geb%C3%A4udetechnikplaner",
          "Lohnbänder aus aktuellen öffentlichen Inseraten (Oktober und November 2026) sowie aus den Stelleninseraten von ScaleZ: https://www.scale-z.ch/jobs",
        ],
      },
    ],
  },
  {
    slug: "loehne-elektrobranche-schweiz-2026",
    title: "Lohn Elektroinstallateur und Elektroplaner Schweiz 2026",
    category: "Markt",
    readTime: "8 Minuten",
    publishedAt: "28. Oktober 2026",
    teaser:
      "Als Elektroinstallateur EFZ verdienst du meist CHF 64'000 bis 88'000 im Jahr. Dazu alle Löhne 2026 für Elektroplaner, Projektleiter und Sicherheitsberater.",
    intro:
      "Ein Elektroinstallateur EFZ verdient in der Schweiz 2026 meist zwischen CHF 64'000 und 88'000 pro Jahr, im Mittel rund CHF 75'000 oder knapp CHF 5'800 pro Monat bei 13 Monatslöhnen. Elektroplaner:innen liegen bei rund CHF 70'000 bis 100'000, Elektro-Projektleiter:innen bei CHF 85'000 bis 115'000. Hier findest du die Lohnbänder nach Funktion, die Löhne aus unseren aktuellen Mandaten und was deinen Lohn tatsächlich bewegt.",
    sections: [
      {
        id: "was-verdient-ein-elektroinstallateur-efz-in-der-schweiz",
        title: "Was verdient ein Elektroinstallateur EFZ in der Schweiz?",
        paragraphs: [
          "Der marktübliche Lohn für Elektroinstallateur:innen EFZ liegt 2026 bei rund CHF 64'000 bis 88'000 pro Jahr, der Median bei rund CHF 75'000. Pro Monat sind das bei 13 Monatslöhnen etwa CHF 4'900 bis 6'800, im Mittel knapp CHF 5'800. Das obere Ende erreichst du mit Spezialisierung, Erfahrung in der Industrie oder Verantwortung auf der Baustelle. Montage-Elektriker:innen EFZ verdienen etwas weniger, typischerweise CHF 56'000 bis 76'000 pro Jahr mit einem Median um CHF 64'000. Die Lehre dauert drei statt vier Jahre, entsprechend tiefer liegt auch der GAV-Mindestlohn. Die Untergrenze setzt der GAV. Elektroinstallateur:innen EFZ verdienen 2026 mindestens CHF 4'500 pro Monat nach der Lehre und CHF 5'000 nach einem vollen Branchenjahr. Alle Mindestlöhne bis 2029 findest du in unserem Beitrag zum GAV Elektro 2026. Die Mindestlöhne für 2026 sind klar strukturiert und werden bei 13 Monatslöhnen pro Jahr ausbezahlt. Für Elektroinstallateure EFZ gilt direkt nach Lehrabschluss ein Mindestlohn von CHF 4'500 pro Monat, nach einem Jahr Branchenerfahrung steigt dieser auf CHF 5'000. Montage-Elektriker EFZ liegen bei CHF 4'300 nach Abschluss und CHF 4'700 nach einem Jahr. Telematiker EFZ starten bei CHF 4'770 und erreichen nach einem Branchenjahr CHF 5'300. Teamleiter mit abgelegter Prüfung haben einen Mindestlohn von CHF 5'600 pro Monat.",
          "Für die kommenden Jahre sieht der GAV eine stufenweise Erhöhung der Mindestlöhne um insgesamt CHF 200 vor, verteilt auf 2027 und 2029. Was der GAV nicht regelt, sind Positionen oberhalb der Teamleiterstufe. Elektroplaner, Elektro-Projektleiter, Sicherheitsberater und spezialisierte Rollen wie Elektro-Grossprojektleiter haben keine verbindlichen Mindestlöhne und bewegen sich frei am Markt. Genau hier entsteht die grösste Spannbreite.",
        ],
      },
      {
        id: "elektroinstallateur-efz-und-montage-elektriker-die-basis-der-branche",
        title: "Elektroinstallateur EFZ und Montage-Elektriker die Basis der Branche",
        paragraphs: [
          "Der Elektroinstallateur EFZ ist das Rückgrat der Schweizer Elektrobranche. Nach drei Jahren Lehre und bestandener EFZ-Prüfung liegt der Einstiegslohn gemäss GAV bei CHF 4'500 brutto pro Monat, was auf das Jahr gerechnet CHF 58'500 ergibt. Das ist jedoch nur der absolute Minimalwert. Der Marktlohn für Elektroinstallateure EFZ beginnt in der Deutschschweiz 2026 realistisch bei CHF 64'000 und steigt mit ersten Jahren Berufserfahrung schnell auf CHF 70'000 bis CHF 75'000.",
          "Der schweizerische Durchschnittslohn für Elektroinstallateure EFZ liegt 2026 bei rund CHF 75'000 pro Jahr. Mit 20 oder mehr Jahren Berufserfahrung und entsprechender Spezialisierung in Bereichen wie KNX-Gebäudeautomation, Photovoltaik, Sicherheitsanlagen oder Industrie 4.0 erreichen Elektroinstallateure CHF 80'000 bis CHF 90'000. In Kantonen mit höheren Lebenshaltungskosten wie Zürich, Zug oder Genf liegen diese Werte nochmals rund 5 bis 10 Prozent höher.",
          "Montage-Elektriker EFZ verdienen strukturell etwas weniger. Der Marktlohn bewegt sich zwischen CHF 56'000 und CHF 76'000, mit einem Durchschnitt von CHF 64'000. Mit über 20 Jahren Berufserfahrung erreichen auch Montage-Elektriker Jahreslöhne um CHF 78'000. Für beide Positionen gilt eine klare Marktdynamik: Wer bei Lohnverhandlungen den Marktwert kennt und entsprechend verhandelt, kann in der aktuellen Marktlage CHF 500 bis CHF 1'500 pro Monat mehr erreichen, als beim Erstangebot genannt wird.",
        ],
      },
      {
        id: "was-verdienen-servicetechniker-und-teamleiter-im-elektro",
        title: "Was verdienen Servicetechniker und Teamleiter im Elektro?",
        paragraphs: [
          "Im Service liegen die Löhne meist über der klassischen Installation, weil Pikett, Kundenkontakt und selbstständiges Arbeiten dazukommen. In unseren aktuellen Mandaten liegen die Lohnbänder für Service-Elektroinstallateur:innen im Raum Luzern bei CHF 75'000 bis 90'000 und für Servicemonteur:innen Elektro im Grossraum Zürich bei CHF 78'000 bis 92'000, dort inklusive Firmenfahrzeug. Wer zusätzlich Spezialanlagen betreut oder führt, liegt höher. Servicetechniker:innen für Notstromanlagen liegen in unseren Mandaten bei CHF 80'000 bis 105'000, bauleitende Monteur:innen bei CHF 82'000 bis 105'000. Für Elektroinstallateur:innen EFZ als Teamleiter:in Service und Unterhalt in Zürich liegt das Band bei CHF 84'500 bis 95'000. Einsteiger ohne Berufserfahrung starten typischerweise bei CHF 70'000 bis CHF 75'000. Mit drei bis fünf Jahren Berufserfahrung und sicherer Anwendung eines CAD-Systems wie Elcad, Plancal Nova oder Revit MEP erreichen Elektroplaner CHF 85'000 bis CHF 95'000. Spezialisierungen in BIM, in Photovoltaik-Grossanlagen oder in Gebäudeautomation treiben das obere Ende der Lohnbandbreite auf CHF 100'000 und mehr. Senior Elektroplaner mit Weiterbildung Richtung Techniker HF oder mit Teilverantwortung für Projektleitung erreichen CHF 105'000.",
          "Die Position wird am Markt stark nachgefragt. Die Energiewende hat den Bedarf an qualifizierten Elektroplanern massiv erhöht. Jede Wärmepumpe braucht neue elektrische Zuleitungen, jede Photovoltaikanlage braucht Netzanschlussplanung, jede Wallbox für Elektrofahrzeuge braucht korrekte Lastberechnung. All das läuft über Elektroplaner. Elektroplaner mit mehrjähriger Erfahrung haben in der Deutschschweiz 2026 in der Regel mehrere parallele Angebote.",
        ],
      },
      {
        id: "was-verdient-ein-elektroplaner-in-der-schweiz",
        title: "Was verdient ein Elektroplaner in der Schweiz?",
        paragraphs: [
          "Elektroplaner:innen EFZ verdienen in der Schweiz rund CHF 70'000 bis 100'000 pro Jahr, im Mittel etwa CHF 83'000. Für Planer:innen gibt es keinen GAV-Mindestlohn, weil planende und projektierende Tätigkeiten vom GAV ausgenommen sind. Der Lohn ist reiner Marktlohn. Die Spannbreite ist grösser als in der Installation. Entscheidend sind Berufsjahre, die Sicherheit im CAD-System und Spezialgebiete wie BIM, grosse Photovoltaikanlagen oder Gebäudeautomation. In unserem aktuellen Mandat für Elektroplaner:innen EFZ oder mit Weiterbildung in Zürich liegt das Lohnband bei CHF 85'000 bis 115'000 bei 100 Prozent. Der Elektro-Sicherheitsberater verdient in der Schweiz 2026 zwischen CHF 76'000 und CHF 104'000 pro Jahr, mit einem Durchschnitt von CHF 88'000. Wichtig: Der klassische Titel Sicherheitsberater wurde Ende 2021 formal abgelöst durch den Titel Elektroprojektleiter Installation und Sicherheit. In der Praxis werden beide Begriffe weiterhin verwendet, und viele Stellenausschreibungen 2026 nutzen den etablierten Titel Sicherheitsberater, weil er für Suchende in der Branche greifbarer ist.",
          "Der Elektrokontrolleur ist ebenfalls eine spezialisierte Rolle mit eigener Prüfungskompetenz. Der Durchschnittslohn liegt 2026 bei rund CHF 5'182 brutto pro Monat, was bei 13 Monatslöhnen etwa CHF 67'000 pro Jahr ergibt. Die Spannbreite der mittleren 50 Prozent liegt zwischen CHF 58'000 und CHF 75'000 Jahresbrutto. Erfahrene Elektrokontrolleure, die in grösseren Betrieben eigenständig komplexe Industrie- und Spezialanlagen prüfen, erreichen auch Jahreslöhne von CHF 85'000 bis CHF 95'000. Unsere Vermittlungen zeigen regelmässig, dass Senior-Sicherheitsberater mit Erfahrung in Industrie, Spitälern oder Explosionsschutzzonen über CHF 110'000 verdienen.",
        ],
      },
      {
        id: "was-verdient-ein-elektro-projektleiter",
        title: "Was verdient ein Elektro-Projektleiter?",
        paragraphs: [
          "Elektro-Projektleiter:innen liegen in der Deutschschweiz meist bei CHF 85'000 bis 115'000 pro Jahr, im Mittel bei rund CHF 98'000. Diese Werte sind Orientierungswerte aus Lohnportalen und Inseraten, weil die amtliche Statistik die Funktion nicht separat ausweist. Mit Grossprojekten, Industrie oder Pharma geht es deutlich darüber hinaus. In unseren aktuellen Mandaten in der Region Basel liegen die Lohnbänder für Elektro-Projektleiter:innen Ladenbau und Mieterausbau bei CHF 100'000 bis 130'000, für Projektleiter:innen Elektroengineering und Elektroplanung bei CHF 105'000 bis 135'000. Elektro-Grossprojektleiter:innen für Pharma und Life Sciences liegen bei CHF 120'000 bis 155'000. Der Hebel dieser Rolle liegt in der Verantwortung. Projektleiter:innen kalkulieren, führen ein Team und halten den Kontakt zur Bauherrschaft. Das wirkt direkt auf die Marge des Betriebs und spiegelt sich im Lohn. Elektro-Projektleiter mit abgeschlossener Weiterbildung Elektro-Projektleiter Installation und Sicherheit und drei bis fünf Jahren Erfahrung bewegen sich typischerweise bei CHF 95'000 bis CHF 110'000. Mit zusätzlicher Verantwortung für Grossprojekte in Industrie, Pharma oder öffentlichen Bauten erreichen Elektro-Projektleiter CHF 120'000 bis CHF 140'000. Spezialisierte Rollen wie Elektro-Grossprojektleiter in der Pharma- und Life-Sciences-Industrie oder in Reinraumanlagen sind nochmals höher dotiert und erreichen regelmässig CHF 130'000 bis CHF 155'000.",
          "Was den Elektro-Projektleiter zur Rolle mit dem grössten Lohnhebel macht, sind drei Faktoren. Erstens die Verantwortung für die Kalkulation, die direkten Einfluss auf die Marge des Betriebs hat. Zweitens die Führungsverantwortung für ein Projektteam, das von der Qualität der Leitung lebt. Drittens die direkte Kundenbeziehung, aus der Folgeaufträge entstehen. Diese drei Faktoren machen Elektro-Projektleiter für Betriebe strategisch wertvoll, was sich in der Lohnbandbreite spiegelt. Wechselwillige Elektro-Projektleiter mit guter Reputation haben in der Deutschschweiz 2026 in der Regel drei bis fünf parallele Angebote innerhalb weniger Wochen.",
        ],
      },
      {
        id: "was-verdient-ein-elektro-sicherheitsberater",
        title: "Was verdient ein Elektro-Sicherheitsberater?",
        paragraphs: [
          "Elektro-Sicherheitsberater:innen verdienen in der Schweiz rund CHF 76'000 bis 104'000 pro Jahr, im Mittel etwa CHF 88'000. Mit Erfahrung in Industrie, Spezialanlagen oder Ex-Zonen geht es höher. In unserem aktuellen Mandat in der Region Basel liegt das Band bei CHF 95'000 bis 120'000 bei 100 Prozent. Der Titel Sicherheitsberater wurde Ende 2021 abgelöst. Die Berufsprüfung heisst heute Elektroprojektleiter:in Installation und Sicherheit mit eidgenössischem Fachausweis. In Inseraten und im Alltag wird der alte Titel weiterhin verwendet. Knapp ist die Rolle, weil sie gesetzlich verankert ist. Die Niederspannungs-Installationsverordnung NIV setzt diese Berufsprüfung für eine Kontrollbewilligung voraus, und ohne Kontrollbewilligung dürfen die vorgeschriebenen Sicherheitskontrollen nicht abgenommen werden. Zweitens die Betriebsgrösse. Grosse Betriebe mit über 200 Mitarbeitenden zahlen in der Regel strukturierter und oft am oberen Ende der Marktbandbreite, haben aber auch stärkere Lohnbänder und weniger Verhandlungsspielraum. Drittens die Spezialisierung. Allgemeine Elektroinstallation bringt den Grundlohn. Spezialisierungen wie KNX, Photovoltaik, E-Mobility, Gebäudeautomation, Explosionsschutz oder Reinraum-Elektroinstallation bringen pro Spezialisierung typischerweise CHF 300 bis CHF 800 pro Monat zusätzlich.",
          "Viertens die Weiterbildung. Ein Elektroinstallateur EFZ ohne Weiterbildung erreicht nach 20 Jahren Berufserfahrung einen Marktlohn um CHF 80'000. Mit abgeschlossener Weiterbildung Teamleiter springt die Lohnbandbreite auf CHF 90'000 bis CHF 105'000. Mit Weiterbildung Elektro-Projektleiter Installation und Sicherheit öffnet sich der Zugang zur Projektleiter-Gehaltsklasse mit CHF 95'000 bis CHF 115'000. Fünftens die Verhandlung beim Einstieg oder Wechsel. CHF 500 mehr beim Einstieg wirken auf jede weitere Lohnerhöhung, auf jeden Jobwechsel und schliesslich auf die Pensionskasse. Über 30 Jahre kann sich daraus ein Gesamtunterschied von CHF 100'000 bis CHF 250'000 ergeben.",
        ],
      },
      {
        id: "was-den-lohn-in-der-elektrobranche-bewegt",
        title: "Was den Lohn in der Elektrobranche bewegt",
        paragraphs: [
          "Am stärksten wirkt die Funktion. Der Schritt von der Installation in Planung, Projektleitung oder Kontrolle bringt mehr als jede jährliche Lohnrunde. Danach folgen Spezialgebiete wie Photovoltaik, Gebäudeautomation, Ladeinfrastruktur oder Notstrom, die aktuell deutlich besser bezahlt werden als reine Installation. Auch die Branche des Arbeitgebers zählt. Industrie, Pharma und grosse Gesamtprojekte zahlen in der Regel mehr als das klassische Installationsgewerbe. Bei zwei Angeboten mit gleichem Grundlohn lohnt sich zudem der Blick auf Pikett, Überstundenregelung und Fahrzeug, die am Jahresende mehrere tausend Franken ausmachen können. Der grösste Lohnsprung passiert meistens beim Stellenwechsel und nur selten bei der jährlichen Anpassung. Wer beim Einstieg sauber verhandelt, profitiert davon bei jeder weiteren Erhöhung. Der zweite Treiber ist die Konvergenz von Elektro und IT. Gebäudeautomation, Smart Home, IoT-Integration und Industrie 4.0 machen aus dem klassischen Elektroberuf zunehmend eine hybride Rolle, die sowohl Elektrotechnik als auch IT-Verständnis erfordert. Fachkräfte mit beiden Kompetenzen sind extrem knapp und entsprechend hoch dotiert.",
          "Der dritte Treiber ist die demografische Entwicklung. Zwischen 2025 und 2030 verlässt die Schweiz jährlich eine Erwerbstätigenkohorte von rund 90'000 Personen, während nur etwa 75'000 nachrücken. In der Elektrobranche verschärft sich dieser Effekt zusätzlich, weil die Anzahl neu abgeschlossener Lehrverträge seit Jahren unter dem effektiven Bedarf liegt. Für Fachkräfte in der Elektrobranche bedeutet das eine Verhandlungsposition, die es in der Schweiz noch nie so eindeutig gab.",
        ],
      },
      {
        id: "wie-viel-bringt-eine-weiterbildung-im-elektro",
        title: "Wie viel bringt eine Weiterbildung im Elektro?",
        paragraphs: [
          "Die Weiterbildung zum Elektro-Teamleiter hebt bereits den GAV-Mindestlohn auf CHF 5'600 pro Monat, also CHF 72'800 pro Jahr. Am Markt liegen Teamleiter:innen meist deutlich darüber. Der grössere Schritt ist die Berufsprüfung Elektroprojektleiter:in Installation und Sicherheit. Sie öffnet den Zugang zu Projektleitung und Kontrolle und damit zu den Lohnbändern ab rund CHF 85'000. Mit eidgenössischem Diplom als Elektroinstallateur:in oder einer Weiterbildung zum Techniker HF geht es weiter nach oben. Zweitens, denke in Karrierestufen, nicht in Jobwechseln. Die stärksten Lohnsprünge entstehen durch die richtigen Wechsel auf die nächste Karrierestufe. Der Sprung von Elektroinstallateur zu Teamleiter, von Teamleiter zu Projektleiter, von Elektroplaner zu BIM-Koordinator. Jede dieser Stufen bringt strukturell mehr Lohn und mehr Verantwortung. Weiterbildung ist dafür der Schlüssel.",
          "Drittens, sei bei Wechseln transparent zu deinen Prioritäten. Nicht jeder Wechsel ist eine reine Lohnfrage. Anfahrt, Team, Projektstruktur, Weiterbildungsbudget, Führungskultur, Spezialisierung. All das zählt und lässt sich in einem sauberen Erstgespräch klären, bevor du überhaupt in einen Bewerbungsprozess einsteigst. Wir vermitteln bei ScaleZ aktuell mehrere Positionen in der Schweizer Elektrobranche. Wenn du wissen willst, wo du mit deinem Profil im Markt stehst, melde dich bei uns unter scale-z.ch.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-elektroinstallateur-pro-monat",
        title: "Wie viel verdient ein Elektroinstallateur pro Monat?",
        paragraphs: [
          "Marktüblich rund CHF 4'900 bis 6'800 brutto pro Monat bei 13 Monatslöhnen, im Mittel knapp CHF 5'800. Der GAV-Mindestlohn liegt 2026 bei CHF 4'500 direkt nach der Lehre und bei CHF 5'000 nach einem vollen Branchenjahr. Wie hoch ist der Lohn als Elektroplaner pro Monat? Rund CHF 5'400 bis 7'700 pro Monat bei 13 Monatslöhnen, also CHF 70'000 bis 100'000 pro Jahr. Im Mittel sind es etwa CHF 6'400 pro Monat. Einen GAV-Mindestlohn gibt es für Elektroplaner:innen nicht, der Lohn wird frei verhandelt.",
        ],
      },
      {
        id: "was-verdient-ein-projektleiter-elektro",
        title: "Was verdient ein Projektleiter Elektro?",
        paragraphs: [
          "Meist CHF 85'000 bis 115'000 pro Jahr. Bei Grossprojekten in Industrie und Pharma liegen die Lohnbänder in unseren aktuellen Mandaten bei bis zu CHF 155'000.",
        ],
      },
      {
        id: "gibt-es-den-elektro-sicherheitsberater-noch",
        title: "Gibt es den Elektro-Sicherheitsberater noch?",
        paragraphs: [
          "Der Titel wurde Ende 2021 durch die Berufsprüfung Elektroprojektleiter:in Installation und Sicherheit mit eidgenössischem Fachausweis abgelöst. Im Alltag und in Inseraten ist der Begriff Sicherheitsberater weiterhin üblich.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Lohnbänder zeigen dir die Spannbreite. Wo du darin stehst, hängt von deinem Profil ab, und das sieht man in keiner Statistik. Wir besetzen laufend Stellen in der Elektrobranche, von Service bis Grossprojektleitung, und wissen, was für welches Profil gerade bezahlt wird.",
          "Wenn du wissen willst, wo du stehst, buch dir 30 Minuten mit uns unter bit.ly/scalez-booking. Unverbindlich und diskret.",
          "Alle offenen Elektro-Stellen findest du unter scale-z.ch/jobs.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "GAV der Schweizerischen Elektrobranche, Mindestlöhne ab 1. Januar 2026, GAV-Service der Unia: https://service-cct.ch/gav/300001/version/12/vertrag/12343",
          "Marktübliche Lohnbänder: Auswertungen aus Lohnportalen und der Lohnstrukturerhebung des Bundesamts für Statistik: https://www.bfs.admin.ch/bfs/de/home/statistiken/arbeit-erwerb/loehne-erwerbseinkommen-arbeitskosten/lohnstruktur.html Lohnrechner des Schweizerischen Gewerkschaftsbunds: https://lohnrechner.ch",
          "Lohnbänder aus Mandaten: aktuelle Stelleninserate von ScaleZ, Stand Oktober 2026: https://www.scale-z.ch/jobs",
        ],
      },
    ],
  },
  {
    slug: "fachkraeftemangel-schweiz-2026-berufe",
    title: "Fachkräftemangel Schweiz 2026 welche Berufe wirklich gesucht sind",
    category: "Markt",
    readTime: "7 Min.",
    publishedAt: "28. Oktober 2026",
    teaser:
      "Gesundheit, Bauführung, Technik und Elektro bleiben 2026 Mangelberufe. Im Büro und in der IT gibt es mehr Bewerbende als Stellen. Was das für dich heisst.",
    intro:
      "Der Fachkräftemangel in der Schweiz hat sich 2025 zum zweiten Mal in Folge abgeschwächt, der Index liegt rund 22 Prozent unter dem Vorjahr. Einen klaren Mangel gibt es nur noch in 4 von 32 Berufsgruppen, nämlich in Gesundheitsberufen, bei Bauführung und Polier, bei ingenieurtechnischen Fachkräften und bei Elektriker:innen. Hier erfährst du, welche Berufe 2026 gesucht sind, wo es mehr Bewerbende als Stellen gibt und was das für dich als Fachkraft oder Betrieb bedeutet.",
    sections: [
      {
        id: "gibt-es-in-der-schweiz-2026-noch-einen-fachkraeftemangel",
        title: "Gibt es in der Schweiz 2026 noch einen Fachkräftemangel?",
        paragraphs: [
          "Ja, aber deutlich weniger breit als noch vor zwei Jahren. Der Fachkräftemangel Index der Adecco Gruppe und des Stellenmarkt-Monitors der Universität Zürich lag 2025 rund 22 Prozent unter dem Vorjahr und nähert sich wieder dem Niveau vor der Pandemie. Die Zahl der offenen Stellen sank um 8 Prozent, die Zahl der Stellensuchenden stieg um 17 Prozent. Das zeigt sich auch bei der Arbeitslosigkeit. Die Quote stieg von 2,3 Prozent im Jahr 2024 auf 2,8 Prozent im Jahr 2025. Im September 2026 lag sie laut SECO bei 3,0 Prozent, mit 140'480 registrierten Arbeitslosen. Gleichzeitig waren bei den RAV 44'199 offene Stellen gemeldet, 18 Prozent mehr als ein Jahr zuvor. Der Mangel konzentriert sich heute auf wenige Berufsgruppen. Wer in einem dieser Berufe arbeitet, spürt davon wenig Entspannung. Wer im Büro oder in der IT arbeitet, erlebt einen deutlich härteren Markt als noch 2023.",
        ],
      },
      {
        id: "welche-berufe-sind-in-der-schweiz-am-meisten-gesucht",
        title: "Welche Berufe sind in der Schweiz am meisten gesucht?",
        paragraphs: [
          "Auf Rang 1 stehen seit 2022 die Spezialist:innen in Gesundheitsberufen, etwa Fachärzt:innen, Pflegefachkräfte oder Apotheker:innen. Rang 2 belegen Bauführer:innen, Polier:innen und Produktionsleiter:innen, also zum Beispiel Bauleiter:innen, Maschinenbauleiter:innen oder Elektrotechniker:innen. Auf Rang 3 folgen ingenieurtechnische Fachkräfte wie Maschinenbautechniker:innen und Techniker:innen für Systemtechnik und Automation. Rang 4 belegen Elektriker:innen und Elektroniker:innen. In der Deutschschweiz sind sechs Berufsgruppen vom Mangel betroffen, vor allem in Gesundheit, Bau und Technik. In der lateinischen Schweiz zeigt nur das Gesundheitswesen einen klaren Mangel. Stabil geblieben ist die Lage bei den Bau- und Ausbaufachkräften, zu denen auch Sanitär- und Heizungsinstallateur:innen, Zimmerleute und Dachdecker:innen gehören, sowie bei Maschinenführer:innen und Fahrer:innen von Baumaschinen. Alle diese Gruppen hängen eng am Baugewerbe, das weiterhin eine robuste Auftragslage hat.",
        ],
      },
      {
        id: "wo-gibt-es-mehr-bewerbende-als-stellen",
        title: "Wo gibt es mehr Bewerbende als Stellen?",
        paragraphs: [
          "Die stärksten Rückgänge zeigen Büro-, Verwaltungs- und kaufmännische Berufe sowie ICT- und Informatikberufe. Die kaufmännischen und Verwaltungsfachkräfte sind im Ranking von Rang 21 auf Rang 28 gefallen. Die Studie führt das auch auf künstliche Intelligenz zurück. Berufe, die stark KI-exponiert sind, verzeichnen weniger Stelleninserate und mehr Arbeitslose. Ein Überangebot besteht ausserdem bei allgemeinen Büro- und Sekretariatskräften, bei Bürokräften mit Kundenkontakt und bei Hilfsarbeitskräften.",
        ],
      },
      {
        id: "warum-handwerks-und-technische-berufe-als-krisensicher-gelten",
        title: "Warum Handwerks- und technische Berufe als krisensicher gelten",
        paragraphs: [
          "Im dritten Quartal 2026 hat sich der Stellenmarkt stabilisiert, die Zahl der offenen Stellen stieg um 0,8 Prozent gegenüber Vorquartal und Vorjahr. Getragen wird diese Entwicklung von den Handwerks- und technischen Berufen. Über zehn Jahre betrachtet ist der Unterschied deutlich. Zwischen 2015/16 und 2025/26 stieg die Zahl der offenen Stellen in Handwerks- und technischen Berufen um 131 Prozent, der Gesamtmarkt nur um 30 Prozent. Am stärksten legten die Bau- und Ausbaufachkräfte mit 173 Prozent und die Elektriker:innen und Elektroniker:innen mit 134 Prozent zu. Dazu kommt, dass diese Berufe deutlich seltener von KI-Automatisierung betroffen sind als akademische Berufe. Eine Wärmepumpe installiert oder eine Baustelle führt keine Software.",
        ],
      },
      {
        id: "fachkraeftemangel-im-bau-und-in-der-infrastruktur",
        title: "Fachkräftemangel im Bau und in der Infrastruktur",
        paragraphs: [
          "Bauführung und Polier stehen unverändert auf Rang 2 aller Berufsgruppen. Gesucht sind vor allem Fachkräfte, die eine Baustelle selbstständig führen, vom Polier im Hochbau bis zur Bauleitung im Tiefbau. Das zeigt sich auch an den Löhnen in unseren aktuellen Mandaten. Für eine:n Polier:in Hochbau im Grossraum Zürich liegt das ausgeschriebene Lohnband bei CHF 95'000 bis 125'000, für Bauleiter:innen Infrastruktur bei CHF 90'000 bis 115'000. Projektleiter:innen Infrastruktur für Strassen und Kunstbauten liegen bei CHF 95'000 bis 130'000. Was auf welcher Karrierestufe im Tiefbau verdient wird, haben wir im Beitrag „Tiefbau Zürich 2026“ ausführlich aufgeschlüsselt.",
        ],
      },
      {
        id: "fachkraeftemangel-in-elektro-und-gebaeudetechnik",
        title: "Fachkräftemangel in Elektro und Gebäudetechnik",
        paragraphs: [
          "Elektriker:innen und Elektroniker:innen stehen auf Rang 4. Die Nachfrage kommt vor allem aus dem Bau, dazu aus dem Ersatz fossiler Heizungen durch Wärmepumpen, aus Photovoltaik, Ladeinfrastruktur und Gebäudeautomation. Jede dieser Anlagen braucht Planung, Installation und Service. In der Gebäudetechnik gehören Sanitär- und Heizungsinstallateur:innen zu den Gruppen mit stabil hoher Nachfrage. In unseren Mandaten liegen die Lohnbänder für Servicetechniker:innen Heizung und Wärmepumpen bei CHF 78'000 bis 100'000, für Gebäudetechnikplaner:innen HLKS bei CHF 78'000 bis 105'000 und für Projektleiter:innen HLK bei CHF 95'000 bis 125'000. Welche Mindestlöhne in der Elektrobranche gelten, steht in unserem Beitrag zum GAV Elektro 2026. Was am Markt tatsächlich bezahlt wird, findest du im Beitrag „Löhne in der Schweizer Elektrobranche 2026“.",
        ],
      },
      {
        id: "fachkraeftemangel-in-industrie-und-engineering",
        title: "Fachkräftemangel in Industrie und Engineering",
        paragraphs: [
          "Ingenieurtechnische Fachkräfte sind 2025 auf Rang 3 vorgerückt, obwohl die MEM-Industrie unter schwacher Exportnachfrage leidet. Gemeint sind vor allem Techniker:innen und Fachkräfte mit Berufsbildung und Weiterbildung, etwa in Maschinenbau, Systemtechnik und Automation. Bei den akademischen Ingenieurberufen sieht es anders aus. Im zweiten Quartal 2026 verzeichneten die naturwissenschaftlichen Berufe, darunter Ingenieurwissenschaftler:innen, den stärksten Rückgang an offenen Stellen. Wer praktisch umsetzt, ist derzeit gefragter als wer forscht oder entwickelt.",
        ],
      },
      {
        id: "fachkraeftemangel-im-gesundheitswesen",
        title: "Fachkräftemangel im Gesundheitswesen",
        paragraphs: [
          "Gesundheitsberufe führen das Ranking seit 2022 unangefochten an. Haupttreiber ist die alternde Bevölkerung mit einem wachsenden Bedarf an Pflege und medizinischer Versorgung. Auch die Gesundheitsassistenz, also etwa Fachpersonen Gesundheit oder Rettungsdienstpersonal, bewegt sich weiter in Richtung Mangel. Der Kostendruck im Gesundheitswesen bremst allerdings die Zahl der ausgeschriebenen Stellen. Was ebenfalls funktioniert, ist Prozess-Schnelligkeit. In einem Markt, in dem gute Kandidat:innen drei bis fünf parallele Angebote haben, verliert der Betrieb, der drei Wochen für die interne Freigabe braucht und dann noch mal zwei Wochen für den zweiten Gesprächstermin. Wir haben diese Erkenntnis in unserem separaten Blog zum Bewerbungsprozess ausführlicher dokumentiert.",
          "Was dritter Erfolgsfaktor ist, ist Transparenz. Lohnbandbreiten im Inserat, klare Angaben zu Pensum, Ort, Homeoffice-Regelung und Start. Alles andere kostet Zeit und Nerven auf beiden Seiten. Der Erwartungshaltung \"Gehalt nach Vereinbarung\" gehört 2026 endgültig der Vergangenheit an. Wer Fachkräfte gewinnen will, muss zeigen, dass er ihre Zeit respektiert.",
        ],
      },
      {
        id: "was-du-als-fachkraft-in-einem-mangelberuf-tun-kannst",
        title: "Was du als Fachkraft in einem Mangelberuf tun kannst",
        paragraphs: [
          "Wenn du in Bau, Elektro, Gebäudetechnik oder Technik arbeitest, ist deine Verhandlungsposition stärker, als viele denken. Der wichtigste Schritt ist, deinen Marktwert zu kennen. Dein aktueller Lohn und das, was der Markt für dein Profil zahlt, liegen oft weiter auseinander, als dir bewusst ist. Die grössten Lohnsprünge entstehen beim Wechsel auf die nächste Karrierestufe, etwa vom Bauleiter zum Projektleiter oder vom Servicetechniker zum Serviceleiter. Kläre vor jedem Wechsel, was dir neben dem Lohn wichtig ist, von der Anfahrt bis zur Führungskultur. Für Fachkräfte in diesen Berufen bedeutet das eine Verhandlungsposition, die es in der Schweiz noch nie so eindeutig gab. Für Betriebe bedeutet es einen Zwang zur Professionalisierung der Personalgewinnung.",
          "Wir bei ScaleZ arbeiten genau in diesem Spannungsfeld. Wir kennen die Verticals Bau, Elektro und Pflege in der Deutschschweiz aus laufenden Gesprächen mit beiden Seiten. Wenn du wissen willst, wo du mit deinem Profil im Markt stehst, oder als Betrieb einen strukturierten Zugang zu passiven Fachkräften suchst, melde dich bei uns unter scale-z.ch. Ein 30-minütiges Erstgespräch ist kostenlos, unverbindlich und meistens der beste Startpunkt.",
        ],
      },
      {
        id: "was-betriebe-jetzt-tun-koennen",
        title: "Was Betriebe jetzt tun können",
        paragraphs: [
          "In den Mangelberufen reichen klassische Inserate oft nicht mehr. Die besten Fachkräfte sind nicht auf Jobsuche und müssen direkt angesprochen werden. Ebenso entscheidend sind Tempo und Transparenz. Wer drei Wochen für eine interne Freigabe braucht oder im Inserat keinen Lohn nennt, verliert Kandidat:innen an schnellere Betriebe. Mehr dazu in unserem Beitrag zum Druck im Bewerbungsprozess.",
        ],
      },
      {
        id: "welche-berufe-sind-2026-in-der-schweiz-mangelberufe",
        title: "Welche Berufe sind 2026 in der Schweiz Mangelberufe?",
        paragraphs: [
          "Laut Fachkräftemangel Index Schweiz von Adecco und Universität Zürich sind es vier Berufsgruppen: Spezialist:innen in Gesundheitsberufen, Bauführer:innen und Polier:innen, ingenieurtechnische Fachkräfte wie Maschinenbau- und Automationstechniker:innen sowie Elektriker:innen und Elektroniker:innen.",
        ],
      },
      {
        id: "ist-maschinenbau-in-der-schweiz-gefragt",
        title: "Ist Maschinenbau in der Schweiz gefragt?",
        paragraphs: [
          "Ja, vor allem auf Stufe Techniker:in und Fachkraft. Ingenieurtechnische Fachkräfte, etwa Maschinenbautechniker:innen, stehen 2025 auf Rang 3 der Mangelberufe, obwohl die MEM-Industrie unter schwacher Exportnachfrage leidet.",
        ],
      },
      {
        id: "ist-ein-dipl-techniker-hf-in-der-schweiz-gefragt",
        title: "Ist ein dipl. Techniker HF in der Schweiz gefragt?",
        paragraphs: [
          "In technischen Richtungen ja. Techniker:innen für Maschinenbau, Systemtechnik und Automation gehören zu den ingenieurtechnischen Fachkräften auf Rang 3, Elektrotechniker:innen zur Gruppe Bauführung und Produktionsleitung auf Rang 2.",
        ],
      },
      {
        id: "wie-hoch-ist-die-arbeitslosigkeit-in-der-schweiz-2026",
        title: "Wie hoch ist die Arbeitslosigkeit in der Schweiz 2026?",
        paragraphs: [
          "Im September 2026 lag die Arbeitslosenquote laut SECO bei 3,0 Prozent. Im Jahresmittel 2025 betrug sie 2,8 Prozent, 2024 waren es 2,3 Prozent.",
        ],
      },
      {
        id: "wo-stehst-du-im-markt",
        title: "Wo stehst du im Markt?",
        paragraphs: [
          "Ob du in einem Mangelberuf arbeitest, sagt dir der Index. Was das für deinen Lohn und deine Möglichkeiten heisst, sagt er nicht. Wir sprechen jede Woche mit Betrieben in Bau, Elektro, Gebäudetechnik und Industrie in der Deutschschweiz. Wenn du wissen willst, wo du mit deinem Profil stehst, buch dir 30 Minuten mit uns unter bit.ly/scalez-booking. Als Betrieb erreichst du uns über scale-z.ch/kontakt. Unsere offenen Stellen findest du unter scale-z.ch/jobs.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Fachkräftemangel Index Schweiz 2025, Adecco Gruppe Schweiz und Stellenmarkt-Monitor Schweiz der Universität Zürich: https://www.stellenmarktmonitor.uzh.ch/de/indices/fachkraeftemangel.html",
          "Swiss Job Market Index Q3 2026, Stellenmarkt-Monitor Schweiz: https://www.suz.uzh.ch/de/forschung/wirtschaftssoziologie/news-ws/smm-quartalsbericht-q3-2026.html Swiss Job Market Index Q2 2026, Medienmitteilung: https://www.adeccogroup.com/-/media/project/adecco-group/switzerland/job-index/job-index-q2-2026/job_index_q2_2026_medienmitteilung.pdf",
          "Die Lage auf dem Arbeitsmarkt September 2026, SECO: https://www.seco.admin.ch/de/newnsb/Cdju9-o8WGML",
        ],
      },
    ],
  },
  {
    slug: "tiefbau-zuerich-karriere-lohn-2026",
    title: "Tiefbau Zürich 2026 Lohn und Karriere als Bauleiter",
    category: "Markt",
    readTime: "6 Min.",
    publishedAt: "9. November 2026",
    teaser:
      "Bauleiter im Tiefbau verdienen in Zürich meist CHF 90'000 bis 115'000, Projektleiter CHF 95'000 bis 135'000. Die Stufen und was den Sprung ausmacht.",
    intro:
      "Als Bauleiter:in im Tiefbau verdienst du im Raum Zürich 2026 meist zwischen CHF 90'000 und 115'000 pro Jahr, als Projektleiter:in zwischen CHF 95'000 und 135'000. Bauführung und Polier gehören zu den gesuchtesten Berufsgruppen der Schweiz. Hier findest du die Karrierestufen, echte Lohnbänder aus aktuellen Stellen und was den Schritt von der Bauleitung in die Projektleitung ausmacht.",
    sections: [
      {
        id: "wie-gesucht-sind-fachkraefte-im-tiefbau-2026",
        title: "Wie gesucht sind Fachkräfte im Tiefbau 2026?",
        paragraphs: [
          "Bauführer:innen, Polier:innen und Bauleiter:innen stehen im Fachkräftemangel Index Schweiz 2025 auf Rang 2 aller Berufsgruppen. Nur Gesundheitsberufe sind noch schwieriger zu besetzen.",
          "Auch langfristig wächst die Nachfrage. Zwischen 2015/16 und 2025/26 stieg die Zahl der offenen Stellen für Bau- und Ausbaufachkräfte um 173 Prozent, während der Gesamtmarkt um 30 Prozent zulegte. Im Tiefbau kommen die Erneuerung von Werkleitungen und Strassen sowie neue Aufgaben wie Klimaanpassung und Schwammstadt dazu.",
        ],
      },
      {
        id: "welche-karrierestufen-gibt-es-im-tiefbau",
        title: "Welche Karrierestufen gibt es im Tiefbau?",
        paragraphs: [
          "Der Einstieg in die Bauleitung erfolgt meist nach einer Ausbildung als Techniker:in HF Tiefbau oder einem Studium als Bauingenieur:in FH oder ETH. Du übernimmst kleinere Baustellen und lernst die Baustellenführung an der Seite erfahrener Chefbauleiter:innen. Nach zwei bis fünf Jahren führst du eigene Baustellen und trägst die Verantwortung für Qualität, Kosten, Termine und Arbeitssicherheit vor Ort.",
          "Der nächste Schritt ist die Projektleitung. Als Projektleiter:in oder Projektingenieur:in begleitest du Projekte von der ersten Studie bis zur Inbetriebnahme, erstellst Kostenschätzungen und Ausschreibungen und koordinierst Bauherrschaft und Behörden. Meist setzt diese Rolle ein Studium und mehrere Jahre Erfahrung voraus.",
          "Ganz oben stehen Chefbauleitung und Senior-Projektleitung. Hier führst du mehrere Bauleiter:innen und prägst das Portfolio des Büros mit.",
        ],
      },
      {
        id: "was-verdient-ein-bauleiter-im-tiefbau-in-zuerich",
        title: "Was verdient ein Bauleiter im Tiefbau in Zürich?",
        paragraphs: [
          "In unseren aktuellen Mandaten liegt das Lohnband für Bauleiter:innen Infrastruktur mit erster Erfahrung in Zürich bei CHF 90'000 bis 115'000. Für Bauingenieur:innen Infrastruktur im Kanton Zürich gilt dasselbe Band. Öffentliche Inserate liegen ähnlich: Für eine Bauleitung Tiefbau in Zürich wurden zuletzt CHF 92'000 bis 97'000 ausgeschrieben, für eine:n diplomierte:n Bauleiter:in in Liestal CHF 95'000 bis 105'000.",
          "Auf der Stufe davor liegen die Zeichner:innen. In unseren Mandaten verdienen Zeichner:innen Tiefbau mit Berufsbildungsfunktion in Bern CHF 68'000 bis 80'000, Zeichner:innen EFZ als Konstrukteur:in Kunstbauten in Zürich CHF 70'000 bis 87'000.",
        ],
      },
      {
        id: "was-verdient-ein-projektleiter-im-tiefbau",
        title: "Was verdient ein Projektleiter im Tiefbau?",
        paragraphs: [
          "Für Projektleiter:innen und Projektingenieur:innen Infrastruktur für Strassen und Kunstbauten liegt das Lohnband in unserem aktuellen Mandat in Wallisellen bei CHF 95'000 bis 130'000.",
          "Projektleiter:innen Siedlungswasserwirtschaft und Werkleitungen liegen bei CHF 110'000 bis 135'000. Ein öffentliches Inserat für eine Bauprojektleitung Tief- und Strassenbau in Zürich nannte CHF 105'000 bis 125'000.",
          "Für Chefbauleitung und Senior-Projektleitung gibt es kaum öffentlich ausgeschriebene Lohnbänder. Die Löhne liegen über denen der Projektleitung und hängen stark von Führungsspanne und Grösse des Büros ab.",
        ],
      },
      {
        id: "was-zwischen-bauleiter-und-projektleiter-wirklich-passiert",
        title: "Was zwischen Bauleiter und Projektleiter wirklich passiert",
        paragraphs: [
          "Der Wechsel in die Projektleitung ist der grösste inhaltliche Schritt in dieser Karriere. Als Bauleiter:in bist du der Anker auf der Baustelle. Als Projektleiter:in bist du der Anker gegenüber Bauherrschaft und Behörden und verantwortest das Budget über den ganzen Projektverlauf.",
          "Dazu kommt die Kommunikation nach aussen. Du bist die Person, die einer Gemeinde erklärt, warum die Erneuerung einer Werkleitung teurer wird als geplant. Wer diesen Schritt machen will, sucht am besten gezielt eine Stelle, in der diese Verantwortung schrittweise übergeben wird.",
        ],
      },
      {
        id: "worauf-du-bei-einem-wechsel-im-tiefbau-achten-solltest",
        title: "Worauf du bei einem Wechsel im Tiefbau achten solltest",
        paragraphs: [
          "Frag konkret nach den Projekten der letzten zwölf Monate. Ein Büro mit reinem Werkleitungsbau gibt dir andere Erfahrung als eines mit Kunstbauten oder grossen Infrastrukturprojekten. Beides kann richtig sein, du solltest nur wissen, worauf du dich einlässt.",
          "Frag ausserdem, wie der Weg zur nächsten Stufe im konkreten Büro aussieht. Ein gutes Büro kann dir sagen, welche Meilensteine dafür gelten und welche Weiterbildungen es unterstützt. Bekommst du nur ein „das schauen wir dann“, hast du die Antwort schon.",
        ],
      },
      {
        id: "aktuelle-stellen-im-tiefbau",
        title: "Aktuelle Stellen im Tiefbau",
        paragraphs: [
          "Im Raum Zürich besetzen wir derzeit unter anderem eine Bauleitung Infrastruktur als Einstieg mit Perspektive, eine Projektleitung Infrastruktur für Strassen und Kunstbauten in Wallisellen und eine Projektleitung Siedlungswasserwirtschaft und Werkleitungen.",
          "Alle Details und Lohnbänder findest du unter scale-z.ch/jobs.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-bauleiter-tiefbau-in-zuerich-pro-monat",
        title: "Wie viel verdient ein Bauleiter Tiefbau in Zürich pro Monat?",
        paragraphs: [
          "Bei 13 Monatslöhnen und einem Jahreslohn von CHF 90'000 bis 115'000 sind das rund CHF 6'900 bis 8'800 brutto pro Monat.",
        ],
      },
      {
        id: "wie-wird-man-projektleiter-im-tiefbau",
        title: "Wie wird man Projektleiter im Tiefbau?",
        paragraphs: [
          "Meist über ein Studium als Bauingenieur:in FH oder ETH oder eine Ausbildung als Techniker:in HF Tiefbau, gefolgt von mehreren Jahren Bauleitung. Der Wechsel gelingt am besten in einer Stelle, in der Budget- und Bauherrenverantwortung schrittweise übergeben werden.",
        ],
      },
      {
        id: "wo-stehst-du-im-tiefbau",
        title: "Wo stehst du im Tiefbau?",
        paragraphs: [
          "Wo du mit deinem Profil im Lohnband stehst, hängt von Projekten, Ausbildung und Verantwortung ab. Wir sprechen jede Woche mit Ingenieurbüros und Bauunternehmen im Raum Zürich und wissen, was gerade bezahlt wird. Wenn du wissen willst, wo du stehst, buch dir 30 Minuten mit uns unter bit.ly/scalez-booking. Unverbindlich und diskret.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Fachkräftemangel Index Schweiz 2025, Adecco Gruppe Schweiz und Stellenmarkt-Monitor der Universität Zürich: https://www.stellenmarktmonitor.uzh.ch/de/indices/fachkraeftemangel.html",
          "Swiss Job Market Index Q3 2026, Stellenmarkt-Monitor Schweiz: https://www.suz.uzh.ch/de/forschung/wirtschaftssoziologie/news-ws/smm-quartalsbericht-q3-2026.html",
          "Lohnbänder aus öffentlichen Inseraten auf jobup.ch (Bauleitung Tiefbau Zürich, Bauleitung Liestal, Bauprojektleitung Tief- und Strassenbau Zürich) sowie aktuelle Stelleninserate von ScaleZ, Stand Oktober 2026: https://www.scale-z.ch/jobs",
        ],
      },
    ],
  },
  {
    slug: "gav-elektrobranche-2026-2029",
    title: "GAV Elektro 2026 Mindestlöhne bis 2029 im Überblick",
    category: "Markt",
    readTime: "7 Min.",
    publishedAt: "28. Oktober 2026",
    teaser:
      "Elektroinstallateur EFZ ab CHF 4'500, nach einem Branchenjahr CHF 5'000. Alle GAV Mindestlöhne 2026 bis 2029, Spesen, Ferien und wer nicht unterstellt ist.",
    intro:
      "Seit dem 1. Januar 2026 gilt in der Schweizer Elektrobranche ein neuer GAV, allgemeinverbindlich bis Ende 2029. Als Elektroinstallateur:in EFZ verdienst du 2026 mindestens CHF 4'500 pro Monat direkt nach der Lehre und CHF 5'000 nach einem vollen Branchenjahr, jeweils 13 Mal pro Jahr. Hier findest du alle Lohnkategorien, die Regeln zu Arbeitszeit, Spesen und Ferien und die Antwort darauf, ob der GAV für dich überhaupt gilt.",
    sections: [
      {
        id: "fuer-wen-gilt-der-gav-elektrobranche",
        title: "Für wen gilt der GAV Elektrobranche?",
        paragraphs: [
          "Der GAV wurde zwischen dem Arbeitgeberverband EIT.swiss und den Gewerkschaften Unia und Syna ausgehandelt. Der Bundesrat hat ihn allgemeinverbindlich erklärt. Damit gilt er für alle Betriebe der Branche, auch für solche, die nicht Mitglied bei EIT.swiss sind. Ausgenommen sind die Kantone Genf und Wallis, die eigene Verträge haben. Unterstellt sind Betriebe, die elektrische Installationen im Niederspannungsbereich nach NIV ausführen. Dazu gehören auch Gebäudeinformatik, Energieerzeugungsanlagen wie Photovoltaik und provisorische Installationen. Ebenfalls darunter fallen Schwachstromanlagen für Kommunikation, Sicherheit und Automation sowie vorbereitende Arbeiten wie Schlitzarbeiten, Trassenmontagen und Rohreinlagen. Wichtig und oft übersehen: Nicht unterstellt sind Kader und Mitarbeitende, die vorwiegend mit Planung, Projektierung, Kalkulation und Offerten beschäftigt sind. Als Elektroplaner:in oder Projektleiter:in fällst du deshalb häufig gar nicht unter die GAV-Mindestlöhne, dein Lohn wird frei verhandelt. Was in diesen Funktionen am Markt bezahlt wird, haben wir im Beitrag „Löhne in der Schweizer Elektrobranche 2026“ aufgeschlüsselt.",
        ],
      },
      {
        id: "welche-mindestloehne-gelten-2026",
        title: "Welche Mindestlöhne gelten 2026?",
        paragraphs: [
          "Als Elektroinstallateur:in EFZ verdienst du 2026 mindestens CHF 4'500 pro Monat direkt nach der Lehre und CHF 5'000 nach einem vollen Branchenjahr. Montage-Elektriker:innen EFZ starten bei CHF 4'300 und kommen nach einem Branchenjahr auf CHF 4'700. Gebäudeinformatiker:innen und Telematiker:innen EFZ haben mit CHF 4'770 und CHF 5'300 die höchsten Mindestlöhne unter den EFZ-Berufen. Teamleiter:innen mit Prüfungszertifikat nach EIT.swiss erhalten mindestens CHF 5'600. Mit schulischem Abschluss oder ausländischer Elektroausbildung gelten CHF 4'300 nach Abschluss und CHF 4'600 nach einem Branchenjahr. Ohne Berufsabschluss sind es CHF 4'200 zu Beginn und CHF 4'500 nach zwei Jahren in der Branche. Alle Beträge werden 13 Mal pro Jahr ausbezahlt. Für Elektroinstallateur:innen EFZ ergibt das mindestens CHF 58'500 beziehungsweise CHF 65'000 pro Jahr. Der höhere Mindestlohn gilt jeweils ab dem 1. Januar nach einem vollen Jahr Branchenerfahrung in der Schweiz. Deine Erfahrung musst du selbst belegen, etwa mit Arbeitszeugnissen oder Lohnabrechnungen. Ausländische Abschlüsse zählen wie ein EFZ, wenn eine Gleichwertigkeitsbestätigung von ESTI oder SBFI vorliegt. Für Lernende und für Jugendliche ohne EFZ bis zum 20. Altersjahr gelten die Mindestlöhne nicht.",
        ],
      },
      {
        id: "wie-entwickeln-sich-die-mindestloehne-bis-2029",
        title: "Wie entwickeln sich die Mindestlöhne bis 2029?",
        paragraphs: [
          "Die Mindestlöhne sind im Anhang 5c des GAV für die ganze Laufzeit festgelegt. Sie steigen in allen Kategorien per 1. Januar 2027 und per 1. Januar 2029 um je CHF 100 pro Monat. 2028 bleiben sie auf dem Stand von 2027. Für Elektroinstallateur:innen EFZ heisst das CHF 4'600 nach der Lehre und CHF 5'100 nach einem Branchenjahr ab 2027, ab 2029 dann CHF 4'700 und CHF 5'200. Montage-Elektriker:innen EFZ kommen 2029 auf CHF 4'500 und CHF 4'900, Gebäudeinformatiker:innen auf CHF 4'970 und CHF 5'500, Teamleiter:innen auf CHF 5'800.",
        ],
      },
      {
        id: "wie-hoch-ist-der-stundenlohn-nach-gav",
        title: "Wie hoch ist der Stundenlohn nach GAV?",
        paragraphs: [
          "Der GAV rechnet den Stundenlohn aus dem Monatslohn geteilt durch 174 Stunden. Beim Mindestlohn von CHF 4'500 ergibt das einen Grundstundenlohn von CHF 25.86, bei CHF 5'000 sind es CHF 28.74. Im Stundenlohn kommen die Anteile für Ferien, Feiertage und den 13. Monatslohn noch dazu. Die Jahresbruttoarbeitszeit liegt 2026 bei 2'088 Stunden, berechnet auf eine 40-Stunden-Woche. Dieser Wert ist die Basis für Überstunden, Ferien und Krankheitstage.",
        ],
      },
      {
        id: "was-gilt-bei-ueberstunden-spesen-und-ferien",
        title: "Was gilt bei Überstunden, Spesen und Ferien?",
        paragraphs: [
          "Überstunden entstehen, wenn du über das Jahr mehr arbeitest als die Jahresbruttoarbeitszeit. Bis zu 100 Überstunden dürfen per 31. Dezember ins nächste Jahr übertragen werden und werden dann ohne Zuschlag kompensiert oder ausbezahlt. Alles über 100 Stunden wird im Januar mit 25 % Zuschlag ausbezahlt. Arbeitest du auswärts und fährst täglich heim, hast du Anspruch auf mindestens CHF 18 pro Tag für die Verpflegung, sobald der Arbeitsort mehr als 15 Minuten vom Firmendomizil entfernt liegt. Setzt du dein Privatauto ein und hat der Betrieb kein eigenes Spesenreglement, gibt es CHF 0.60 pro Kilometer. Viele lassen diese Beträge liegen, weil sie sie nicht kennen. Bis zum vollendeten 50. Altersjahr hast du 27 Ferientage, danach 30. Bis 20 Jahre sind es 25 Tage. Für Weiterbildung kannst du bis zu 5 bezahlte Tage pro Jahr beanspruchen, beim Vaterschaftsurlaub sind es 10 Tage zu 100 % Lohn.",
        ],
      },
      {
        id: "was-hat-sich-2026-bei-den-bestehenden-loehnen-geaendert",
        title: "Was hat sich 2026 bei den bestehenden Löhnen geändert?",
        paragraphs: [
          "Wer vor dem 1. Oktober 2025 beim gleichen Arbeitgeber angestellt war, hat per 1. Januar 2026 generell CHF 50 mehr pro Monat erhalten. Wer später eingestiegen ist, hat keinen Anspruch auf diese Erhöhung. Vom Lohn abgezogen werden weiterhin CHF 21 pro Monat für Vollzugskosten und Weiterbildung. Der Arbeitgeber zahlt denselben Betrag zusätzlich ein.",
        ],
      },
      {
        id: "warum-der-mindestlohn-selten-dein-echter-lohn-ist",
        title: "Warum der Mindestlohn selten dein echter Lohn ist",
        paragraphs: [
          "Die GAV-Mindestlöhne schützen dich vor Unterbezahlung. Über deinen Marktwert sagen sie wenig. Gerade in Zürich und Basel liegen die tatsächlich bezahlten Löhne für erfahrene Elektroinstallateur:innen klar darüber. Den Unterschied machen Berufsjahre, Spezialgebiete wie Photovoltaik, KNX oder Gebäudeautomation und Weiterbildungen zum Elektro-Teamleiter oder Sicherheitsberater. Auch die Grösse des Betriebs spielt mit. Konkrete Lohnbänder nach Funktion findest du in unserem Beitrag „Löhne in der Schweizer Elektrobranche 2026“.",
        ],
      },
      {
        id: "wie-pruefst-du-ob-dein-lohn-gav-konform-ist",
        title: "Wie prüfst du, ob dein Lohn GAV-konform ist?",
        paragraphs: [
          "Bestimme zuerst deine Kategorie anhand deines Abschlusses und deiner Branchenjahre in der Schweiz. Vergleiche dann deinen Monatslohn auf der Lohnabrechnung mit den Beträgen oben und prüfe, ob der 13. Monatslohn bezahlt wird. Liegst du darunter, hast du Anspruch auf Anpassung. Sprich zuerst mit deinem Arbeitgeber. Hilft das nicht, kannst du dich an die Paritätische Landeskommission der Elektrobranche oder an Unia oder Syna wenden.",
        ],
      },
      {
        id: "wie-viel-verdient-ein-elektroinstallateur-efz-2026-mindestens",
        title: "Wie viel verdient ein Elektroinstallateur EFZ 2026 mindestens?",
        paragraphs: [
          "Nach dem GAV der Schweizer Elektrobranche mindestens CHF 4'500 pro Monat direkt nach der Lehre und CHF 5'000 nach einem vollen Branchenjahr in der Schweiz, jeweils 13 Mal pro Jahr. Das sind CHF 58'500 beziehungsweise CHF 65'000 pro Jahr.",
        ],
      },
      {
        id: "gilt-der-gav-elektro-auch-fuer-elektroplaner-und-projektleiter",
        title: "Gilt der GAV Elektro auch für Elektroplaner und Projektleiter?",
        paragraphs: [
          "Meistens nicht. Mitarbeitende, die vorwiegend planen, projektieren, kalkulieren oder offerieren, sind vom GAV ausgenommen, ebenso Kader. Ihr Lohn wird frei verhandelt.",
        ],
      },
      {
        id: "gilt-der-gav-elektrobranche-in-der-ganzen-schweiz",
        title: "Gilt der GAV Elektrobranche in der ganzen Schweiz?",
        paragraphs: [
          "Ja, mit Ausnahme der Kantone Genf und Wallis, die eigene Gesamtarbeitsverträge haben. Weil der Bundesrat den GAV allgemeinverbindlich erklärt hat, gilt er auch für Betriebe, die nicht Mitglied bei EIT.swiss sind.",
        ],
      },
      {
        id: "wie-viele-ferientage-gibt-der-gav-elektro",
        title: "Wie viele Ferientage gibt der GAV Elektro?",
        paragraphs: [
          "27 Tage bis zum vollendeten 50. Altersjahr, danach 30 Tage. Bis 20 Jahre sind es 25 Tage.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Der GAV sagt dir, was du mindestens bekommen musst. Was du mit deiner Erfahrung tatsächlich bekommen kannst, steht nirgends geschrieben. Wir sprechen jede Woche mit Elektrobetrieben in der Deutschschweiz und wissen, welche Löhne für welche Profile gerade bezahlt werden. Wenn du wissen willst, wo du stehst, buch dir 30 Minuten mit uns unter bit.ly/scalez-booking. Unverbindlich und diskret. Unsere offenen Stellen in der Elektrobranche findest du unter scale-z.ch/jobs.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "GAV der Schweizerischen Elektrobranche, Mindestlöhne ab 1. Januar 2026, GAV-Service der Unia: https://service-cct.ch/gav/300001/version/12/vertrag/12343 Lohnvereinbarung 2026 mit Anhang 5c, Paritätische Landeskommission der Elektrobranche: https://www.plk-elektro.ch/documents/737/ELEKT_Lohnvereinbarung_2026_d.pdf Allgemeinverbindlicherklärung des GAV, SECO: https://www.seco.admin.ch/seco/de/home/Arbeit/Personenfreizugigkeit_Arbeitsbeziehungen/Gesamtarbeitsvertraege_Normalarbeitsvertraege/Gesamtarbeitsvertraege_Bund/Allgemeinverbindlich_erklaerte_Gesamtarbeitsvertraege/Elektro_Telekommunikations_Installationsgewerbes.html",
        ],
      },
    ],
  },
  {
    slug: "gehalt-verhandeln-schweiz",
    title: "Lohnverhandlung Schweiz so verhandelst du deinen Lohn richtig",
    category: "Prozess",
    readTime: "7 Min.",
    publishedAt: "9. November 2026",
    teaser:
      "So bereitest du deine Lohnverhandlung in der Schweiz vor, nennst die richtige Zahl und holst mehr heraus als nur den Grundlohn. Ehrlich und konkret.",
    intro:
      "Eine Lohnverhandlung in der Schweiz gewinnst du vor allem in der Vorbereitung. Wer seinen Marktwert kennt, eine begründete Spanne nennt und neben dem Grundlohn auch Pensionskasse, Ferien und Weiterbildung verhandelt, holt meist deutlich mehr heraus. Die meisten Menschen verhandeln nur eine Handvoll Mal im Leben, ihr Gegenüber macht das jede Woche, und genau diesen Vorsprung kannst du mit diesem Leitfaden aufholen.",
    sections: [
      {
        id: "wie-bereitest-du-eine-lohnverhandlung-vor",
        title: "Wie bereitest du eine Lohnverhandlung vor?",
        paragraphs: [
          "Der häufigste Fehler ist, die eigene Forderung vom alten Lohn abzuleiten und ein paar Prozent draufzulegen. Bei einem Stellenwechsel zählt, was die Position und deine Fähigkeiten heute am Markt wert sind. Wer beim alten Lohn ansetzt, nimmt eine allfällige Unterbezahlung einfach mit.",
          "Deinen Marktwert findest du über mehrere Quellen. Die Lohnstrukturerhebung des Bundesamts für Statistik und der Lohnrechner Salarium zeigen dir Mediane nach Branche, Region und Funktion. Der Lohnrechner des Gewerkschaftsbunds auf lohnrechner.ch ist eine zweite Referenz. Gilt in deiner Branche ein GAV, kennst du mit den Mindestlöhnen zudem die Untergrenze.",
          "Am aussagekräftigsten sind aktuelle Inserate mit Lohnband für vergleichbare Stellen in deiner Region. Sie zeigen, was Betriebe heute tatsächlich bieten.",
        ],
      },
      {
        id: "wer-sollte-in-der-lohnverhandlung-die-erste-zahl-nennen",
        title: "Wer sollte in der Lohnverhandlung die erste Zahl nennen?",
        paragraphs: [
          "Die alte Regel, nie die erste Zahl zu nennen, stimmt nur halb. Eine schlecht vorbereitete erste Zahl kostet dich Geld. Eine gut begründete setzt den Anker für das ganze Gespräch.",
          "In der Schweiz fragen viele Arbeitgeber früh nach deiner Lohnvorstellung. Eine Ausweichantwort wirkt unsicher. Nenn lieber eine Spanne, deren unteres Ende bereits ein Lohn ist, mit dem du zufrieden wärst, denn das Ergebnis landet erfahrungsgemäss eher am unteren Rand.",
        ],
      },
      {
        id: "was-ist-neben-dem-grundlohn-verhandelbar",
        title: "Was ist neben dem Grundlohn verhandelbar?",
        paragraphs: [
          "Wer nur auf die Bruttozahl schaut, lässt Geld liegen. Ein Angebot besteht aus mehreren Bausteinen, und bei vielen hat ein Betrieb mehr Spielraum als beim Grundlohn.",
          "Dazu gehört der 13. Monatslohn, der in der Schweiz üblich, aber gesetzlich nicht vorgeschrieben ist. Bei der Pensionskasse muss der Arbeitgeber mindestens gleich viel einzahlen wie die Mitarbeitenden, viele zahlen freiwillig mehr. Ebenso verhandelbar sind Ferien über das gesetzliche Minimum von vier Wochen hinaus, ein Weiterbildungsbudget, Bonus, Firmenfahrzeug oder die Regelung von Pikett und Überstunden.",
        ],
      },
      {
        id: "was-tun-wenn-im-inserat-lohn-nach-vereinbarung-steht",
        title: "Was tun, wenn im Inserat «Lohn nach Vereinbarung» steht?",
        paragraphs: [
          "Viele Inserate in der Schweiz nennen keinen Lohn. Für dich heisst das, dass du die Spanne selbst klären musst, und zwar früh.",
          "Frag schon im ersten Telefonat freundlich nach dem vorgesehenen Lohnband. Ein Betrieb, der dir darauf keine Antwort geben kann oder will, zeigt dir damit schon etwas über seine Art, mit Mitarbeitenden umzugehen. Ohne Lohnband im Inserat ist deine eigene Marktrecherche umso wichtiger.",
        ],
      },
      {
        id: "wenn-das-erste-angebot-zu-tief-ist",
        title: "Wenn das erste Angebot zu tief ist",
        paragraphs: [
          "Das erste Angebot ist selten das letzte. Sag nicht sofort zu, aus Angst, die Chance zu verlieren, und brich auch nicht enttäuscht ab.",
          "Besser ist eine ruhige, sachliche Rückmeldung. Zum Beispiel so: „Danke für das Angebot. Für diese Verantwortung und meine Erfahrung liegt der Markt bei rund X, das zeigen vergleichbare Stellen in der Region.“ Damit verschiebst du das Gespräch von deinen Wünschen zu Fakten, und dort bist du stark.",
        ],
      },
      {
        id: "wie-verhandelst-du-eine-lohnerhoehung-beim-aktuellen-arbeitgeber",
        title: "Wie verhandelst du eine Lohnerhöhung beim aktuellen Arbeitgeber?",
        paragraphs: [
          "In vielen Betrieben werden die Löhne für das kommende Jahr im Herbst festgelegt. Sprich das Thema deshalb an, bevor das Budget steht, und nicht erst im Januar. Als Orientierung: 2025 stiegen die Nominallöhne in der Schweiz laut BFS im Schnitt um 1,8 Prozent.",
          "Bring konkrete Beispiele mit, wo du mehr Verantwortung übernommen oder Ergebnisse geliefert hast. Grössere Lohnsprünge entstehen allerdings meist beim Wechsel der Stelle oder der Funktion und seltener in der jährlichen Runde.",
        ],
      },
      {
        id: "warum-begleitung-in-der-lohnverhandlung-hilft",
        title: "Warum Begleitung in der Lohnverhandlung hilft",
        paragraphs: [
          "Wer selbst am Tisch sitzt, will den Job, will keinen Konflikt und gibt deshalb oft zu früh nach. Jemand, der den Markt kennt und für dich verhandelt, hat diese Hemmung nicht und weiss oft, wo bei einem bestimmten Betrieb noch Spielraum liegt.",
          "Genau das ist ein Teil unserer Arbeit bei ScaleZ. Wir gehen mit unseren Kandidat:innen vor jedem Gespräch durch, was realistisch drinliegt, und lassen sie in der Verhandlung nicht allein.",
        ],
      },
      {
        id: "ist-der-13-monatslohn-in-der-schweiz-pflicht",
        title: "Ist der 13. Monatslohn in der Schweiz Pflicht?",
        paragraphs: [
          "Nein. Der 13. Monatslohn ist in der Schweiz weit verbreitet, aber gesetzlich nicht vorgeschrieben. Er gilt, wenn er im Arbeitsvertrag oder im anwendbaren Gesamtarbeitsvertrag vereinbart ist.",
        ],
      },
      {
        id: "wie-viel-lohnerhoehung-ist-in-der-schweiz-realistisch",
        title: "Wie viel Lohnerhöhung ist in der Schweiz realistisch?",
        paragraphs: [
          "Im Schnitt stiegen die Nominallöhne 2025 um 1,8 Prozent. Innerhalb der gleichen Stelle liegt die jährliche Erhöhung meist in dieser Grössenordnung. Mehr ist vor allem bei neuer Verantwortung oder einem Stellenwechsel möglich.",
        ],
      },
      {
        id: "wann-ist-der-beste-zeitpunkt-fuer-eine-lohnverhandlung",
        title: "Wann ist der beste Zeitpunkt für eine Lohnverhandlung?",
        paragraphs: [
          "Beim aktuellen Arbeitgeber vor der Budgetrunde, in vielen Betrieben also im Herbst. Bei einem Stellenwechsel, sobald nach deiner Lohnvorstellung gefragt wird, gut vorbereitet und mit einer begründeten Spanne.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-lohn",
        title: "Wo stehst du mit deinem Lohn?",
        paragraphs: [
          "Wenn du vor einer Verhandlung stehst oder wissen willst, was deine Erfahrung am Markt wert ist, sprich mit uns. Wir kennen die aktuellen Lohnbänder in Bau, Elektro, Gebäudetechnik und Industrie. Buch dir 30 Minuten unter bit.ly/scalez-booking. Unverbindlich und diskret.",
        ],
      },
      {
        id: "quellen-und-weiterfuehrende-informationen",
        title: "Quellen und weiterführende Informationen",
        paragraphs: [
          "Lohnentwicklung 2025, Bundesamt für Statistik, Medienmitteilung vom 21. April 2026: https://www.admin.ch/de/newnsb/Eh5oOnuiTBX189E3wK0yM",
          "Lohnstrukturerhebung und Lohnrechner Salarium, Bundesamt für Statistik: https://www.bfs.admin.ch/bfs/de/home/statistiken/arbeit-erwerb/loehne-erwerbseinkommen-arbeitskosten/lohnstruktur.html",
          "Lohnrechner des Schweizerischen Gewerkschaftsbunds: https://lohnrechner.ch",
        ],
      },
    ],
  },
  {
    slug: "lohn-projektleiter-gebaeudeautomation-schweiz",
    title: "Lohn Projektleiter Gebäudeautomation Schweiz 2026",
    category: "Markt",
    readTime: "7 Min.",
    publishedAt: "9. November 2026",
    teaser:
      "Projektleiter Gebäudeautomation verdienen in der Schweiz meist CHF 90'000 bis 125'000, in Senior- und Leitungsrollen bis über 160'000. Mit Quellen.",
    intro:
      "Als Projektleiter:in Gebäudeautomation verdienst du in der Schweiz 2026 meist zwischen CHF 90'000 und 125'000 pro Jahr, das sind rund CHF 6'900 bis 9'600 pro Monat bei 13 Monatslöhnen. In Senior- und Leitungsfunktionen sind auch Löhne von CHF 160'000 und mehr ausgeschrieben. Hier findest du die Löhne aus aktuellen Inseraten und Lohnportalen, was den Lohn bewegt, warum die Nachfrage steigt und welche Weiterbildung dich weiterbringt.",
    sections: [
      {
        id: "was-verdient-ein-projektleiter-gebaeudeautomation-2026",
        title: "Was verdient ein Projektleiter Gebäudeautomation 2026?",
        paragraphs: [
          "Öffentlich ausgeschriebene Stellen nennen 2026 meist Lohnbänder zwischen CHF 90'000 und 120'000. Ein Inserat in Zürich vom August 2026 nannte CHF 95'000 bis 120'000, eines in Aarau ebenfalls CHF 95'000 bis 120'000, eines in Muttenz CHF 90'000 bis 110'000. In unserem eigenen Mandat in Zürich liegt das Band bei CHF 85'000 bis 110'000.",
          "Die Lohnportale bestätigen diese Grössenordnung. Auf Indeed liegt der Durchschnitt für Planer:innen Gebäudeautomation bei rund CHF 103'000, mit einer typischen Spanne von CHF 82'000 bis 129'000 (Stand September 2026). Glassdoor nennt für Projektleiter:innen Gebäudeautomation CHF 83'000 bis 123'000, allerdings auf Basis von nur sechs Lohnangaben.",
          "Einen GAV-Mindestlohn gibt es für diese Rolle in der Regel nicht. Projektierende und planende Tätigkeiten sind vom GAV der Elektrobranche ausgenommen, der Lohn wird frei verhandelt. Diese Spanne ist bewusst breit, denn kaum eine andere Rolle hängt so stark von den konkreten Umständen ab. Zwei Projektleiter mit demselben Titel können mehrere Tausend Franken auseinanderliegen, je nachdem, für welche Art Projekte und welche Firma sie arbeiten.",
        ],
      },
      {
        id: "lohn-nach-erfahrung-und-verantwortung",
        title: "Lohn nach Erfahrung und Verantwortung",
        paragraphs: [
          "Wer frisch in die Projektleitung einsteigt oder kleinere Projekte führt, liegt meist am unteren Ende, also bei rund CHF 85'000 bis 100'000. Erfahrene Projektleiter:innen, die Projekte selbstständig von der Offerte bis zur Übergabe verantworten, bewegen sich typischerweise zwischen CHF 100'000 und 125'000.",
          "Nach oben ist das Band offen. Die Bundesverwaltung schrieb 2026 für eine Stelle als Fachberater:in Gebäudeautomation in Bern ein Lohnband von CHF 110'000 bis 160'000 aus. Für Leiter:innen Automation weist jobs.ch einen Durchschnitt von rund CHF 112'000 aus, mit einzelnen Angaben bis CHF 180'000.",
          "Löhne über CHF 160'000 sind also möglich, aber nicht der Normalfall. Sie setzen meist Führungsverantwortung, sehr grosse oder komplexe Projekte oder eine Rolle bei der Bauherrschaft voraus.",
        ],
      },
      {
        id: "was-macht-ein-projektleiter-gebaeudeautomation",
        title: "Was macht ein Projektleiter Gebäudeautomation?",
        paragraphs: [
          "Projektleiter:innen Gebäudeautomation bearbeiten Projekte von der Konzeption über Planung und Ausführung bis zur Übergabe an die Kundschaft. Sie sorgen dafür, dass Heizung, Lüftung, Klima, Sanitär und Elektro eines Gebäudes über eine gemeinsame Steuerung zusammenarbeiten.",
          "Im Alltag heisst das, Pflichtenhefte und Offerten erarbeiten, Programmierung und Montage koordinieren, Anlagen testen und in Betrieb nehmen und die Bauherrschaft begleiten. Gearbeitet wird im Büro und vor Ort bei der Kundschaft.",
        ],
      },
      {
        id: "warum-gebaeudeautomation-gefragt-ist",
        title: "Warum Gebäudeautomation gefragt ist",
        paragraphs: [
          "Ingenieurtechnische Fachkräfte, zu denen auch Techniker:innen für Automation gehören, stehen im Fachkräftemangel Index Schweiz 2025 auf Rang 3 aller Berufsgruppen. Elektriker:innen und Elektroniker:innen folgen auf Rang 4.",
          "Dazu kommt die Energiepolitik. Mit den Mustervorschriften der Kantone im Energiebereich, Ausgabe 2025 (MuKEn 2025), müssen neue Nichtwohnbauten ab 2000 Quadratmetern Energiebezugsfläche mit Gebäudeautomation ausgerüstet werden. Die Kantone setzen die MuKEn 2025 zwischen 2025 und 2030 schrittweise um, was den Bedarf an Fachleuten weiter erhöhen dürfte.",
        ],
      },
      {
        id: "welche-weiterbildung-lohnt-sich-in-der-gebaeudeautomation",
        title: "Welche Weiterbildung lohnt sich in der Gebäudeautomation?",
        paragraphs: [
          "Der direkte Weg ist die eidgenössische Berufsprüfung Projektleiter:in Gebäudeautomation mit Fachausweis, getragen von EIT.swiss. Die Vorbereitung dauert berufsbegleitend in der Regel vier Semester und wird unter anderem vom ZbW in St. Gallen, der ibW Höheren Fachschule Südostschweiz und der hftm angeboten.",
          "Zugelassen wird in der Regel, wer eine passende Grundbildung, etwa in Elektro, Automation oder Gebäudetechnik, und mehrere Jahre Erfahrung in der Gebäudeautomation mitbringt. Die genauen Bedingungen stehen in der Prüfungsordnung von EIT.swiss.",
          "Wie viel verdient ein Projektleiter Gebäudeautomation pro Monat? Bei 13 Monatslöhnen und einem Jahreslohn von CHF 90'000 bis 125'000 sind das rund CHF 6'900 bis 9'600 brutto pro Monat. In Senior- und Leitungsfunktionen mit CHF 160'000 sind es rund CHF 12'300.",
        ],
      },
      {
        id: "gilt-der-gav-elektro-fuer-projektleiter-gebaeudeautomation",
        title: "Gilt der GAV Elektro für Projektleiter Gebäudeautomation?",
        paragraphs: [
          "In der Regel nicht. Mitarbeitende, die vorwiegend planen, projektieren, kalkulieren oder offerieren, sind vom GAV der Schweizerischen Elektrobranche ausgenommen, ebenso Kader.",
        ],
      },
      {
        id: "ist-gebaeudeautomation-in-der-schweiz-ein-beruf-mit-zukunft",
        title: "Ist Gebäudeautomation in der Schweiz ein Beruf mit Zukunft?",
        paragraphs: [
          "Ja. Ingenieurtechnische Fachkräfte stehen auf Rang 3 der Mangelberufe, und mit der MuKEn 2025 wird Gebäudeautomation für grosse neue Nichtwohnbauten Pflicht, sobald die Kantone die Vorschriften umgesetzt haben.",
        ],
      },
      {
        id: "wo-stehst-du-mit-deinem-profil",
        title: "Wo stehst du mit deinem Profil?",
        paragraphs: [
          "Wo du im Lohnband stehst, hängt von deinen Projekten, Systemen und deiner Verantwortung ab. Wir sprechen laufend mit Betrieben in Gebäudetechnik und Automation und wissen, was gerade bezahlt wird.",
          "Wenn du wissen willst, wo du stehst, buch dir 30 Minuten mit uns unter bit.ly/scalez-booking. Unsere offene Projektleitung Gebäudeautomation in Zürich findest du unter scale-z.ch/jobs.",
        ],
      },
    ],
  },
  {
    slug: "warum-sollten-wir-ausgerechnet-dich-einstellen",
    title: "Warum sollten wir ausgerechnet Dich einstellen?",
    category: "Markt",
    readTime: "2 Min.",
    publishedAt: "6. August 2026",
    teaser:
      "Warum sollten wir ausgerechnet Dich einstellen? Das ist die überheblichste Frage, die man in einem Bewerbungsgespräch stellen kann.",
    intro:
      "Ehrlich gesagt, wer diese Frage heute noch stellt, hat nicht verstanden, wie man 2026 gute Leute für sich gewinnt.",
    sections: [
      {
        id: "was-diese-frage-eigentlich-sagt",
        title: "Was diese Frage eigentlich sagt:",
        paragraphs: [
          "\"Wir sind der Preis, den Du gewinnen musst.\" \"Du bist die Bittstellerin, die uns überzeugen muss.\" \"Machtgefälle ist uns wichtiger als Augenhöhe.\"",
        ],
      },
      {
        id: "liebe-unternehmen-drehen-wir-den-spiess-doch-mal-um",
        title: "Liebe Unternehmen, drehen wir den Spiess doch mal um.",
        paragraphs: [
          "Jemand mit 10, 15 oder 20 Jahren Erfahrung muss sich nicht rechtfertigen, warum er arbeiten will. Er bietet seine Expertise, seine Lebenszeit und sein Können an.",
        ],
      },
      {
        id: "die-eigentliche-frage-muesste-lauten",
        title: "Die eigentliche Frage müsste lauten:",
        paragraphs: [
          "\"Warum sollte diese Person sich ausgerechnet für Euch entscheiden?\" \"Was bietet Ihr, damit jemand seine Fähigkeiten bei Euch einbringen will?\"",
        ],
      },
      {
        id: "ein-bewerbungsgespraech-ist-kein-verhoer-und-keine-castingshow",
        title: "Ein Bewerbungsgespräch ist kein Verhör und keine Castingshow.",
        paragraphs: [
          "Es ist ein Gespräch zwischen zwei möglichen Partnern, auf Augenhöhe.",
          "Wer von oben herab fragt, bekommt am Ende vielleicht jemanden, der gut antworten kann. Nicht unbedingt jemanden, der den Job am besten macht.",
          "Hört auf mit den Fangfragen aus dem letzten Jahrhundert. Fangt an, echte Gespräche zu führen.",
        ],
      },
    ],
  },
  {
    slug: "12-jahre-erfahrung-aber-nicht-ueber-29",
    title: "12 Jahre Erfahrung. Aber bitte nicht über 29.",
    category: "Markt",
    readTime: "2 Min.",
    publishedAt: "30. Juli 2026",
    teaser:
      "Ein Unternehmen sucht jemanden mit 12 Jahren Erfahrung – Bedingung: nicht älter als 29. Vier Sprachen, vier Programme, sofort einsatzbereit, günstig. Und wundert sich, warum die Stelle seit einem halben Jahr offen ist.",
    intro:
      "Gesucht wird jemand mit 12 Jahren Erfahrung. Bedingung: nicht älter als 29. Rechnen wir das kurz nach.",
    sections: [
      {
        id: "die-rechnung-die-nicht-aufgeht",
        title: "Die Rechnung, die nicht aufgeht",
        paragraphs: [
          "Ausbildung oder Studium fertig. Die ersten Jahre im Job gelernt. Verantwortung übernommen. Fachwissen aufgebaut. Vielleicht schon geführt. Und das alles bis zum 29. Lebensjahr.",
          "Zusätzlich soll die Person natürlich in vier Sprachen verhandlungssicher sein, vier Programme im Schlaf beherrschen, sofort einsatzbereit sein und ins Team passen wie angegossen. Ach ja, und bitte nicht zu teuer.",
        ],
      },
      {
        id: "kein-fachkraeftemangel",
        title: "Das ist kein Fachkräftemangel",
        paragraphs: [
          "Danach wundert sich das Unternehmen, warum die Stelle seit einem halben Jahr offen ist. Und nennt es Fachkräftemangel.",
          "Nein. Ihr sucht keine Fachkraft. Ihr sucht ein Wunschprofil zum Schnäppchenpreis.",
        ],
      },
      {
        id: "erfahrung-oder-potenzial",
        title: "Erfahrung oder Potenzial – nicht beides zum Nulltarif",
        paragraphs: [
          "12 Jahre Erfahrung entstehen nicht mit 25. Kompetenz braucht Zeit, und Zeit lässt sich nicht überspringen. Wer viel Erfahrung will, muss ein gewisses Alter akzeptieren. Wer nur junge Leute will, muss bereit sein, sie selbst aufzubauen.",
          "Beides gleichzeitig verlangen, funktioniert nicht. Entweder Ihr sucht Erfahrung oder Ihr sucht Potenzial. Aber hört auf, beides maximal zu fordern und dann so zu tun, als gäbe es niemand Passendes.",
        ],
      },
    ],
  },
  {
    slug: "es-hat-gematcht",
    title: "Es hat gematcht. Nein, das hier ist keine Dating-App.",
    category: "Direct Search",
    readTime: "2 Min.",
    publishedAt: "28. Juli 2026",
    teaser:
      "Eine Fachkraft, die seit Monaten unterfordert war. Eine Firma, die seit Monaten die falsche Person gesucht hat. Beide wussten nichts voneinander – bis wir sie verbunden haben.",
    intro:
      "Nein, das hier ist keine Dating-App. Aber ehrlich, im Kern machen wir genau das: Wir bringen zwei Seiten zusammen, die sich sonst nie gefunden hätten.",
    sections: [
      {
        id: "das-match-dieser-woche",
        title: "Das Match dieser Woche",
        paragraphs: [
          "Diese Woche hat es wieder gematcht. Eine Fachkraft, die seit Monaten unterfordert war. Eine Firma, die seit Monaten die falsche Person gesucht hat.",
          "Beide wussten nichts voneinander – bis wir sie verbunden haben.",
        ],
      },
      {
        id: "praktisch-jede-woche",
        title: "So läuft das bei uns – praktisch jede Woche",
        paragraphs: [
          "Kein Zufall, kein Glück. Das ist unser Alltag. Wir kennen die Menschen und wir kennen die Firmen – und wir sehen die Verbindungen, die auf den ersten Blick niemand sieht.",
        ],
      },
      {
        id: "dein-match",
        title: "Vielleicht ist Dein Match einfach noch nicht gefunden worden",
        paragraphs: [
          "Wenn sich Dein aktueller Job nicht mehr richtig anfühlt, liegt das selten daran, dass es für Dich nichts Besseres gibt. Meistens liegt es daran, dass Du und die richtige Firma sich einfach noch nicht gefunden haben.",
          "Schreib uns. Vielleicht sind wir diese Woche schon dabei, Dein Match zu finden.",
        ],
      },
    ],
  },
  {
    slug: "lohnjahr-2025-baugewerbe-realitaetscheck",
    title: "2025 war das beste Lohnjahr seit 2009 – zumindest auf dem Papier.",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "22. Juli 2026",
    teaser:
      "Reallohnplus von 1,6 Prozent, der stärkste Anstieg seit 16 Jahren – die Schlagzeilen feiern das historische Lohnjahr. Am Bau kommt davon fast nichts an.",
    intro:
      "2025 war laut Bundesamt für Statistik das beste Lohnjahr der Schweiz seit 2009. Zumindest auf dem Papier.",
    sections: [
      {
        id: "das-historische-lohnjahr",
        title: "Das historische Lohnjahr",
        paragraphs: [
          "Das Bundesamt für Statistik meldet ein Reallohnplus von 1,6 Prozent – der stärkste Anstieg seit 16 Jahren. Die Schlagzeilen feierten das als grosse Erleichterung für alle Arbeitnehmenden.",
          "Für alle. Ausser für Dich, wenn Du am Bau arbeitest.",
        ],
      },
      {
        id: "1-3-statt-3-1-prozent",
        title: "1,3 statt 3,1 Prozent",
        paragraphs: [
          "Während die Löhne in Chemie und Pharma um 3,1 Prozent stiegen, gab es im Baugewerbe gerade mal 1,3 Prozent. Nicht real. Nominal. Vor Teuerung.",
          "Rechnest Du die Inflation raus, bleibt am Bau fast nichts mehr übrig von diesem angeblich historischen Lohnjahr.",
        ],
      },
      {
        id: "der-trick-mit-dem-durchschnitt",
        title: "Der Trick mit dem Durchschnitt",
        paragraphs: [
          "Das ist der Trick an Durchschnittszahlen. Sie klingen gut, weil sie die glücklichen und die vergessenen Branchen einfach zusammenrechnen.",
          "Am Bau wird geschuftet, bei Wind, Kälte und Hitze. Und ausgerechnet dort kommt am wenigsten an.",
        ],
      },
      {
        id: "was-das-fuer-dich-heisst",
        title: "Was das für Dich heisst",
        paragraphs: [
          "Wenn sich Deine letzte Lohnerhöhung nicht nach 1,6 Prozent angefühlt hat, dann täuscht Dich Dein Gefühl nicht.",
          "Der Durchschnitt lügt nicht. Aber er erzählt auch nicht Deine Geschichte.",
        ],
      },
    ],
  },
  {
    slug: "arbeitslosenquote-sinkt-realitaetscheck",
    title: "2,9 Prozent Arbeitslosigkeit – klingt gut. Ist aber keine gute Nachricht.",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "14. Juli 2026",
    teaser:
      "Die Arbeitslosenquote sinkt auf 2,9 Prozent – die Schlagzeile klingt nach Entspannung. Die SECO-Zahlen vom 6. Juli erzählen darunter eine ganz andere Geschichte.",
    intro:
      "Letzte Woche ging eine Zahl durch die Medien: Die Arbeitslosenquote sinkt auf 2,9 Prozent. Klingt nach Entspannung. Ist aber keine.",
    sections: [
      {
        id: "die-schlagzeile-truegt",
        title: "Die Schlagzeile trügt",
        paragraphs: [
          "Wer die SECO-Zahlen vom 6. Juli genauer liest, findet darunter etwas anderes. Gegenüber dem Vorjahr sind heute 10'874 Menschen mehr arbeitslos. Ein Plus von 8,6 Prozent – in einem einzigen Jahr.",
          "Davon steht nichts in der Schlagzeile. Die Schlagzeile zeigt nur die eine Zahl, die gerade gut aussieht.",
        ],
      },
      {
        id: "die-zahl-ueber-die-niemand-redet",
        title: "Die Zahl, über die kaum jemand redet",
        paragraphs: [
          "22'896 Menschen suchen seit über einem Jahr einen Job. Das sind 31,8 Prozent mehr als vor einem Jahr.",
          "Lies das nochmal in Ruhe. Fast ein Drittel mehr Menschen, die sich bewerben und bewerben – und einfach nichts hören.",
        ],
      },
      {
        id: "warum-der-sommer-taeuscht",
        title: "Warum der Sommer täuscht",
        paragraphs: [
          "Der Rückgang im Juni? Saisonbereinigt liegt die Quote unverändert bei 3,1 Prozent. Im Sommer laufen die Baustellen, das drückt die Quote. Im Herbst dreht sich das wieder.",
          "Der Markt ist also nicht plötzlich besser geworden. Er sieht im Sommer nur so aus.",
        ],
      },
      {
        id: "was-das-fuer-dich-heisst",
        title: "Was das für Dich heisst",
        paragraphs: [
          "Der Markt ist nicht schlechter geworden. Aber er ist härter geworden. Rausfallen geht schneller, zurückkommen dauert länger.",
          "Wer wechselt, sollte aus einer Position der Stärke heraus wechseln, nicht aus der Not. Und wer gerade sicher im Job sitzt, hat genau jetzt die beste Verhandlungsposition. Nicht erst dann, wenn es brennt.",
        ],
      },
    ],
  },
  {
    slug: "die-frage-vor-der-arbeitgeber-angst-haben",
    title: "Die eine Frage, vor der Arbeitgeber wirklich Angst haben",
    category: "Markt",
    readTime: "2 Min.",
    publishedAt: "9. Juli 2026",
    teaser:
      "Am Ende eines Gesprächs fragen die meisten nach Ferientagen oder Homeoffice. Es gibt eine Frage, die viel mehr über einen Arbeitgeber verrät – und fast niemand stellt sie.",
    intro:
      "Es gibt eine Frage, vor der Arbeitgeber richtig Angst haben. Und fast niemand stellt sie.",
    sections: [
      {
        id: "die-richtige-frage",
        title: "Die Frage, die wirklich alles zeigt",
        paragraphs: [
          "Am Ende eines Bewerbungsgesprächs fragen die meisten nach Ferientagen oder Homeoffice. Verständlich – aber es verrät Dir wenig.",
          "Die Frage, die wirklich alles zeigt, ist diese: Warum ist diese Stelle frei, und was ist mit der Person davor passiert?",
        ],
      },
      {
        id: "worauf-du-achten-solltest",
        title: "Achte auf das Wie, nicht nur auf das Was",
        paragraphs: [
          "Achte dabei weniger auf die Antwort selbst als darauf, wie sie kommt. Ruhig und ehrlich, inklusive dem, was nicht gut lief? Dann bist Du wahrscheinlich bei einem guten Arbeitgeber.",
          "Ausweichend, hektisch oder mit einem schnellen «die hat einfach nicht gepasst»? Dann weisst Du genug.",
        ],
      },
      {
        id: "du-pruefst-auch",
        title: "Du bewirbst Dich nicht nur – Du prüfst auch",
        paragraphs: [
          "Denn wie eine Firma über die Person redet, die vor Dir gegangen ist, ist ziemlich genau, wie sie eines Tages über Dich reden wird.",
          "Du bewirbst Dich nicht nur. Du prüfst auch. Vergiss das nie.",
        ],
      },
    ],
  },
  {
    slug: "immer-schneller-immer-besser-druck-im-bewerbungsprozess",
    title: "Immer schneller, immer besser, immer erreichbar. Und am Ende reicht es trotzdem nie.",
    category: "Prozess",
    readTime: "3 Min.",
    publishedAt: "7. Juli 2026",
    teaser:
      "Unternehmen, die sich wochenlang nicht melden. Kandidaten, die sich gewissenhaft vorbereiten und trotzdem in einer Endlosschleife aus Gesprächsrunden landen. Warum gute Prozesse nicht durch mehr Druck entstehen.",
    intro:
      "Wir leben in einer Leistungsgesellschaft, die jedes Jahr ein bisschen mehr verlangt. Mehr Tempo, mehr Flexibilität, mehr Perfektion. Auch von Dir, sobald Du Dich bewirbst. Und genau da scheitern heute viele Prozesse.",
    sections: [
      {
        id: "zwei-seiten-ein-problem",
        title: "Zwei Seiten desselben Problems",
        paragraphs: [
          "Auf der einen Seite Firmen, die eine Stelle ausschreiben und sich dann erst Wochen später melden. Bis das erste Gespräch steht, ist der gute Mensch längst weiter – oder innerlich raus.",
          "Auf der anderen Seite Du. Du schaufelst Dir in einem vollen Alltag bewusst Zeit frei, bereitest Dich vor, gibst Dir Mühe. Und im Gespräch steigen die Anforderungen mit jeder Runde. Noch eine Aufgabe, noch ein Termin, noch eine Erwartung. Das ist viel. Und es ist völlig in Ordnung, wenn sich das manchmal nach zu viel anfühlt.",
        ],
      },
      {
        id: "nicht-alleine-durch",
        title: "Du musst da nicht alleine durch",
        paragraphs: [
          "Was wir Dir sagen wollen, ist einfach: Du musst da nicht alleine durch. Bei ScaleZ gehört die Vorbereitung fest zu unserer Dienstleistung. Wir lassen Dich mit keinem Termin allein, sondern gehen mit Dir durch, was Dich erwartet, worauf es ankommt und wie Du im Gespräch zeigst, was in Dir steckt.",
          "Denn ein guter Prozess entsteht nicht durch mehr Druck. Sondern durch bessere Vorbereitung – von beiden Seiten.",
        ],
      },
    ],
  },
  {
    slug: "drei-zeichen-schlechter-arbeitgeber-bewerbungsgespraech",
    title: "Drei Dinge, an denen du einen schlechten Arbeitgeber schon im Bewerbungsgespräch erkennst",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "30. Juni 2026",
    teaser:
      "Keines dieser Warnsignale steht im Inserat – trotzdem sagen sie mehr über den Job als jede Stellenbeschreibung. Drei Dinge, auf die du im nächsten Gespräch achten solltest.",
    intro:
      "Du sitzt im Bewerbungsgespräch, der erste Eindruck ist ganz okay – und trotzdem stimmt irgendetwas nicht. Meistens liegt es an einem dieser drei Dinge.",
    sections: [
      {
        id: "kein-normaler-arbeitstag",
        title: "Niemand kann dir sagen, wie ein normaler Arbeitstag wirklich aussieht",
        paragraphs: [
          "Wenn die Antwort schwammig bleibt, weiss dort selbst keiner so genau, wofür du kommen sollst. Das ist kein Zufall – das ist ein Zeichen. Betriebe, die wissen, was sie wollen, können es auch erklären.",
        ],
      },
      {
        id: "beim-lohn-wird-gedruckst",
        title: "Beim Lohn wird gedruckst",
        paragraphs: [
          "Wer beim Geld ausweicht, weicht später auch bei Ferien, Überstunden und Versprechen aus. Das Muster ist immer dasselbe. Wer auf Augenhöhe eingestellt, redet auch auf Augenhöhe über Geld.",
        ],
      },
      {
        id: "team-bleibt-unsichtbar",
        title: "Du lernst dein künftiges Team nicht kennen",
        paragraphs: [
          "Gute Betriebe zeigen dir, mit wem du arbeitest. Schlechte verstecken es. Wenn du nach dem Gespräch immer noch nicht weisst, wer neben dir sitzen wird, frag dich warum.",
          "Keine dieser Sachen steht im Inserat. Trotzdem sagen sie dir mehr über den Job als jede Stellenbeschreibung. Du musst nicht den erstbesten Job nehmen. Du darfst auswählen. Gerade jetzt.",
        ],
      },
    ],
  },
  {
    slug: "realitaetscheck-baulohn-schweiz",
    title: "Kleiner Realitätscheck für alle am Bau 👷",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "26. Juni 2026",
    teaser:
      "Der Medianlohn im Schweizer Baugewerbe liegt 400 Franken unter dem nationalen Median – jeden Monat. Was das bedeutet und warum der Wechsel fast immer der grösste Lohnhebel ist.",
    intro:
      "Laut Bundesamt für Statistik liegt der Schweizer Medianlohn bei 7024 Franken brutto im Monat für eine Vollzeitstelle. Das Baugewerbe liegt bei 6616 Franken. Das sind 400 Franken weniger – und das jeden Monat.",
    sections: [
      {
        id: "die-zahl",
        title: "400 Franken. Jeden Monat.",
        paragraphs: [
          "Das klingt vielleicht nicht dramatisch. Aber 400 Franken pro Monat sind 4800 Franken im Jahr. Über fünf Jahre sind das fast 24'000 Franken. Geld, das andere Branchen einfach so auf dem Tisch haben.",
          "Der Abstand ist nicht riesig – aber er ist real. Und er summiert sich.",
        ],
      },
      {
        id: "kein-naturgesetz",
        title: "Das ist kein Naturgesetz",
        paragraphs: [
          "Der Medianlohn ist ein Durchschnittswert. Er sagt nichts darüber aus, was du persönlich verdienen kannst. Innerhalb der Baubranche ist die Spanne enorm: zwischen Regionen, zwischen Betrieben, zwischen Rollen. Wer weiss, wo er steht, hat eine ganz andere Ausgangslage.",
          "Das ist kein Schicksal, das ist ein Verhandlungsthema.",
        ],
      },
      {
        id: "der-hebel",
        title: "Der grösste Hebel heisst Wechsel",
        paragraphs: [
          "Wer auf eine interne Lohnerhöhung wartet, wartet oft lange. Wer den Markt kennt und bereit ist, den nächsten Schritt zu machen, sieht meistens viel schneller eine Veränderung auf dem Lohnzettel. Das ist keine Theorie – das sehen wir jeden Tag.",
          "Wenn du wissen willst, wo dein Lohn in deinem Bereich wirklich steht, schreib uns. Wir sehen die aktuellen Zahlen – und wir reden direkt.",
        ],
      },
    ],
  },
  {
    slug: "lohn-nach-vereinbarung",
    title: "«Lohn nach Vereinbarung» – und dann wundert man sich",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "25. Juni 2026",
    teaser:
      "Fünf Jahre Erfahrung, drei Sprachen, Teamplayer – und ganz am Ende: Lohn nach Vereinbarung. Warum schlechte Stelleninserate die besten Kandidaten kosten.",
    intro:
      "Schau Dir mal ein durchschnittliches Stelleninserat in der Schweiz an. Fünf Jahre Erfahrung, drei Sprachen, Teamplayer, belastbar, flexibel. Und ganz am Ende steht dann: Lohn nach Vereinbarung. Übersetzt heisst das: Wir wollen alles, sagen aber nicht, was wir zahlen.",
    sections: [
      {
        id: "das-inserat",
        title: "Das Inserat, das schon beim Lesen anstrengt",
        paragraphs: [
          "Kein Wunder, dass sich kaum jemand meldet. Die guten Leute haben längst einen Job. Sie haben keine Lust, sich für ein Inserat zu bewerben, das schon beim Lesen anstrengend ist. Sie scrollen weiter – oder sie kommen gar nicht erst auf die Idee zu suchen, weil sie niemand direkt anspricht.",
          "Wer heute jemanden will, muss konkret werden. Was macht man wirklich den ganzen Tag? Was verdient man? Und warum sollte man ausgerechnet hier anfangen?",
        ],
      },
      {
        id: "die-luecke",
        title: "«Lohn nach Vereinbarung» ist kein Geheimnis – es ist ein Signal",
        paragraphs: [
          "Unternehmen, die den Lohn nicht nennen, senden damit eine klare Botschaft: Wir verhandeln gern zu unseren Gunsten. Qualifizierte Kandidaten lesen das genau so. Sie bewerben sich lieber dort, wo man ihnen auf Augenhöhe begegnet.",
          "Wer Transparenz scheut, verliert die Kandidaten, die Optionen haben – also genau die, die man eigentlich will.",
        ],
      },
      {
        id: "was-funktioniert",
        title: "Was heute wirklich funktioniert",
        paragraphs: [
          "Konkrete Angaben. Ein ehrliches Bild des Alltags. Ein Lohnband, das zeigt, dass man es ernst meint. Das reicht schon, um aus der Masse herauszustechen – weil die Messlatte so tief liegt.",
          "Alles andere ist Zeitverschwendung. Für beide Seiten. Und genau deshalb suchen wir bei ScaleZ nicht über Inserate – wir sprechen direkt mit den Leuten, die wirklich passen könnten.",
        ],
      },
    ],
  },
  {
    slug: "benzin-wird-scho-wieder-tueurer",
    title: "«Benzin wird scho wieder tüürer!» ⛽",
    category: "Markt",
    readTime: "3 Min.",
    publishedAt: "16. Mai 2026",
    teaser:
      "Der Schweizer Markt für Bauwesen und Engineering dreht sich rasend schnell – qualifizierte Fachkräfte haben traumhafte Optionen, während Firmen händeringend nach guten Dossiers suchen.",
    intro:
      "Ehrlich gesagt beschäftigt uns gerade ein ganz anderes Thema als der Benzinpreis. Der Schweizer Markt für Bauwesen und Engineering dreht sich momentan rasend schnell – mit grossen Chancen auf beiden Seiten.",
    sections: [
      {
        id: "marktlage",
        title: "Zwei Welten, ein Markt",
        paragraphs: [
          "Für qualifizierte Fachkräfte bieten sich fantastische Optionen. Der nächste Karriereschritt ist greifbar nah. Auf der anderen Seite verzweifeln unzählige Zürcher Firmen beinahe. Gute Dossiers fehlen schlichtweg. Endlose Besetzungszeiten kosten unnötig viel Geld und rauben wertvolle Nerven.",
        ],
      },
      {
        id: "das-paradox",
        title: "Das verborgene Potenzial",
        paragraphs: [
          "Wir tauschen uns täglich mit hervorragenden Leuten aus. Diese Talente sind oft absolut bereit für eine Luftveränderung. Proaktiv suchen sie jedoch fast nie nach neuen Stellen. Zudem kontaktieren oft die völlig falschen Betriebe diese wertvollen Kandidaten.",
          "Da mues me sich nöd wundere wänn nüt passiert.",
        ],
      },
      {
        id: "scalez-ansatz",
        title: "Qualität statt Masse",
        paragraphs: [
          "Genau hier setzen wir mit ScaleZ den Hebel an. Blindes Verschicken von Lebensläufen gibt es bei uns nicht. Bei uns zählt ausschliesslich echte Qualität: Wir bauen tragfähige Beziehungen auf, verstehen den lokalen Markt im Detail, machen verborgene Chancen sofort sichtbar und verbinden grossartige Menschen zielgerichtet mit optimalen Arbeitgebern.",
          "Mit ScaleZ bauen wir das Fundament für modernes Recruiting im Bereich Construction und Engineering.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getJobPosting(slug: string) {
  return jobPostings.find((job) => job.slug === slug);
}

// ─────────────────────────────────────────────────────────────
// TEMPLATES – Einfach kopieren, ausfüllen und in das jeweilige
// Array (jobPostings / blogPosts) einfügen.
// ─────────────────────────────────────────────────────────────

/*
JOB-TEMPLATE – Pflichtfelder:
  slug          → URL-Slug, z.B. "cfo-zuerich" (nur lowercase, Bindestriche)
  title         → Jobtitel inkl. (m/w/d), z.B. "CFO (m/w/d)"
  region        → z.B. "Kanton Zürich" / "Schweizweit"
  employmentType→ z.B. "Festanstellung, 100%" (Format beibehalten – wird für
                  Google Jobs geparst: "Festanstellung, NN%" / "Festanstellung, NN–NN%")
  focus         → Branche · Ort, z.B. "Finanz · Zürich"
  teaser        → 1-2 Sätze Einleitung (erscheint auf der Übersichtsseite)
  compensation  → z.B. "CHF 120'000 - 150'000 / Jahr" oder "Nach Vereinbarung"
                  (Format beibehalten – wird für Google Jobs geparst)
  startDate     → z.B. "Ab sofort" / "Q3 2026"
  tasks         → 3-5 Stichpunkte (Aufgaben)
  requirements  → 3-5 Stichpunkte (Anforderungen)
  note          → z.B. "Diskrete Besetzung · Alle Angaben vertraulich"
  datePosted    → PFLICHT: Publikationsdatum ISO-Format, z.B. "2026-07-09" (= heute)

Optionale Felder (empfohlen für Google Jobs):
  validThrough    → Bewerbungsfrist ISO-Format, z.B. "2026-12-31"; weglassen wenn offen
  addressLocality → Ort, z.B. "Zürich"
  addressRegion   → Kantonskürzel, z.B. "ZH"
  addressCountry  → nur wenn nicht Schweiz, z.B. "DE" (Default: "CH")
  benefits        → optional, Stichpunkte (Vorteile), erscheint als dritte Spalte auf
                    der Detailseite; weglassen, wenn keine Angaben vorliegen
  closingNote     → optional, Absätze (string[]), erscheinen am Ende der Detailseite;
                    nur für Einzelfälle, weglassen im Normalfall

{
  slug: "",
  title: "",
  region: "",
  employmentType: "",
  focus: "",
  teaser: "",
  compensation: "",
  startDate: "",
  tasks: [
    "",
    "",
    "",
  ],
  requirements: [
    "",
    "",
    "",
  ],
  benefits: [
    "",
    "",
    "",
  ],
  note: "Diskrete Besetzung · Alle Angaben vertraulich",
  datePosted: "",
  addressLocality: "",
  addressRegion: "",
},
*/

/*
BLOG-TEMPLATE – Pflichtfelder:
  slug        → URL-Slug, z.B. "wie-ein-gutes-briefing-aussieht"
  title       → Artikeltitel
  category    → z.B. "Direct Search" / "Prozess" / "Markt"
  readTime    → z.B. "5 Min."
  publishedAt → z.B. "29. April 2026"
  teaser      → 1-2 Sätze (erscheint auf der Übersichtsseite)
  intro       → Einleitungsabsatz (1-3 Sätze, kein Titel)
  sections    → Array von Abschnitten; je Abschnitt:
      id          → Anker-ID (lowercase, Bindestriche)
      title       → Zwischentitel
      paragraphs  → Array mit 1-3 Absätzen

{
  slug: "",
  title: "",
  category: "",
  readTime: "",
  publishedAt: "",
  teaser: "",
  intro: "",
  sections: [
    {
      id: "",
      title: "",
      paragraphs: [
        "",
        "",
      ],
    },
    {
      id: "",
      title: "",
      paragraphs: [
        "",
      ],
    },
  ],
},
*/
