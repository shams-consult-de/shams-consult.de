import { envConfig } from "../config/env";

export interface LeadCapturePayload {
  email: string;
  phone?: string;
  fullName?: string;
  projectType?: string;
  description?: string;
  honeypot?: string;
}

export interface LeadCaptureResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Dispatch lead details to the centralized email service using public client ID authentication.
 * The server strictly locks recipient routing; no recipient email is transmitted from the static client.
 */
export async function sendLeadNotification(
  payload: LeadCapturePayload
): Promise<LeadCaptureResponse> {
  const mailApiUrl = envConfig.mailApiUrl;
  const clientId = envConfig.mailClientId;

  try {
    const response = await fetch(mailApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": clientId,
      },
      body: JSON.stringify({
        clientId,
        fullName: payload.fullName || "Broschüren-Interessent (Website)",
        email: payload.email,
        phone: payload.phone?.trim() || "Nicht angegeben",
        brochureDownload: true,
        projectType:
          payload.projectType ||
          "Broschüren-Download 2026 (Architektur & Stadtplanung)",
        description: [
          `Neuer Interessent für das offizielle Architektur-Portfolio 2026`,
          `E-Mail: ${payload.email}`,
          `Telefon: ${payload.phone?.trim() || "Nicht angegeben"}`,
          payload.description ? `Zusatzinformation: ${payload.description}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        // Anti-bot honeypot / ghost input fields checked by the server
        website_url: payload.honeypot || undefined,
        honeypot: payload.honeypot || undefined,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.warn("Mail dispatch notice:", data);
      return { success: false, error: data?.error || "Lead dispatch failed" };
    }

    return { success: true, message: "Lead captured successfully" };
  } catch (error: unknown) {
    console.warn("Non-blocking lead dispatch error:", error);
    return { success: false, error: "Network error during lead dispatch" };
  }
}

export interface ProjectInquiryPayload {
  email: string;
  phone: string;
  /** Vorhaben in Klartext, z. B. "Neu bauen". */
  intent?: string;
  /** Gewünschte Unterstützung in Klartext. */
  support?: string[];
  name?: string;
  message?: string;
  /** Projekt, von dem aus angefragt wurde, z. B. "Dieburger Straße 70". */
  origin?: string;
  honeypot?: string;
}

const NOT_SPECIFIED = "Nicht angegeben";
const INQUIRY_TIMEOUT_MS = 20000;

/** Kampagnen-Parameter aus der aufgerufenen Adresse, falls vorhanden. */
function readUtmLines(): string[] {
  try {
    const params = new URLSearchParams(window.location.search);
    return ["utm_source", "utm_campaign"]
      .map((key) => {
        const value = params.get(key)?.trim().slice(0, 100);
        return value ? `${key}: ${value}` : "";
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * Projektanfrage von der Homepage. Nutzt denselben Endpunkt und dieselbe Client-ID wie die Broschüre.
 * Meldet nur dann Erfolg, wenn der Maildienst den Versand bestätigt hat.
 */
export async function sendProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<LeadCaptureResponse> {
  const mailApiUrl = envConfig.mailApiUrl;
  const clientId = envConfig.mailClientId;

  const intent = payload.intent?.trim() || NOT_SPECIFIED;
  const name = payload.name?.trim() || NOT_SPECIFIED;
  const phone = payload.phone.trim();
  const email = payload.email.trim();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), INQUIRY_TIMEOUT_MS);

  try {
    const response = await fetch(mailApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": clientId,
      },
      signal: controller.signal,
      body: JSON.stringify({
        clientId,
        fullName: payload.name?.trim() || "Projektanfrage (Website)",
        email,
        phone,
        brochureDownload: false,
        projectType: `Projektanfrage Homepage: ${intent}`,
        description: [
          "Neue Projektanfrage über die Homepage",
          `Vorhaben: ${intent}`,
          `Unterstützung: ${payload.support?.length ? payload.support.join(", ") : NOT_SPECIFIED}`,
          `Name: ${name}`,
          `Telefon: ${phone}`,
          `E-Mail: ${email}`,
          `Nachricht: ${payload.message?.trim() || NOT_SPECIFIED}`,
          payload.origin ? `Ausgangspunkt: ${payload.origin}` : "",
          ...readUtmLines(),
        ]
          .filter(Boolean)
          .join("\n"),
        website_url: payload.honeypot || undefined,
        honeypot: payload.honeypot || undefined,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.success === false) {
      console.warn("Project inquiry dispatch failed with status", response.status);
      return { success: false, error: data?.error || "Inquiry dispatch failed" };
    }

    return { success: true, message: "Inquiry sent successfully" };
  } catch {
    console.warn("Project inquiry dispatch error");
    return { success: false, error: "Network error during inquiry dispatch" };
  } finally {
    clearTimeout(timeout);
  }
}
