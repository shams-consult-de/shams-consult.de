import { content, Language } from "../lib/i18n";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface B2BPartnersPageProps {
  language: Language;
  onBack: () => void;
  onBookConsultation: () => void;
  onSelectProject?: (projectId: string) => void;
}

export function B2BPartnersPage({
  language,
  onBack,
  onBookConsultation,
  onSelectProject,
}: B2BPartnersPageProps) {
  const bt = content[language].b2bPartnersPage;

  return (
    <article className="min-h-screen bg-white text-zinc-900 pt-28 pb-24 relative overflow-hidden">
      {/* Background Architectural Watermark */}
      <div
        className="absolute right-0 top-32 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Back Navigation (Fitts's Law compliant) */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <span>←</span>
            <span>{bt.backToHome}</span>
          </button>

          <span className="text-xs font-mono text-zinc-400">
            Shams Consult · {bt.brandTag}
          </span>
        </div>

        {/* Hero Section */}
        <header className="space-y-6">
          <div className="inline-block">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#DC2626]">
              {bt.heroEyebrow}
            </span>
          </div>

          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.12]">
            {bt.heroTitleBefore}{" "}
            <span className="text-[#DC2626]">{bt.heroTitleHighlight}</span>{" "}
            {bt.heroTitleAfter}
          </h1>

          <p className="max-w-3xl text-lg sm:text-xl text-zinc-600 font-light leading-relaxed">
            {bt.heroSubtitle}
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-zinc-600 font-medium">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {bt.badgeAkh}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              {bt.badgeDegrees}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 border border-zinc-200">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              {bt.badgeHoai}
            </span>
          </div>
        </header>

        {/* Metrics Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bt.metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 shadow-sm flex flex-col justify-between hover:border-red-200 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#DC2626] font-mono tracking-tight">
                {m.value}
              </div>
              <div className="mt-3">
                <div className="font-bold text-sm sm:text-base text-zinc-950">{m.label}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{m.sub}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Section 1: The B2B Advantage (Flyer 1 Knowledge) */}
        <section className="rounded-3xl bg-zinc-950 text-white p-8 sm:p-12 space-y-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              {bt.advantageBadge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight">
              {bt.advantageHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {bt.advantages.map((adv, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 text-[#DC2626] flex items-center justify-center font-bold font-mono">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-lg text-white">{adv.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Flagship Infrastructure Project - Rechenzentrum Bebra & F&P Immobau */}
        <section className="rounded-3xl bg-white border border-zinc-200 p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-100 pb-6">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
                {bt.flagshipBadge}
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight">
                {bt.flagshipTitle}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 font-light leading-relaxed">
                {bt.flagshipDesc}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3 bg-zinc-50 border border-zinc-200 px-4 py-2.5 rounded-2xl">
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                  {bt.projectPartnerLabel}
                </span>
                <a
                  href="https://fup-immobau.de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-zinc-900 hover:text-[#DC2626] transition-colors inline-flex items-center gap-1"
                >
                  <span>F&P Immobau</span>
                  <span className="text-zinc-400">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual: Real Satellite Location Map */}
            <div className="lg:col-span-5 relative group rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-900 shadow-sm aspect-[4/3] sm:aspect-[16/10] lg:aspect-square">
              <img
                src="/images/projects/rechenzentrum-bebra.jpg"
                alt={bt.aerialAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600/90 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span>📍</span>
                  <span>Bebra · Industriegebiet West</span>
                </div>
                <div className="text-[11px] text-zinc-300 font-mono">
                  {bt.siteBadge}
                </div>
              </div>
            </div>

            {/* Technical Highlights & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {bt.specs.map((spec, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
                    <div className="text-xs font-mono font-bold text-[#DC2626] uppercase">
                      {spec.label}
                    </div>
                    <div className="text-sm font-bold text-zinc-900">{spec.value}</div>
                    <div className="text-xs text-zinc-500">{spec.sub}</div>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onSelectProject) {
                      onSelectProject("rechenzentrum-bebra");
                    } else if (typeof window !== "undefined") {
                      window.location.href = "/project/rechenzentrum-bebra";
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  <span>{bt.viewDossier}</span>
                  <span>→</span>
                </button>

                <a
                  href="https://fup-immobau.de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-zinc-300 text-zinc-800 hover:text-[#DC2626] hover:border-zinc-400 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>{bt.visitPartner}</span>
                  <span className="text-zinc-400">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Vorher-Nachher Transformation Showcase */}
        <section className="space-y-6 pt-4">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              {bt.beforeAfterBadge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {bt.beforeAfterHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 font-light leading-relaxed">
              {bt.beforeAfterDesc}
            </p>
          </div>

          <BeforeAfterSlider language={language} />
        </section>

        {/* Section 3: HOAI Leistungsphasen 1–8 Bau-Story (Flyer 3 Knowledge) */}
        <section className="space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              {bt.lifecycleBadge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {bt.lifecycleHeading}
            </h2>
            <p className="text-base text-zinc-600 max-w-3xl">
              {bt.lifecycleDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bt.lifecycleSteps.map((phase, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#DC2626]">
                    <span>PHASE {phase.step}</span>
                    <span className="px-2 py-0.5 rounded bg-red-50 text-[#DC2626] border border-red-200">
                      {phase.lp}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-zinc-950 mt-4 leading-snug">
                    {phase.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-2.5 leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Baustellen & Portfolio Galerie (Flyer 4 Knowledge) */}
        <section className="space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              {bt.siteVisitsBadge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {bt.siteVisitsHeading}
            </h2>
            <p className="text-base text-zinc-600 max-w-3xl">
              {bt.siteVisitsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bt.gallery.map((img, idx) => (
              <div
                key={idx}
                className="group rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-50 shadow-sm flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-1.5 flex-1 flex flex-col justify-between">
                  <h3 className="font-bold text-base text-zinc-950 group-hover:text-[#DC2626] transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">{img.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Download Hub for All 3 DIN-Lang PDF Flyers */}
        <section className="rounded-3xl bg-zinc-50 border border-zinc-200 p-8 sm:p-12 space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              {bt.downloadBadge}
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {bt.downloadHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-3xl">
              {bt.downloadDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {bt.flyers.map((flyer) => (
              <div
                key={flyer.id}
                className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm flex flex-col justify-between hover:border-red-300 transition-colors"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block">
                    {flyer.format}
                  </span>
                  <h3 className="font-bold text-lg text-zinc-950">{flyer.title}</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">{flyer.subtitle}</p>
                </div>

                <div className="pt-5 mt-4 border-t border-zinc-100 flex items-center justify-between">
                  <a
                    href={flyer.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] px-4 py-2.5 rounded-lg transition-colors cursor-pointer shadow-sm"
                  >
                    <span>🖨️</span>
                    <span>{bt.generatePdf}</span>
                  </a>
                  <span className="text-[11px] font-mono text-zinc-400">PDF · On-Demand</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Direct Consultation Call-to-Action */}
        <section className="rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white p-8 sm:p-12 space-y-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-block">
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#DC2626]">
                {bt.ctaBadge}
              </span>
            </div>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-tight">
              {bt.ctaHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              {bt.ctaDesc}
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-all cursor-pointer shadow-lg hover:shadow-red-600/30"
            >
              <span>{bt.ctaButton}</span>
              <span>→</span>
            </button>
            <a
              href="tel:+4961062664400"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 transition-colors"
            >
              <span>☎</span>
              <span>+49 6106 2664400</span>
            </a>
          </div>
        </section>
      </div>

      {/* Science-Backed Mobile Sticky Action Bar (Bottom Thumb Zone) */}
      <div className="fixed bottom-4 inset-x-4 z-40 sm:hidden">
        <div className="flex items-center gap-2 bg-zinc-950/95 backdrop-blur-md p-2 rounded-2xl border border-zinc-800 shadow-2xl">
          <a
            href="tel:+4961062664400"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider border border-zinc-700"
          >
            <span>☎</span>
            <span>{bt.mobileCall}</span>
          </a>
          <button
            type="button"
            onClick={onBookConsultation}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#DC2626] text-white text-xs font-bold uppercase tracking-wider shadow-md"
          >
            <span>{bt.mobileConsult}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </article>
  );
}
