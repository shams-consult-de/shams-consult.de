import { useState } from "react";
import { BlogPost, blogPosts } from "../data/blog";
import { content, Language, Translations } from "../lib/i18n";

interface BlogDetailProps {
  post: BlogPost;
  t: Translations["blog"];
  language: Language;
  onBack: () => void;
  onSelectPost: (post: BlogPost) => void;
  onBookConsultation: () => void;
}

export function BlogDetail({
  post,
  t,
  language,
  onBack,
  onSelectPost,
  onBookConsultation,
}: BlogDetailProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const extras = content[language].blogExtras;
  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const renderInline = (str: string) => {
    const parts = str.split(/(\[.*?\]\(.*?\)|\*\*.*?\*\*|\*[^*]+?\*)/g);
    return parts.map((part, i) => {
      if (!part) return null;
      const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        const [, text, url] = linkMatch;
        const isExternal = url.startsWith("http");
        return (
          <a
            key={i}
            href={url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener" : undefined}
            className="font-bold text-[#DC2626] hover:underline inline-flex items-center gap-1"
          >
            {text}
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
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em key={i} className="italic text-zinc-700">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
  };

  // Clean markdown-like paragraph / heading renderer
  const renderBody = (text: string) => {
    // Normalize newlines and ensure headings directly preceding lists/text are isolated
    const normalized = text
      .replace(/\r\n/g, "\n")
      .replace(/^(#{2,3}\s+[^\n]+)\n(?=[^\n])/gm, "$1\n\n");
    const sections = normalized.split("\n\n");
    return sections.map((section, idx) => {
      const trimmed = section.trim();
      if (!trimmed) return null;

      const linkedImgMatch = trimmed.match(/^\[!\[(.*?)\]\((.*?)\)\]\((.*?)\)$/);
      if (linkedImgMatch) {
        const [, alt, src, href] = linkedImgMatch;
        const isExternal = href.startsWith("http");
        return (
          <div
            key={idx}
            className="my-8 p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div className="flex items-center gap-3 sm:gap-5">
              {/* Shams Consult Logo */}
              <div className="h-12 w-32 sm:w-36 flex items-center justify-center p-2 rounded-xl bg-white border border-zinc-200 shadow-2xs">
                <img
                  src="/logo.png"
                  alt="Shams Consult"
                  className="max-h-8 sm:max-h-9 w-auto object-contain"
                />
              </div>

              {/* Collaboration Symbol */}
              <span className="text-zinc-400 font-semibold text-lg sm:text-xl">×</span>

              {/* Partner Logo */}
              <div className="h-12 w-32 sm:w-36 flex items-center justify-center p-2 rounded-xl bg-white border border-zinc-200 shadow-2xs">
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener" : undefined}
                  className="flex items-center justify-center w-full h-full group"
                  title={alt}
                >
                  <img
                    src={src}
                    alt={alt}
                    className="max-h-8 sm:max-h-9 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                </a>
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-zinc-200 pt-3 sm:pt-0 sm:pl-5 text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#DC2626] font-bold block">
                {extras.planningPartnership}
              </span>
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener" : undefined}
                className="text-xs font-bold text-zinc-900 hover:text-[#DC2626] transition-colors inline-flex items-center gap-1 mt-0.5"
              >
                <span>FCN Systemrohbau</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        );
      }

      if (trimmed === "---") {
        return <hr key={idx} className="my-8 border-t border-zinc-200" />;
      }

      if (trimmed.startsWith("## ")) {
        const lines = trimmed.split("\n");
        const heading = lines[0].replace(/^##\s+/, "").trim();
        const rest = lines.slice(1).join("\n").trim();
        return (
          <div key={idx}>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-950 mt-10 mb-4 tracking-tight leading-snug">
              {heading}
            </h2>
            {rest && renderBody(rest)}
          </div>
        );
      }

      if (trimmed.startsWith("### ")) {
        const lines = trimmed.split("\n");
        const heading = lines[0].replace(/^###\s+/, "").trim();
        const rest = lines.slice(1).join("\n").trim();
        return (
          <div key={idx}>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-zinc-900 mt-8 mb-3 tracking-tight">
              {heading}
            </h3>
            {rest && renderBody(rest)}
          </div>
        );
      }

      if (trimmed.startsWith("- ")) {
        const items = trimmed.split("\n").map((line) => line.replace(/^-\s+/, "").trim());
        return (
          <ul key={idx} className="my-5 space-y-2.5 pl-5 list-disc text-zinc-700">
            {items.map((item, itemIdx) => (
              <li key={itemIdx} className="leading-relaxed">
                {renderInline(item)}
              </li>
            ))}
          </ul>
        );
      }

      // Check if it's bold lead text
      if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
        return (
          <p
            key={idx}
            className="my-5 text-lg sm:text-xl font-medium text-zinc-900 leading-relaxed border-l-2 border-[#DC2626] pl-4 italic"
          >
            {trimmed.slice(2, -2)}
          </p>
        );
      }

      return (
        <p key={idx} className="my-5 text-base sm:text-lg text-zinc-700 leading-relaxed">
          {renderInline(trimmed)}
        </p>
      );
    });
  };

  return (
    <article className="min-h-screen bg-white text-zinc-900 pt-28 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Back Navigation (Fitts's Law compliant) */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <span>←</span>
            <span>{t.backToBlog}</span>
          </button>

          <span className="text-xs font-mono text-zinc-400">
            {post.category[language]} · {post.readTime[language]}
          </span>
        </div>

        {/* Header Information */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#DC2626]">
              {post.category[language]}
            </span>
            <span className="text-xs text-zinc-400 font-mono">·</span>
            <time dateTime={post.isoDate} className="text-xs font-mono text-zinc-500 font-medium">
              {post.date[language]}
            </time>
          </div>

          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.15]">
            {post.title[language]}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-600 font-light leading-relaxed pt-2">
            {post.excerpt[language]}
          </p>

          {/* Author Badge */}
          <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 border border-zinc-200">
              <img
                src="/images/team/Majeed-Shams.jpg"
                alt="Dipl.-Ing. Majeed Shams"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-bold text-zinc-900 block">
                {t.authorName}
              </span>
              <span className="text-[11px] text-zinc-500 block">
                {t.authorRole}
              </span>
            </div>
          </div>
        </header>

        {/* Featured Media: Video or Image */}
        {post.video ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-black shadow-md aspect-[16/9] relative">
            <video
              src={post.video}
              poster={post.videoPoster || post.image}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 shadow-sm aspect-[16/9]">
            <img
              src={post.image}
              alt={post.imageAlt[language]}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        )}

        {/* Main Article Content */}
        <div className="max-w-3xl mx-auto pt-4 pb-10 border-b border-zinc-200 space-y-8">
          {/* Answer-First Concise Definition Block */}
          {post.quickAnswer && (
            <aside
              aria-label={extras.quickAnswerAria}
              className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 border-l-4 border-l-[#DC2626] space-y-1.5"
            >
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#DC2626] block">
                {extras.quickAnswerHeading}
              </span>
              <p className="text-sm sm:text-base text-zinc-900 font-normal leading-relaxed">
                {post.quickAnswer[language]}
              </p>
            </aside>
          )}

          <div>{renderBody(post.body[language])}</div>

          {/* Answer-First FAQ Block */}
          {post.faqs && post.faqs.length > 0 && (
            <section aria-label="FAQ" className="pt-8 border-t border-zinc-200 space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#DC2626] block">
                  {extras.faqEyebrow}
                </span>
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-zinc-950 mt-1">
                  {extras.faqHeading}
                </h2>
              </div>

              <div className="space-y-3">
                {post.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `blog-faq-panel-${post.slug}-${idx}`;
                  const buttonId = `blog-faq-trigger-${post.slug}-${idx}`;
                  return (
                    <div
                      key={`${post.slug}-${faq.question[language]}`}
                      className={`rounded-xl border transition-colors overflow-hidden ${
                        isOpen ? "bg-white border-zinc-300 shadow-2xs" : "bg-zinc-50/70 border-zinc-200"
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-zinc-950 leading-snug">
                          {faq.question[language]}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-transform duration-200 ${
                            isOpen ? "bg-[#DC2626] text-white rotate-180" : "bg-zinc-200/70 text-zinc-700"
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
                          <div className="px-4 sm:px-5 pb-5 pt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed border-t border-zinc-100">
                            {faq.answer[language]}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Bottom Thumb-Friendly Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-zinc-50 rounded-xl border border-zinc-200">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-800 bg-white border border-zinc-300 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer shadow-sm"
          >
            <span>←</span>
            <span>{t.viewAll}</span>
          </button>

          <button
            type="button"
            onClick={onBookConsultation}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#DC2626] rounded-lg hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm"
          >
            <span>{t.ctaButton}</span>
            <span>→</span>
          </button>
        </div>

        {/* Related Articles Section */}
        {others.length > 0 && (
          <section className="pt-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626] block">
                  {t.moreArticles}
                </span>
                <h2 className="font-sans text-2xl font-bold text-zinc-950 mt-1">
                  {t.relatedTopics}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {others.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectPost(item)}
                  className="bg-white border border-zinc-200 rounded-lg overflow-hidden flex flex-col justify-between text-left hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                    <img
                      src={item.image}
                      alt={item.imageAlt[language]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-[#DC2626] uppercase tracking-wider block">
                        {item.category[language]}
                      </span>
                      <h3 className="font-sans text-sm font-bold text-zinc-950 group-hover:text-[#DC2626] transition-colors leading-snug">
                        {item.title[language]}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                      <span>{item.date[language]}</span>
                      <span className="font-sans font-bold text-zinc-900 group-hover:text-[#DC2626]">
                        →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
