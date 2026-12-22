import { CONTACT } from "../lib/contact";
import { Language, Translations } from "../lib/i18n";
import { jobs } from "../data/jobs";

interface CareersPageProps {
  t: Translations["careers"];
  language: Language;
  onBack: () => void;
}

export function CareersPage({ t, language, onBack }: CareersPageProps) {
  return (
    <article className="min-h-screen bg-[#FFFFFF] text-zinc-900 pt-28 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-[#DC2626] transition-colors cursor-pointer"
          >
            <span>←</span>
            <span>{t.backToHome}</span>
          </button>

          <span className="text-xs font-mono text-zinc-400">
            Shams Consult · {t.badge}
          </span>
        </div>

        {/* Header Block */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.12]">
            {t.title}
          </h1>
          <p className="font-sans text-sm sm:text-base text-zinc-600 font-light leading-relaxed">
            {t.intro}
          </p>
        </div>

        {/* Job Advertisements */}
        <section aria-labelledby="careers-jobs-heading" className="space-y-6">
          <h2
            id="careers-jobs-heading"
            className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight"
          >
            {t.jobsHeading}
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <li
                key={job.id}
                className="bg-white rounded-2xl border border-zinc-200 shadow-xs hover:shadow-xl transition-all duration-300 p-6 sm:p-8 flex flex-col gap-5"
              >
                <h3 className="font-sans text-xl font-extrabold text-zinc-950 leading-snug">
                  {job.title[language]}
                </h3>

                <ul className="flex flex-wrap gap-2 text-xs font-mono text-zinc-700">
                  <li className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200">
                    {t.locationLabel}: {job.location[language]}
                  </li>
                  <li className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200">
                    {job.employmentType[language]}
                  </li>
                  <li className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200">
                    {job.startDate[language]}
                  </li>
                </ul>

                <p className="font-sans text-sm text-zinc-600 font-light leading-relaxed">
                  {job.summary[language]}
                </p>

                {/* Normal full-page link: the job ad is a static HTML page, not an app route */}
                <div className="mt-auto space-y-3">
                  <a
                    href={job.href}
                    className="inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.12em] transition-all shadow-xs min-h-[48px] w-full sm:w-auto"
                  >
                    <span>{t.viewJobButton}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  {t.germanOnlyNote && (
                    <p className="text-xs text-zinc-500">{t.germanOnlyNote}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Application Note */}
        <p className="font-sans text-sm sm:text-base text-zinc-700 leading-relaxed border-t border-zinc-200 pt-8">
          {t.applyText}{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-semibold text-[#DC2626] hover:text-[#B91C1C] underline"
          >
            {CONTACT.email}
          </a>
        </p>
      </div>
    </article>
  );
}
