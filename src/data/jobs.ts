export interface Job {
  id: string;
  /** Full-page link to the job advertisement (static HTML page, not an app route) */
  href: string;
  title: { de: string; en: string };
  location: { de: string; en: string };
  employmentType: { de: string; en: string };
  startDate: { de: string; en: string };
  summary: { de: string; en: string };
}

/**
 * Current job advertisements shown on /karriere.
 * Add a further entry to this list to publish another job ad.
 */
export const jobs: Job[] = [
  {
    id: "architekt-frankfurt",
    href: "/stellenangebot-architekt-frankfurt",
    title: {
      de: "Architektin / Architekt (m/w/d)",
      en: "Architect (m/f/d)",
    },
    location: {
      de: "Frankfurt am Main",
      en: "Frankfurt am Main",
    },
    employmentType: {
      de: "Voll- oder Teilzeit",
      en: "Full-time or part-time",
    },
    startDate: {
      de: "Eintritt nach Rücksprache",
      en: "Start date by arrangement",
    },
    summary: {
      de: "Sie bearbeiten Wohnungsbau- und Umbauprojekte in den Leistungsphasen 1 bis 9 der HOAI, mit Schwerpunkt auf Entwurf, Genehmigung und Ausführungsplanung.",
      en: "You will work on residential construction and conversion projects in service phases 1 to 9 of the HOAI, with a focus on design, building permit and construction documentation.",
    },
  },
];
