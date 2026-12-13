// Alle Inhalte der Seite an einer Stelle. Fakten stammen aus docs/source-content.md,
// docs/reviews.md und dem Briefing. Offene Punkte sind mit [TODO] markiert.

export const firma = {
  name: "Pflege daHEIM GmbH",
  kurz: "Pflege daHEIM",
  inhaberin: "Kathrin Rulfs",
  strasse: "Bangsteder Kirchstraße 12",
  plz: "26632",
  ort: "Ihlow",
  ortsteil: "Ihlowerfehn",
  telefon: "04929 909900",
  telefonHref: "tel:+494929909900",
  fax: "04929 909901",
  email: "kontakt@pflegedienst-daheim.de",
  buero: "Montag bis Freitag, 8:30 bis 12:30 Uhr",
  rufbereitschaft: "24-Stunden-Rufbereitschaft",
  gebiet: ["Ihlow", "Aurich", "Großefehn"],
  googleUrl: "https://www.google.com/maps/place/?q=place_id:ChIJvfDVrxdEtkcRdNE7EJR-wNg",
  geo: { lat: 53.4036503, lng: 7.4335101 },
  url: "https://pflege-daheim.vercel.app", // [TODO: echte Domain nach Umzug]
};

export const nav = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/karriere", label: "Karriere" },
  { href: "/kontakt", label: "Kontakt" },
];

export type Leistung = {
  id: string;
  titel: string;
  kurz: string;
  punkte: string[];
  hinweis?: string;
  neu?: boolean; // Text nicht von der alten Seite, Kundin prüft
};

export const leistungen: Leistung[] = [
  {
    id: "grundpflege",
    titel: "Grundpflege",
    kurz: "Körperpflege, Anziehen, Mahlzeiten und Mobilisation.",
    punkte: [
      "Körperpflege",
      "Unterstützung beim An- und Auskleiden",
      "Unterstützung bei den Mahlzeiten",
      "Durchführung von Prophylaxen, Betten und Lagern",
      "Mobilisation",
    ],
  },
  {
    id: "behandlungspflege",
    titel: "Behandlungspflege",
    kurz: "Wunden, Spritzen und Medikamente nach ärztlicher Anordnung.",
    punkte: [
      "Wundversorgung",
      "Injektionen",
      "Überwachung Infusionstherapie",
      "Medikamentengabe",
      "Sonden- und Stomapflege",
      "Blutzucker- und Blutdruckkontrollen",
    ],
    hinweis: "Entsprechend ärztlicher Anordnung.",
  },
  {
    id: "verhinderungspflege",
    titel: "Verhinderungspflege",
    kurz: "Wir springen ein, wenn pflegende Angehörige eine Pause brauchen.",
    punkte: [
      "Vertretung bei Urlaub, Krankheit oder einer Auszeit der pflegenden Angehörigen",
      "Abrechnung über die Pflegekasse, wir beraten Sie zum Antrag",
    ],
    neu: true,
  },
  {
    id: "beratungsbesuch",
    titel: "Beratungsbesuch nach § 37.3",
    kurz: "Der vorgeschriebene Besuch für alle, die Pflegegeld beziehen.",
    punkte: [
      "Beratung zu Hause zur Pflegesituation",
      "Tipps zur Entlastung und zu Hilfsmitteln",
      "Nachweis für die Pflegekasse",
    ],
    neu: true,
  },
  {
    id: "palliativpflege",
    titel: "Palliativpflege",
    kurz: "Begleitung Schwerstkranker und ihrer Familien in der letzten Lebensphase.",
    punkte: [
      "Betreuung Schwerstkranker",
      "Individuelle Begleitung in der letzten Lebensphase",
      "Auf Wunsch Kontakt zu Seelsorge, Sozialarbeit und der örtlichen Hospizgruppe",
    ],
  },
  {
    id: "alltag",
    titel: "Hilfen im Alltag",
    kurz: "Haushalt, Beratung und Entlastung rund um die Pflege.",
    punkte: [
      "Hauswirtschaftliche Tätigkeiten",
      "Beratung und Anleitung pflegender Angehöriger",
      "Beratung rund um die Pflegeversicherung",
      "Beratung bei Hilfsmitteleinsatz",
      "Beratung bei der Umgestaltung der Wohnung",
      "Betreuungs- und Entlastungsleistungen",
    ],
  },
];

export const schwerpunkte = [
  "Betreuung Schwerstkranker",
  "Individuelle Begleitung in der letzten Lebensphase",
  "Palliative Pflege",
  "Krankenhausnachsorge",
  "Urlaubspflege",
];

export const vermittlung = ["Essen auf Rädern", "Hausnotruf", "Fußpflege"];

export const belege = [
  "Vertragspartner der Kranken- und Pflegekassen",
  "Jede Mitarbeiterin ist Fachkraft für Wundversorgung",
  "Versorgung auch am Wochenende, an Feiertagen und nachts",
];

export const ablauf = [
  { titel: "Sie rufen an", text: "Schildern Sie uns Ihre Lage, gern auch als Angehörige." },
  { titel: "Wir lernen uns kennen", text: "Bei Ihnen zu Hause, in Ruhe und ohne Zeitdruck." }, // [TODO: Ablauf Erstbesuch mit Kundin bestätigen]
  { titel: "Wir planen gemeinsam", text: "Ihre Gewohnheiten und Wünsche gehören in den Pflegeplan." },
  { titel: "Die Pflege beginnt", text: "Wir kommen zu den vereinbarten Zeiten, auch am Wochenende und an Feiertagen." },
];

export const grundsaetze = [
  {
    titel: "Würde zuerst",
    text: "Jeder Mensch hat das Recht, in Würde zu leben und zu sterben.",
  },
  {
    titel: "Gast in Ihrem Zuhause",
    text: "Wir stellen uns auf Ihr Zuhause ein, nicht umgekehrt.",
  },
  {
    titel: "Gemeinsam planen",
    text: "Ihre Gewohnheiten gehören in die Pflegeplanung.",
  },
  {
    titel: "Vertraute Gesichter",
    text: "Kontinuität in der Pflege gibt Sicherheit.",
  },
];

export type Stelle = {
  id: string;
  titel: string;
  kurz: string;
  aufgaben: string[];
  profil: string[];
};

export const stellen: Stelle[] = [
  {
    id: "pflegefachkraft",
    titel: "Pflegefachkraft (m/w/d)",
    kurz: "Grund- und Behandlungspflege bei unseren Patientinnen und Patienten zu Hause.",
    aufgaben: ["Grund- und Behandlungspflege", "Pflegeplanung und Dokumentation", "Beratung von Angehörigen"],
    profil: ["Examen als Pflegefachkraft", "[TODO: Stunden, Führerschein]"],
  },
  {
    id: "pflegeassistenz",
    titel: "Pflegeassistenz (m/w/d)",
    kurz: "Unterstützung in der Grundpflege und im Alltag unserer Patienten.",
    aufgaben: ["Grundpflege", "Hilfen im Alltag", "Zusammenarbeit mit den Pflegefachkräften"],
    profil: ["[TODO: Qualifikation]", "[TODO: Stunden, Führerschein]"],
  },
  {
    id: "pflegefachkraft-palliativ",
    titel: "Pflegefachkraft Palliativ (m/w/d)",
    kurz: "Pflege und Begleitung Schwerstkranker und ihrer Familien.",
    aufgaben: ["Palliative Pflege zu Hause", "Begleitung in der letzten Lebensphase", "Abstimmung mit Ärzten und Hospiz"],
    profil: ["Examen als Pflegefachkraft", "[TODO: Palliative Care nötig?]"],
  },
];

// Nur Belegbares aus dem Pflegekonzept (Mitarbeiter, Innerbetriebliche Kommunikation).
export const vorteile = [
  { titel: "Schulung Wundversorgung", text: "Jede Mitarbeiterin wird zur Fachkraft für Wundversorgung geschult." },
  { titel: "Regelmäßige Teamgespräche", text: "Partnerschaftlicher Umgang und Vertrauen zwischen Leitung und Team." },
  { titel: "Kurze Wege", text: "Klare Abläufe und kurze Wege zur Pflegedienstleitung." },
];
// [TODO: weitere Vorteile von der Kundin, z. B. Dienstwagen, Arbeitszeiten, Zuschläge]

export type Bewertung = { auszug: string; name: string; datum: string; sterne: number };

// Wörtliche Auszüge aus docs/reviews.md (nur Leerzeichen bereinigt).
export const bewertungen: Bewertung[] = [
  {
    auszug: "Eine wirklich hervorragende und auch individuelle Betreuung incl der Angehörigen.",
    name: "Claudia S.",
    datum: "April 2024",
    sterne: 5,
  },
  {
    auszug: "Diesen Pflegedienst kann man nur empfehlen. Ein super Team, immer freundlich und kompetent.",
    name: "Hans W.",
    datum: "Juni 2026",
    sterne: 5,
  },
  {
    auszug: "Ein super Team kann ich nur empfehlen alle Mitarbeiter und die Chefin einfach top",
    name: "bero m.",
    datum: "Mai 2022",
    sterne: 5,
  },
];
export const bewertungSchnitt = { wert: "4,0", anzahl: 4 };

export const fotos = {
  team: { src: "/img/team.jpg", w: 956, h: 378, alt: "Das Team von Pflege daHEIM in roter Dienstkleidung vor dem Büro in Ihlowerfehn" },
  dienstwagen: { src: "/img/dienstwagen.jpg", w: 900, h: 270, alt: "Roter Dienstwagen von Pflege daHEIM an einer Landstraße" },
  landschaft: { src: "/img/landschaft.jpg", w: 900, h: 270, alt: "Ostfriesische Landschaft mit Windmühle und Gewässer" },
  haende: { src: "/img/haende-rock.jpg", w: 1280, h: 850, alt: "Hände einer älteren Frau auf einem rot gestreiften Rock" }, // [TODO: Foto ersetzen, Platzhalter]
  haendeHalten: { src: "/img/haende-halten.jpg", w: 1920, h: 1277, alt: "Eine ältere Hand hält eine jüngere Hand" }, // [TODO: Foto ersetzen, Platzhalter]
};

export const bildnachweis = [
  { text: "Jumphoto2000, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Wrinkled_Time.jpg" },
  { text: "Levi Clancy, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Holding_my_grandmother%27s_hand_when_she_was_87_and_I_was_27.jpg" },
];
