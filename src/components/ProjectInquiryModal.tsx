import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT } from "../lib/contact";
import { content, Language } from "../lib/i18n";
import { getLocalizedPath } from "../lib/i18nRouting";
import {
  INQUIRY_INTENTS,
  INQUIRY_MESSAGE_MAX,
  INQUIRY_MODAL_EVENT,
  INQUIRY_MODAL_ID,
  INQUIRY_NAME_MAX,
  INQUIRY_SUPPORT,
  InquiryIntent,
  InquiryModalDetail,
  InquirySupport,
  urlRequestsInquiry,
} from "../lib/inquiry";
import { isValidEmail, isValidPhone } from "../lib/validation";
import { sendProjectInquiry } from "../services/emailService";
import { Icon } from "./icon";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled])';

type Status = "idle" | "sending" | "success" | "error";

const inputClass = (hasError: boolean) =>
  `w-full px-3.5 py-3 rounded-xl bg-zinc-900/90 border ${
    hasError ? "border-red-500" : "border-white/15 focus:border-red-500"
  } text-white text-sm placeholder-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 transition-colors`;

const choiceClass = (selected: boolean) =>
  `min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 ${
    selected
      ? "border-red-500 bg-red-600/25 text-white"
      : "border-white/15 bg-zinc-900/90 text-zinc-200 hover:border-white/40"
  }`;

/** Anfrageformular für Bauträger und Projektentwickler. Öffnet per Event oder Direktlink ?anfrage. */
export function ProjectInquiryModal({ language = "de" }: { language?: Language }) {
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState<string | undefined>(undefined);
  const [intent, setIntent] = useState<InquiryIntent | null>(null);
  const [support, setSupport] = useState<InquirySupport[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const sendingRef = useRef(false);

  const t = content[language].projectInquiry.modal;
  const lm = content[language].leadMagnetModal;
  // Die Mail geht an das Büro: Auswahl dort immer auf Deutsch
  const mailText = content.de.projectInquiry.modal;

  const open = useCallback((nextOrigin?: string) => {
    const focused = document.activeElement;
    returnFocusRef.current = focused instanceof HTMLElement && focused !== document.body ? focused : null;
    setOrigin(nextOrigin);
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setPhoneError("");
    setEmailError("");
    if (status === "success") {
      // Nach erfolgreichem Versand mit leerem Formular neu beginnen
      setIntent(null);
      setSupport([]);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setOrigin(undefined);
    }
    if (status !== "sending") setStatus("idle");
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target && document.contains(target)) target.focus();
  }, [status]);

  // Direktlink: jede Seite mit ?anfrage öffnet das Formular
  useEffect(() => {
    if (urlRequestsInquiry()) open();
  }, [open]);

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const detail = (event as CustomEvent<InquiryModalDetail | undefined>).detail;
      open(detail?.origin);
    };
    window.addEventListener(INQUIRY_MODAL_EVENT, handleOpenEvent);
    return () => window.removeEventListener(INQUIRY_MODAL_EVENT, handleOpenEvent);
  }, [open]);

  // Hintergrund nicht scrollen, ESC schließt, Fokus bleibt im Dialog
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (!dialog.contains(current) || current === titleRef.current) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const toggleSupport = (key: InquirySupport) => {
    setSupport((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendingRef.current) return;

    let nextPhoneError = "";
    let nextEmailError = "";
    if (!phone.trim()) nextPhoneError = t.phoneRequired;
    else if (!isValidPhone(phone)) nextPhoneError = lm.invalidPhone;
    if (!email.trim()) nextEmailError = t.emailRequired;
    else if (!isValidEmail(email)) nextEmailError = lm.invalidEmail;

    setPhoneError(nextPhoneError);
    setEmailError(nextEmailError);
    if (nextPhoneError) {
      phoneRef.current?.focus();
      return;
    }
    if (nextEmailError) {
      emailRef.current?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    try {
      const result = await sendProjectInquiry({
        email,
        phone,
        intent: intent ? mailText.intentOptions[intent] : undefined,
        support: INQUIRY_SUPPORT.filter((key) => support.includes(key)).map(
          (key) => mailText.supportOptions[key]
        ),
        name: name.trim().slice(0, INQUIRY_NAME_MAX) || undefined,
        message: message.trim().slice(0, INQUIRY_MESSAGE_MAX) || undefined,
        origin,
        honeypot: honeypot || undefined,
      });
      setStatus(result.success ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  };

  if (!isOpen) return null;

  const sending = status === "sending";

  return (
    <div
      id={INQUIRY_MODAL_ID}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-zinc-950/95 border-t sm:border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label={t.closeAria}
          className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
        >
          <Icon name="xmark" className="text-base" />
        </button>

        <div className="pr-10">
          <h3
            id="inquiry-modal-title"
            ref={titleRef}
            tabIndex={-1}
            className="font-sans text-xl sm:text-2xl font-extrabold text-white leading-tight focus:outline-none"
          >
            {t.title}
          </h3>
          {origin && status !== "success" && (
            <p className="mt-2 inline-flex items-center gap-2 text-xs text-zinc-300">
              <Icon name="cube" className="text-red-400" />
              {origin}
            </p>
          )}
        </div>

        {status === "success" ? (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            className="p-6 rounded-2xl bg-zinc-900/80 text-center space-y-4 border border-emerald-500/40 shadow-xl focus:outline-none"
          >
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold"
            >
              ✓
            </div>
            <p className="font-sans font-semibold text-white text-sm sm:text-base">{t.success}</p>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-[44px] items-center px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.closeButton}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
            <p className="text-xs text-zinc-300">{t.requiredNote}</p>

            {/* Honeypot gegen automatisierte Einsendungen */}
            <div
              className="opacity-0 absolute top-0 left-0 h-0 w-0 -z-10 pointer-events-none overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="inquiry-website-ghost">Website URL (leave blank)</label>
              <input
                id="inquiry-website-ghost"
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div role="group" aria-labelledby="inquiry-intent-label">
              <p id="inquiry-intent-label" className="mb-1.5 text-xs font-medium text-zinc-200">
                {t.intentLabel} <span className="font-light text-zinc-400">{t.optional}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_INTENTS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={intent === key}
                    onClick={() => setIntent((current) => (current === key ? null : key))}
                    className={choiceClass(intent === key)}
                  >
                    {t.intentOptions[key]}
                  </button>
                ))}
              </div>
            </div>

            <div role="group" aria-labelledby="inquiry-support-label">
              <p id="inquiry-support-label" className="mb-1.5 text-xs font-medium text-zinc-200">
                {t.supportLabel}{" "}
                <span className="font-light text-zinc-400">
                  {t.optional} {t.supportHint}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_SUPPORT.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={support.includes(key)}
                    onClick={() => toggleSupport(key)}
                    className={choiceClass(support.includes(key))}
                  >
                    {t.supportOptions[key]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-name-input" className="mb-1 block text-xs font-medium text-zinc-200">
                {t.nameLabel} <span className="font-light text-zinc-400">{t.optional}</span>
              </label>
              <input
                id="inquiry-name-input"
                type="text"
                autoComplete="name"
                maxLength={INQUIRY_NAME_MAX}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass(false)}
              />
            </div>

            <div>
              <label htmlFor="inquiry-phone-input" className="mb-1 block text-xs font-medium text-zinc-200">
                {t.phoneLabel}
              </label>
              <input
                id="inquiry-phone-input"
                ref={phoneRef}
                type="tel"
                autoComplete="tel"
                required
                maxLength={30}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError("");
                }}
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? "inquiry-phone-error" : undefined}
                placeholder={t.phonePlaceholder}
                className={inputClass(Boolean(phoneError))}
              />
              {phoneError && (
                <p id="inquiry-phone-error" className="mt-1 text-xs text-red-400">
                  {phoneError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inquiry-email-input" className="mb-1 block text-xs font-medium text-zinc-200">
                {t.emailLabel}
              </label>
              <input
                id="inquiry-email-input"
                ref={emailRef}
                type="email"
                autoComplete="email"
                required
                maxLength={255}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "inquiry-email-error" : undefined}
                placeholder={t.emailPlaceholder}
                className={inputClass(Boolean(emailError))}
              />
              {emailError && (
                <p id="inquiry-email-error" className="mt-1 text-xs text-red-400">
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inquiry-message-input" className="mb-1 block text-xs font-medium text-zinc-200">
                {t.messageLabel} <span className="font-light text-zinc-400">{t.optional}</span>
              </label>
              <textarea
                id="inquiry-message-input"
                rows={3}
                maxLength={INQUIRY_MESSAGE_MAX}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-describedby="inquiry-message-counter"
                className={`${inputClass(false)} resize-y`}
              />
              <p id="inquiry-message-counter" className="mt-1 text-right text-[11px] text-zinc-400">
                {message.length} / {INQUIRY_MESSAGE_MAX} {t.messageCounter}
              </p>
            </div>

            {status === "error" && (
              <p role="alert" className="rounded-xl border border-red-500/40 bg-red-950/40 p-3 text-xs sm:text-sm text-red-100">
                {t.errorBefore}
                <a href={`mailto:${CONTACT.email}`} className="font-semibold text-white underline">
                  {CONTACT.email}
                </a>
                {t.errorAfter}
              </p>
            )}

            <p className="text-xs text-zinc-300">
              {t.privacyBefore}
              <a
                href={getLocalizedPath("/datenschutz", language)}
                target="_blank"
                rel="noopener"
                className="font-semibold text-white underline"
              >
                {t.privacyLink}
                <span className="sr-only"> {t.newTab}</span>
              </a>
              {t.privacyAfter}
            </p>

            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="w-full flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.98] text-white font-bold py-3.5 px-4 rounded-xl text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all disabled:opacity-50 cursor-pointer min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Icon name="paper-plane" className="text-sm" />
              <span>{sending ? t.sending : t.submit}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
