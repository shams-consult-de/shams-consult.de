import { Translations } from "../lib/i18n";
import { ArchitecturalHeroBackground } from "./ArchitecturalHeroBackground";

interface HeroProps {
  t: Translations["hero"];
  onBookConsultation?: () => void;
  onNavigateProjects?: () => void;
  onNavigateFounder?: () => void;
}

export function Hero({
  t,
  onBookConsultation,
  onNavigateProjects,
  onNavigateFounder,
}: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-white text-zinc-900 border-b border-zinc-200 overflow-hidden">
      {/* Architectural Line Art & Skyline Background */}
      <ArchitecturalHeroBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (7 cols): Main Value Proposition & Complete Philosophy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">
            {/* Main Headline: Unified semantic H1 including targeted service triad & philosophy statement */}
            <h1 className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                {t.eyebrow}
              </span>
              <span className="block font-sans text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-zinc-950 uppercase leading-[1.18]">
                <span>{t.titlePart1} </span>
                <span className="text-[#DC2626] block sm:inline">{t.titleHighlight}</span>
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base text-zinc-700 font-light leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            {/* Answer-First Architectural Definition Strip */}
            <aside
              aria-label={t.definitionLabel}
              className="max-w-2xl rounded-xl bg-zinc-50/80 border border-zinc-200/80 border-l-4 border-l-[#DC2626] p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#DC2626]">
                  {t.definitionLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {t.definitionFacts.map((fact) => (
                    <span
                      key={fact.label}
                      className="text-[10px] font-semibold text-zinc-700 bg-white border border-zinc-200 px-2 py-0.5 rounded-full"
                    >
                      {fact.value}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-800 leading-relaxed font-normal">
                {t.definitionText}
              </p>
            </aside>

            {/* Dual CTAs Above The Fold */}
            <div className="flex flex-wrap items-center gap-4 pt-2 sm:pt-3">
              <button
                type="button"
                onClick={onBookConsultation}
                className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-md text-center cursor-pointer"
              >
                {t.bookConsultation}
              </button>

              <button
                type="button"
                onClick={onNavigateProjects}
                className="bg-transparent border border-zinc-900 hover:border-[#DC2626] text-zinc-900 hover:text-[#DC2626] px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all text-center cursor-pointer"
              >
                {t.viewProjects}
              </button>
            </div>
          </div>

          {/* Center/Right Column (5 cols): Centered Portrait with Architectural Crimson Accent & Founder Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center pt-2 lg:pt-0 relative">
            <div
              onClick={onNavigateFounder}
              className="group relative z-10 w-full max-w-sm flex flex-col items-center justify-center cursor-pointer block"
              title={t.founderStoryCta}
            >
              {/* Majeed Shams Portrait */}
              <div className="relative flex justify-center">
                <picture className="contents">
                  <source srcSet="/images/team/majeed-shams-authentic.webp" type="image/webp" />
                  <img
                    src="/images/team/majeed-shams-authentic.png"
                    alt="Dipl.-Ing. Majeed Shams"
                    className="w-auto h-auto max-h-[280px] sm:max-h-[360px] lg:max-h-[430px] object-contain group-hover:scale-102 transition-transform duration-500 relative z-10"
                    width="440"
                    height="660"
                    loading="eager"
                    fetchPriority="high"
                  />
                </picture>
              </div>

              {/* Bottom Caption: Clickable Founder Title Badge with Explicit Story CTA */}
              <div className="w-full sm:w-auto mt-2 sm:mt-3 z-20 bg-white/95 group-hover:bg-white backdrop-blur-xs px-5 py-3.5 rounded-xl border border-zinc-200 group-hover:border-zinc-400 shadow-md group-hover:shadow-xl transition-all duration-300 flex items-center justify-between gap-3 mx-auto">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-9 bg-[#DC2626] rounded-full shrink-0" />
                  <div className="text-left space-y-0.5">
                    <h2 className="text-xs font-bold text-zinc-950 group-hover:text-[#DC2626] transition-colors tracking-wide leading-tight">
                      {t.founderName}
                    </h2>
                    <p className="text-[10px] sm:text-[11px] text-zinc-600 font-normal leading-tight">
                      {t.founderTitle} · {t.founderRole}
                    </p>
                    <p className="text-[10px] font-bold text-[#DC2626] group-hover:underline flex items-center gap-1 pt-0.5">
                      <span>{t.founderStoryCta}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
