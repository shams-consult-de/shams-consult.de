/** Projektanfrage: gemeinsame Namen und Helfer für Formular, Leiste und Broschüren-Einblendung. */

export const INQUIRY_MODAL_EVENT = "open-inquiry-modal";
export const INQUIRY_MODAL_ID = "project-inquiry-modal";
export const INQUIRY_SECTION_ID = "projekt-anfragen";
export const CURRENT_PROJECT_SECTION_ID = "current-project";
/** Wird ausgelöst, sobald ein 3D-Modell gestartet wurde. */
export const MODEL_STARTED_EVENT = "project-model-started";

export const INQUIRY_MESSAGE_MAX = 1000;
export const INQUIRY_NAME_MAX = 100;

export const INQUIRY_INTENTS = ["neubau", "umbau", "offen"] as const;
export type InquiryIntent = (typeof INQUIRY_INTENTS)[number];

export const INQUIRY_SUPPORT = ["idee", "recht", "planung", "expose", "alles"] as const;
export type InquirySupport = (typeof INQUIRY_SUPPORT)[number];

export interface InquiryModalDetail {
  /** Zentral gepflegter Name des Projekts, von dem aus angefragt wurde. */
  origin?: string;
}

export function openInquiryModal(origin?: string): void {
  window.dispatchEvent(
    new CustomEvent<InquiryModalDetail>(INQUIRY_MODAL_EVENT, { detail: { origin } })
  );
}

export function isInquiryModalOpen(): boolean {
  return document.getElementById(INQUIRY_MODAL_ID) !== null;
}

/** Direktlink: jede Seite mit ?anfrage öffnet das Formular. */
export function urlRequestsInquiry(): boolean {
  try {
    return new URLSearchParams(window.location.search).has("anfrage");
  } catch {
    return false;
  }
}

/** Seite wurde gezielt für die Projekte oder die Anfrage aufgerufen: keine Broschüren-Einblendung. */
export function urlTargetsInquiryArea(): boolean {
  try {
    const hash = window.location.hash.replace(/^#/, "");
    return (
      urlRequestsInquiry() ||
      hash === CURRENT_PROJECT_SECTION_ID ||
      hash === INQUIRY_SECTION_ID
    );
  } catch {
    return false;
  }
}
