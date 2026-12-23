import { useEffect } from "react";
import { Icon } from "./icon";
import { CONTACT } from "../lib/contact";
import { content, Language } from "../lib/i18n";
import { openCookieSettings } from "../lib/analytics";

export type LegalModalType = "impressum" | "datenschutz" | "barrierefreiheit" | "widerruf" | null;

interface LegalModalProps {
  type: LegalModalType;
  language?: Language;
  onClose: () => void;
}

export function LegalModal({ type, language = "de", onClose }: LegalModalProps) {
  const lt = content[language].legalShared;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (type) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-white text-zinc-900 w-full max-w-3xl max-h-[88vh] rounded-3xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden animate-scaleUp"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#DC2626]">
              {lt.modalBadge}
            </span>
            <h3 className="font-sans text-2xl font-bold text-zinc-900 mt-0.5">
              {lt.modalTitles[type]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-10 rounded-full bg-zinc-200/80 hover:bg-zinc-300 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
            aria-label={lt.closeAria}
          >
            <Icon name="xmark" className="text-lg" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-zinc-700 leading-relaxed font-light">
          {type === "impressum" && (
            <>
              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.ddgHeading}
                </h4>
                <p>
                  <strong>{CONTACT.legalName}</strong><br />
                  {lt.ownerLabel}: {CONTACT.founder}<br />
                  {lt.ownerRole}<br />
                  {CONTACT.primaryAddress.street}<br />
                  {CONTACT.primaryAddress.city}<br />
                  {lt.countryLabel}
                </p>
                <p className="mt-2 text-zinc-600">
                  {lt.branchOfficeLabel}: {CONTACT.branchAddress.full}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.contactHeading}
                </h4>
                <p>
                  {lt.phoneFrankfurtLabel}: {CONTACT.phoneFrankfurt}<br />
                  {lt.phoneRoedermarkLabel}: {CONTACT.phoneRoedermark}<br />
                  E-Mail: <a href={`mailto:${CONTACT.email}`} className="text-[#DC2626] underline font-medium">{CONTACT.email}</a><br />
                  Web: <a href="https://shams-consult.de" target="_blank" rel="noopener noreferrer" className="text-[#DC2626] underline font-medium">https://shams-consult.de</a>
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.chamberHeading}
                </h4>
                <p>
                  {lt.profTitleLabel}: <strong>{lt.profTitleValue}</strong> ({lt.profTitleAwarded}).<br />
                  {lt.competentChamberLabel}: <strong>Architekten- und Stadtplanerkammer Hessen (AKH)</strong><br />
                  Bierstadter Straße 2, 65189 Wiesbaden<br />
                  <strong>{lt.akhMemberPrefix}: 21886</strong>
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.regulationsHeading}
                </h4>
                <p>
                  {lt.regulationsIntroModal}
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Hessisches Architekten- und Stadtplanergesetz (HASG)</li>
                  <li>Berufsordnung der Architekten- und Stadtplanerkammer Hessen</li>
                  <li>Honorarordnung für Architekten und Ingenieure (HOAI)</li>
                </ul>
                <p className="mt-2 text-zinc-600">
                  {lt.regulationsInspect}{" "}
                  <a href="https://www.akh.de" target="_blank" rel="noopener noreferrer" className="text-[#DC2626] underline font-medium">
                    www.akh.de
                  </a>
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.insuranceHeading}
                </h4>
                <p>
                  {lt.insuranceText}
                </p>
              </div>
            </>
          )}

          {type === "datenschutz" && (
            <>
              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy1Heading}
                </h4>
                <p>
                  {lt.privacy1Text}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy2Heading}
                </h4>
                <p>
                  <strong>{CONTACT.legalName}</strong><br />
                  {lt.ownerLabel}: {CONTACT.founder}<br />
                  {CONTACT.primaryAddress.full}<br />
                  E-Mail: <a href={`mailto:${CONTACT.email}`} className="text-[#DC2626] underline font-medium">{CONTACT.email}</a>
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy3Heading}
                </h4>
                <p>
                  {lt.privacy3Text}
                </p>
                <p className="mt-2">
                  {lt.privacy3InquiryText}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy4Heading}
                </h4>
                <p>
                  {lt.privacy4Text}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy5Heading}
                </h4>
                <p>
                  {lt.privacy5TextModal}
                </p>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openCookieSettings();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Icon name="shield-check" className="text-[#DC2626]" />
                    <span>{lt.adjustCookiesBtn}</span>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy6Heading}
                </h4>
                <p>{lt.privacy6P1}</p>
                <p className="mt-1">{lt.privacy6P2}</p>
                <p className="mt-1 text-zinc-500">{lt.privacy6P3}</p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacyEmbedHeading}
                </h4>
                <p>{lt.privacyEmbedText}</p>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.privacy7Heading}
                </h4>
                <p>{lt.privacy7Text}</p>
              </div>
            </>
          )}

          {type === "barrierefreiheit" && (
            <>
              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.accessibilityHeading}
                </h4>
                <p>{lt.accessibilityP1}</p>
                <p className="mt-2 text-zinc-600">{lt.accessibilityP2}</p>
              </div>
            </>
          )}

          {type === "widerruf" && (
            <>
              <div>
                <h4 className="font-bold text-zinc-900 text-base mb-1">
                  {lt.withdrawalHeading}
                </h4>
                <p>{lt.withdrawalP1}</p>
                <p className="mt-2 text-zinc-600">
                  {lt.withdrawalP2Prefix}
                  {CONTACT.legalName}, {CONTACT.primaryAddress.full}, {lt.countryLabel}
                  {lt.withdrawalP2Middle}
                  {CONTACT.email}
                  {lt.withdrawalP2Suffix}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-zinc-100 bg-zinc-50/70 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            {lt.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
