import { useState, useEffect } from "react";
import { content, Language } from "../lib/i18n";
import { getLocalizedPath } from "../lib/i18nRouting";
import { comparisonTopics, ComparisonTopic } from "../data/comparisons";
import { CONTACT } from "../lib/contact";
import { Icon } from "./icon";

interface ComparisonPageProps {
  initialTopicId?: string;
  language: Language;
  onNavigateHome: () => void;
  onBookConsultation: () => void;
  onNavigateTopic?: (slug: string) => void;
}

export function ComparisonPage({
  initialTopicId,
  language,
  onNavigateHome,
  onBookConsultation,
  onNavigateTopic,
}: ComparisonPageProps) {
  const ct = content[language].comparisonPage;

  // Find initial topic or default to first
  const defaultTopic =
    comparisonTopics.find((t) => t.id === initialTopicId || t.slug === initialTopicId) ||
    comparisonTopics[0];

  const [activeTopic, setActiveTopic] = useState<ComparisonTopic>(defaultTopic);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const next =
      comparisonTopics.find((t) => t.id === initialTopicId || t.slug === initialTopicId) ||
      comparisonTopics[0];
    setActiveTopic(next);
    setOpenFaqIndex(0);
  }, [initialTopicId]);

  const handleSelectTopic = (topic: ComparisonTopic) => {
    setActiveTopic(topic);
    setOpenFaqIndex(0);
    if (onNavigateTopic) {
      onNavigateTopic(topic.slug);
    } else {
      window.history.pushState({}, "", `/vergleich/${topic.slug}`);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* 1. Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="pt-24 pb-3 border-b border-zinc-100 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center space-x-2 text-xs text-zinc-500 font-medium">
            <li>
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-zinc-950 transition-colors cursor-pointer"
              >
                {ct.breadcrumbHome}
              </button>
            </li>
            <li aria-hidden="true" className="text-zinc-400">/</li>
            <li>
              <span className="text-zinc-500">
                {ct.breadcrumbCategory}
              </span>
            </li>
            <li aria-hidden="true" className="text-zinc-400">/</li>
            <li>
              <span className="text-zinc-950 font-semibold">
                {activeTopic.badge[language] ?? activeTopic.badge.de}
              </span>
            </li>
          </ol>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <header className="relative pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-zinc-200 bg-gradient-to-b from-zinc-50 to-white overflow-hidden">
        {/* Subtle Architectural Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#18181b_1px,transparent_1px)] [background-size:24px_24px]"
          aria-hidden="true"
        />


        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5 text-left">
            {/* Eyebrow */}
            <div className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626] bg-red-50 border border-red-200/60 px-3 py-1 rounded-full">
              <span>{activeTopic.badge[language] ?? activeTopic.badge.de}</span>
            </div>

            {/* H1 */}
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.15]">
              {activeTopic.title[language] ?? activeTopic.title.de}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-zinc-700 font-light leading-relaxed max-w-3xl">
              {activeTopic.subtitle[language] ?? activeTopic.subtitle.de}
            </p>

            {/* Answer-First Quick-Answer Card */}
            <aside
              aria-label={ct.quickAnswerAria}
              className="p-4 sm:p-5 rounded-xl bg-white border border-zinc-200 border-l-4 border-l-[#DC2626] shadow-2xs space-y-1 max-w-3xl"
            >
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#DC2626] block">
                {ct.quickAnswerHeading}
              </span>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-normal">
                {activeTopic.quickAnswer[language] ?? activeTopic.quickAnswer.de}
              </p>
            </aside>

            {/* Action CTA & Consultation Trigger */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onBookConsultation}
                className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-md text-center cursor-pointer min-h-[44px]"
              >
                {ct.scheduleConsultation}
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="bg-white border border-zinc-300 hover:border-zinc-950 text-zinc-900 px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all text-center cursor-pointer min-h-[44px]"
              >
                {ct.backToHome}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Interactive Topic Tab Bar */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-zinc-200 shadow-xs py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 shrink-0 mr-2 hidden sm:inline">
              {ct.topicsLabel}
            </span>
            {comparisonTopics.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              const topicUrl = getLocalizedPath(`/vergleich/${topic.slug}`, language);
              return (
                <a
                  key={topic.id}
                  href={topicUrl}
                  onClick={(e) => {
                    if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                      e.preventDefault();
                      handleSelectTopic(topic);
                    }
                  }}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer inline-block no-underline ${
                    isActive
                      ? "bg-zinc-950 text-white shadow-sm ring-1 ring-zinc-950"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                  }`}
                >
                  {topic.badge[language] ?? topic.badge.de}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Core Value Summary Callout */}
      <section className="py-10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-red-50/70 via-white to-zinc-50 border border-red-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/20">
              <Icon name="scale-balanced" className="text-2xl" />
            </div>
            <div className="space-y-1 text-left flex-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#DC2626]">
                {ct.keyTakeawayHeading}
              </h2>
              <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-normal">
                {activeTopic.summary[language] ?? activeTopic.summary.de}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Comparison Matrix Table */}
      <section className="pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-left space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
              {ct.comparisonHeading}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 font-light">
              {ct.comparisonSubtitle}
            </p>
          </div>

          {/* Responsive Comparison Grid / Cards */}
          <div className="overflow-hidden border border-zinc-200 rounded-2xl shadow-xs bg-white">
            {/* Header Row (Desktop) */}
            <div className="hidden lg:grid grid-cols-12 bg-zinc-100/80 border-b border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-700 py-3.5 px-6">
              <div className="col-span-4">
                {ct.criterionHeader}
              </div>
              <div className="col-span-4 text-[#DC2626] flex items-center font-extrabold">
                <span>{activeTopic.shamsLabel[language] ?? activeTopic.shamsLabel.de}</span>
              </div>
              <div className="col-span-4 text-zinc-600">
                {activeTopic.competitorLabel[language] ?? activeTopic.competitorLabel.de}
              </div>
            </div>

            {/* Comparison Rows */}
            <div className="divide-y divide-zinc-200">
              {activeTopic.criteria.map((criterion, idx) => {
                const shamsText = criterion.shamsConsult.text[language] ?? criterion.shamsConsult.text.de;
                const competitorText = criterion.competitorModel.text[language] ?? criterion.competitorModel.text.de;
                const explanation = criterion.explanation[language] ?? criterion.explanation.de;
                const title = criterion.title[language] ?? criterion.title.de;

                return (
                  <div key={idx} className="p-5 lg:p-6 transition-colors hover:bg-zinc-50/50">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                      {/* Column 1: Criterion Title & Practical Context */}
                      <div className="lg:col-span-4 space-y-1.5 text-left">
                        <h3 className="font-sans text-sm sm:text-base font-bold text-zinc-950">
                          {title}
                        </h3>
                        <p className="text-xs text-zinc-500 italic leading-relaxed">
                          💡 {explanation}
                        </p>
                      </div>

                      {/* Column 2: Shams Consult Advantage */}
                      <div className="lg:col-span-4 p-4 rounded-xl bg-red-50/60 border border-red-100 text-left space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="h-5 w-5 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-bold shrink-0">
                            ✓
                          </span>
                          <span className="text-xs font-bold text-[#DC2626]">
                            {activeTopic.shamsLabel[language] ?? activeTopic.shamsLabel.de}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-900 leading-relaxed font-medium">
                          {shamsText}
                        </p>
                      </div>

                      {/* Column 3: Competitor Model Compromise */}
                      <div className="lg:col-span-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-left space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="h-5 w-5 rounded-full bg-zinc-200 text-zinc-600 flex items-center justify-center text-xs font-bold shrink-0">
                            ✕
                          </span>
                          <span className="text-xs font-bold text-zinc-700">
                            {activeTopic.competitorLabel[language] ?? activeTopic.competitorLabel.de}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                          {competitorText}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Strategic Takeaways Checklist */}
      <section className="py-12 bg-zinc-50 border-t border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              {ct.coreTakeawaysBadge}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950">
              {ct.advantagesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTopic.takeaways.map((takeaway, tIdx) => {
              const text = takeaway[language] ?? takeaway.de;
              return (
                <div
                  key={tIdx}
                  className="bg-white p-6 rounded-xl border border-zinc-200/90 shadow-xs flex items-start gap-4 text-left"
                >
                  <div className="h-7 w-7 rounded-full bg-red-100 text-[#DC2626] flex items-center justify-center text-sm shrink-0 font-bold mt-0.5">
                    ✓
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-medium">
                    {text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6.5 Answer-First FAQ Section */}
      {activeTopic.faqs && activeTopic.faqs.length > 0 && (
        <section className="py-12 bg-white border-b border-zinc-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-left space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                {ct.faqEyebrow}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-950">
                {ct.faqHeading}
              </h2>
            </div>
            <div className="space-y-3">
              {activeTopic.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `comparison-faq-panel-${activeTopic.id}-${idx}`;
                const buttonId = `comparison-faq-trigger-${activeTopic.id}-${idx}`;
                return (
                  <div
                    key={`${activeTopic.id}-${faq.question.de}`}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/70 overflow-hidden"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer min-h-[52px]"
                    >
                      <span className="text-sm sm:text-base font-bold text-zinc-950 leading-snug">
                        {faq.question[language] ?? faq.question.de}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-transform duration-200 ${
                          isOpen ? "bg-[#DC2626] text-white rotate-180" : "bg-zinc-200 text-zinc-700"
                        }`}
                      >
                        ▼
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 pb-5 pt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed border-t border-zinc-100 bg-white">
                          {faq.answer[language] ?? faq.answer.de}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Bottom Conversion Banner */}
      <section className="py-16 bg-[#0e0f11] text-white relative overflow-hidden">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-red-950/60 text-red-400 text-xs font-bold uppercase tracking-wider border border-red-500/30">
            {ct.personalConsultationBadge}
          </span>

          <h2 className="font-sans text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {ct.ctaHeading}
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
            {ct.ctaDescription}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBookConsultation}
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold py-3.5 px-8 rounded-sm text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all transform hover:-translate-y-0.5 cursor-pointer min-h-[44px]"
            >
              {ct.scheduleConsultation}
            </button>
            <a
              href={CONTACT.phoneFrankfurtHref}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 px-6 rounded-sm text-xs transition-colors cursor-pointer min-h-[44px] flex items-center gap-2 border border-white/15"
            >
              <Icon name="phone" />
              <span>{CONTACT.phoneFrankfurt}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
