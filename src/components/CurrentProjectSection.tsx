import { useState } from "react";
import { CONTACT, getWhatsappHref } from "../lib/contact";
import { IMMOSHARE } from "../lib/immoshare";
import { Language } from "../lib/i18n";
import { Icon } from "./icon";
import { SectionAnchorLink } from "./SectionAnchorLink";
import { ShareButtons } from "./ShareButtons";

interface ProjectBlockProps {
  language: Language;
  project: (typeof IMMOSHARE.projects)[number];
}

/** Aktuelles Projekt: interaktives 3D-Haus von ImmoShare. Lädt erst nach Klick (Datenschutz, Ladezeit). */
function ProjectBlock({ language, project }: ProjectBlockProps) {
  const [active, setActive] = useState(false);
  const t = project.text[language];

  return (
    <section id={`project-${project.id}`} className="scroll-mt-24 py-20 sm:py-24 bg-zinc-50 text-zinc-900 border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-xs font-mono font-medium text-red-700">
              <Icon name="cube" className="text-[#DC2626]" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight flex items-center">
              <span>{t.title}</span>
              <SectionAnchorLink sectionId={`project-${project.id}`} />
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{t.description}</p>
          </div>
          <dl className="lg:col-span-5 grid grid-cols-3 gap-3">
            {t.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end rounded-xl border border-zinc-200 bg-white p-4">
                <dt className="mt-1 text-xs text-zinc-600">{fact.label}</dt>
                <dd className="text-lg sm:text-xl font-extrabold tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-8 h-[520px] sm:h-[600px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#f1f1ea] shadow-xl">
          {active ? (
            <iframe
              src={project.embedUrl}
              title={t.frameTitle}
              allow="fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setActive(true)}
              className="group relative block h-full w-full cursor-pointer text-left"
            >
              <img
                src={project.image}
                alt={t.imageAlt}
                width="1600"
                height="800"
                loading="lazy"
                className={`h-full w-full object-cover ${project.imageClass} transition-transform duration-700 group-hover:scale-[1.02]`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors group-hover:bg-red-700">
                  <Icon name="cube" />
                  {t.start}
                </span>
                <span className="text-xs text-white/90">{t.privacy}</span>
              </span>
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
          >
            {t.open} <span aria-hidden="true">↗</span>
          </a>
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t.mailSubject)}`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
          >
            <Icon name="envelope" />
            {t.mail}
          </a>
          <a
            href={getWhatsappHref(t.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
          >
            <Icon name="whatsapp" />
            WhatsApp
          </a>
          <p className="w-full text-xs text-zinc-600 lg:ml-auto lg:w-auto">{t.note}</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-zinc-200 pt-6">
          <p className="text-sm font-bold">{IMMOSHARE.text[language].share}</p>
          <ShareButtons language={language} target={{ url: project.projectUrl, title: t.title }} />
        </div>
      </div>
    </section>
  );
}

export function CurrentProjectSection({ language = "de" }: { language?: Language }) {
  return (
    <>
      {IMMOSHARE.projects.map((project) => (
        <ProjectBlock key={project.id} language={language} project={project} />
      ))}
    </>
  );
}
