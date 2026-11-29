import { Project } from "../data/projects";
import { content, Language, Translations } from "../lib/i18n";
import { getLocalizedPath } from "../lib/i18nRouting";
import { Icon } from "./icon";

interface ProjectDetailProps {
  project: Project;
  t: Translations["projectDetail"];
  language: Language;
  onBack: () => void;
  onBookConsultation: () => void;
}


function renderTextWithLinks(text: string) {
  const parts = text.split(/(\[.*?\]\(.*?\)|\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (!part) return null;
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const [, label, url] = linkMatch;
      const isExternal = url.startsWith("http");
      return (
        <a
          key={i}
          href={url}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener" : undefined}
          className="text-[#DC2626] font-semibold hover:underline"
        >
          {label}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-zinc-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}


export function ProjectDetail({
  project,
  t,
  language,
  onBack,
  onBookConsultation,
}: ProjectDetailProps) {
  return (
    <article className="min-h-screen bg-[#FFFFFF] text-zinc-900 pt-28 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <span>←</span>
            <span>{t.backToProjects}</span>
          </button>

          <span className="text-xs font-mono text-zinc-400">
            Shams Consult · {project.categoryLabel[language]}
          </span>
        </div>

        {/* Project Header */}
        <div className="space-y-4">
          <div className="inline-block">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#DC2626]">
              {project.categoryLabel[language]}
            </span>
          </div>

          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.12]">
            {project.title[language]}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 font-light leading-relaxed">
            {project.subtitle[language]}
          </p>

          {/* Quick Facts Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs mt-4">
            <div>
              <span className="text-zinc-400 uppercase tracking-wider block text-[10px] font-bold">
                {t.locationLabel}
              </span>
              <span className="font-semibold text-zinc-900 mt-1 block">
                {project.location[language]}
              </span>
            </div>

            <div>
              <span className="text-zinc-400 uppercase tracking-wider block text-[10px] font-bold">
                {t.clientLabel}
              </span>
              <span className="font-semibold text-zinc-900 mt-1 block">
                {project.client[language]}
              </span>
              {project.partnerLogo && (
                <div className="mt-2.5 pt-2 border-t border-zinc-200/80 flex items-center gap-2">
                  <img
                    src="/logo.png"
                    alt="Shams Consult"
                    className="h-5 sm:h-6 w-auto object-contain"
                  />
                  <span className="text-zinc-400 font-semibold text-xs">×</span>
                  <a
                    href={project.partnerUrl || "https://www.fcn-systemrohbau.de"}
                    target="_blank"
                    rel="noopener"
                    className="inline-block group"
                    title="F. C. Nüdling Fertigteiltechnik (FCN Systemrohbau)"
                  >
                    <img
                      src={project.partnerLogo}
                      alt="FCN Systemrohbau"
                      className="h-5 sm:h-6 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </a>
                </div>
              )}
            </div>

            {project.legalBasis && (
              <div>
                <span className="text-zinc-400 uppercase tracking-wider block text-[10px] font-bold">
                  {t.legalBasisLabel}
                </span>
                <span className="font-semibold text-zinc-900 mt-1 block font-mono text-[11px]">
                  {project.legalBasis}
                </span>
              </div>
            )}

            {project.year && (
              <div>
                <span className="text-zinc-400 uppercase tracking-wider block text-[10px] font-bold">
                  {t.yearLabel}
                </span>
                <span className="font-semibold text-zinc-900 mt-1 block font-mono">
                  {project.year}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Featured Project Image */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border border-zinc-200 bg-zinc-100">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Project Overview */}
        <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-sans text-xl font-bold text-zinc-950">
              {t.scopeLabel}
            </h2>
            {project.partnerLogo && (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-zinc-200 shadow-2xs shrink-0">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                  {content[language].projectDetailExtra.partnershipLabel}
                </span>
                <span className="text-zinc-300">|</span>
                <img
                  src="/logo.png"
                  alt="Shams Consult"
                  className="h-5 sm:h-6 w-auto object-contain"
                />
                <span className="text-zinc-400 font-semibold text-xs">×</span>
                <a
                  href={project.partnerUrl || "https://www.fcn-systemrohbau.de"}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 group"
                  title="F. C. Nüdling Fertigteiltechnik (FCN Systemrohbau)"
                >
                  <img
                    src={project.partnerLogo}
                    alt="FCN Systemrohbau"
                    className="h-5 sm:h-6 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                  <span className="text-zinc-400 text-xs group-hover:text-[#DC2626]">↗</span>
                </a>
              </div>
            )}
          </div>
          <p className="font-sans text-sm sm:text-base text-zinc-700 font-light leading-relaxed">
            {renderTextWithLinks(project.overview[language])}
          </p>
        </div>

        {/* Key Highlights Section */}
        {project.keyFacts && project.keyFacts[language].length > 0 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] block">
              {t.highlightsTitle}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.keyFacts[language].map((fact, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-zinc-200 shadow-2xs"
                >
                  <span className="h-5 w-5 rounded-full bg-red-100 text-[#DC2626] flex items-center justify-center text-xs shrink-0 font-bold mt-0.5">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-800 font-light">
                    {fact}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deep Dive: Challenge, Objective, Concept, Outcome */}
        <div className="space-y-8 pt-4">
          {project.challenge && (
            <section className="space-y-2">
              <h3 className="font-sans text-lg font-bold text-zinc-950">
                {t.challengeTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed">
                {project.challenge[language]}
              </p>
            </section>
          )}

          {project.concept && (
            <section className="space-y-2">
              <h3 className="font-sans text-lg font-bold text-zinc-950">
                {t.conceptTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed">
                {project.concept[language]}
              </p>
            </section>
          )}

          {project.outcome && (
            <section className="space-y-2">
              <h3 className="font-sans text-lg font-bold text-zinc-950">
                {t.outcomeTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed">
                {project.outcome[language]}
              </p>
            </section>
          )}
        </div>

        {/* On-Site Construction & Technical Photo Documentation Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-6 pt-2">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] block">
                {content[language].projectDetailExtra.constructionBadge}
              </span>
              <h3 className="font-sans text-xl font-bold text-zinc-950">
                {content[language].projectDetailExtra.constructionHeading}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-50 rounded-2xl border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                    <img
                      src={item.image}
                      alt={item.title[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-zinc-950/80 text-white text-[10px] font-mono">
                      Phase 0{idx + 1}
                    </div>
                  </div>

                  <div className="p-5 space-y-1.5 bg-white">
                    <h4 className="font-sans text-sm font-bold text-zinc-950 group-hover:text-[#DC2626] transition-colors">
                      {item.title[language]}
                    </h4>
                    <p className="text-xs text-zinc-600 font-light leading-relaxed">
                      {item.desc[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Press / Blog Reference Card */}
        {(project.externalReferenceUrl || project.blogSlug) && (
          <section className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#DC2626]">
                {content[language].projectDetailExtra.pressBadge}
              </span>
              <h4 className="font-sans text-base font-bold text-zinc-950">
                {project.externalReferenceTitle
                  ? project.externalReferenceTitle[language]
                  : content[language].projectDetailExtra.fallbackRefTitle}
              </h4>
              <p className="text-xs text-zinc-600 font-light">
                {content[language].projectDetailExtra.fallbackRefDesc}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.blogSlug && (
                <a
                  href={getLocalizedPath(`/blog/${project.blogSlug}`, language)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                >
                  <span>{content[language].projectDetailExtra.readArticle}</span>
                  <span>→</span>
                </a>
              )}
              {project.externalReferenceUrl && (
                <a
                  href={project.externalReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-900 border border-zinc-200 text-xs font-bold transition-all shadow-xs"
                >
                  <span>{content[language].projectDetailExtra.pressArticle}</span>
                  <span>↗</span>
                </a>
              )}
            </div>
          </section>
        )}

        {/* Official Statutory Documents */}
        {project.documents && project.documents.length > 0 && (
          <section className="p-6 rounded-2xl bg-zinc-900 text-white space-y-4 shadow-xl">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#DC2626] block">
                {t.officialDocsTitle}
              </span>
              <h3 className="font-sans text-base font-bold text-white">
                {t.bindingNotice}
              </h3>
            </div>

            <div className="space-y-2 pt-2">
              {project.documents.map((doc, idx) => (
                <a
                  key={idx}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Icon name="file-lines" className="text-xl text-[#DC2626]" />
                    <span className="text-xs text-zinc-200 group-hover:text-white font-medium">
                      {doc.title}
                    </span>
                  </div>
                  {doc.size && (
                    <span className="text-[10px] font-mono text-zinc-400">
                      {doc.size}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Consultation CTA */}
        <section className="p-8 sm:p-10 rounded-2xl bg-zinc-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-white/10">
          <div className="space-y-2 text-left">
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-white">
              {t.inquiryHeading}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              {t.inquirySub}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={onBookConsultation}
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-lg cursor-pointer text-center"
            >
              {t.inquiryButton}
            </button>
            <button
              type="button"
              onClick={onBack}
              className="bg-white/10 hover:bg-white/20 text-zinc-200 px-5 py-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center"
            >
              {t.allProjectsButton}
            </button>
          </div>
        </section>
      </div>
    </article>
  );
}
