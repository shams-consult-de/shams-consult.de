import { CONTACT } from "../lib/contact";
import { content, Language } from "../lib/i18n";
import { Icon } from "./icon";
import { openCookieSettings } from "../lib/analytics";

export type LegalPageType = "impressum" | "datenschutz" | "barrierefreiheit" | "widerruf";

interface LegalPageProps {
  type: LegalPageType;
  language?: Language;
  onNavigateHome: () => void;
}

export function LegalPage({ type, language = "de", onNavigateHome }: LegalPageProps) {
  const lt = content[language].legalShared;

  return (
    <article className="min-h-screen bg-[#0C0D0E] text-white pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-white transition-colors"
          >
            {lt.breadcrumbHome}
          </a>
          <span>/</span>
          <span className="text-zinc-200 font-medium">
            {lt.titles[type]}
          </span>
        </nav>

        {/* Page Header */}
        <header className="space-y-3 border-b border-white/10 pb-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#DC2626]">
            <Icon name="shield-check" />
            <span>{lt.modalBadge}</span>
          </span>

          <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {lt.titles[type]}
          </h1>

          <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-2xl">
            {lt.pageSubtitle}
          </p>
        </header>

        {/* Legal Content Container */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed font-light shadow-2xl">
          {type === "impressum" && (
            <>
              <section className="space-y-2">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.ddgHeading}
                </h2>
                <p>
                  <strong className="text-white font-semibold">{CONTACT.legalName}</strong><br />
                  {lt.ownerLabel}: {CONTACT.founder}<br />
                  {lt.ownerRole}<br />
                  {CONTACT.primaryAddress.street}<br />
                  {CONTACT.primaryAddress.city}<br />
                  {lt.countryLabel}
                </p>
                <p className="text-zinc-400 pt-1">
                  {lt.branchOfficeLabel}: {CONTACT.branchAddress.full}
                </p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.contactHeading}
                </h2>
                <p>
                  {lt.phoneFrankfurtLabel}: {CONTACT.phoneFrankfurt}<br />
                  {lt.phoneRoedermarkLabel}: {CONTACT.phoneRoedermark}<br />
                  E-Mail: <a href={`mailto:${CONTACT.email}`} className="text-[#DC2626] underline font-medium">{CONTACT.email}</a><br />
                  Web: <a href="https://shams-consult.de" target="_blank" rel="noopener noreferrer" className="text-[#DC2626] underline font-medium">https://shams-consult.de</a>
                </p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.chamberHeading}
                </h2>
                <p>
                  {lt.profTitleLabel}: <strong className="text-white font-semibold">{lt.profTitleValue}</strong> ({lt.profTitleAwarded}).<br />
                  {lt.competentChamberPageLabel}: <strong className="text-white font-semibold">Architekten- und Stadtplanerkammer Hessen (AKH)</strong><br />
                  Bierstadter Straße 2, 65189 Wiesbaden<br />
                  <strong className="text-white font-semibold">{lt.akhMemberPrefix}: 21886</strong>
                </p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.regulationsHeading}
                </h2>
                <p>
                  {lt.regulationsIntroPage}
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-zinc-400">
                  <li>Hessisches Architekten- und Stadtplanergesetz (HASG)</li>
                  <li>Berufsordnung der Architekten- und Stadtplanerkammer Hessen</li>
                  <li>Honorarordnung für Architekten und Ingenieure (HOAI)</li>
                </ul>
                <p className="pt-1 text-zinc-400">
                  {lt.regulationsInspect}{" "}
                  <a href="https://www.akh.de" target="_blank" rel="noopener noreferrer" className="text-[#DC2626] underline font-medium">
                    www.akh.de
                  </a>
                </p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.insuranceHeading}
                </h2>
                <p>
                  {lt.insuranceText}
                </p>
              </section>
            </>
          )}

          {type === "datenschutz" && (
            <>
              <section className="space-y-2">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy1Heading}
                </h2>
                <p>{lt.privacy1Text}</p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy2Heading}
                </h2>
                <p>
                  <strong className="text-white font-semibold">{CONTACT.legalName}</strong><br />
                  {lt.ownerLabel}: {CONTACT.founder}<br />
                  {CONTACT.primaryAddress.full}<br />
                  E-Mail: <a href={`mailto:${CONTACT.email}`} className="text-[#DC2626] underline font-medium">{CONTACT.email}</a>
                </p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy3Heading}
                </h2>
                <p>{lt.privacy3Text}</p>
                <p>{lt.privacy3InquiryText}</p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy4Heading}
                </h2>
                <p>{lt.privacy4Text}</p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy5Heading}
                </h2>
                <p>{lt.privacy5TextPage}</p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openCookieSettings()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Icon name="shield-check" className="text-[#DC2626]" />
                    <span>{lt.adjustCookiesBtn}</span>
                  </button>
                </div>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy6Heading}
                </h2>
                <p>{lt.privacy6P1}</p>
                <p>{lt.privacy6P2}</p>
                <p className="text-zinc-400">{lt.privacy6P3}</p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacyEmbedHeading}
                </h2>
                <p>{lt.privacyEmbedText}</p>
              </section>

              <section className="space-y-2 border-t border-white/5 pt-6">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.privacy7Heading}
                </h2>
                <p>{lt.privacy7Text}</p>
              </section>
            </>
          )}

          {type === "barrierefreiheit" && (
            <>
              <section className="space-y-2">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.accessibilityHeading}
                </h2>
                <p>{lt.accessibilityP1}</p>
                <p className="text-zinc-400 pt-2">{lt.accessibilityP2}</p>
              </section>
            </>
          )}

          {type === "widerruf" && (
            <>
              <section className="space-y-2">
                <h2 className="font-bold text-white text-base sm:text-lg">
                  {lt.withdrawalHeading}
                </h2>
                <p>{lt.withdrawalP1}</p>
                <p className="text-zinc-400 pt-2">
                  {lt.withdrawalP2Prefix}
                  {CONTACT.legalName}, {CONTACT.primaryAddress.full}, {lt.countryLabel}
                  {lt.withdrawalP2Middle}
                  {CONTACT.email}
                  {lt.withdrawalP2Suffix}
                </p>
              </section>
            </>
          )}
        </div>

        {/* Bottom Back CTA */}
        <div className="pt-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>←</span>
            <span>{lt.breadcrumbHome}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
