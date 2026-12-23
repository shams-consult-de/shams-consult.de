import { trackEvent } from "../lib/analytics";
import { CONTACT } from "../lib/contact";
import { Language } from "../lib/i18n";
import { Icon } from "./icon";
import { ShareButtons } from "./ShareButtons";

const TEXT = {
  de: {
    title: "Gefällt Ihnen, was Sie sehen?",
    follow: "Folgen und liken",
    followNote: "Dort zeigen wir Bilder und Neues von unseren Projekten.",
    share: "Diese Seite teilen",
    shareNote: "Am Handy öffnet „Teilen“ Ihre Apps, zum Beispiel Instagram.",
    on: "Shams Consult auf",
  },
  en: {
    title: "Do you like what you see?",
    follow: "Follow and like",
    followNote: "We post pictures and news from our projects there.",
    share: "Share this page",
    shareNote: "On your phone, “Share” opens your apps, for example Instagram.",
    on: "Shams Consult on",
  },
} as const;

const PROFILES = [
  { name: "Instagram", icon: "instagram", href: CONTACT.instagram },
  { name: "Facebook", icon: "facebook", href: CONTACT.facebook },
  { name: "LinkedIn", icon: "linkedin-in", href: CONTACT.linkedin },
];

/** Folgen, liken und teilen: steht auf allen Inhaltsseiten direkt vor dem Fußbereich. */
export function ShareBar({ language = "de" }: { language?: Language }) {
  const t = TEXT[language];

  return (
    <section id="share" aria-label={t.title} className="scroll-mt-24 border-t border-zinc-200 bg-zinc-50 py-12 text-zinc-900 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.title}</h2>
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-5">
            <h3 className="text-base font-bold">{t.follow}</h3>
            <div className="flex flex-wrap gap-2">
              {PROFILES.map(({ name, icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.on} ${name}`}
                  onClick={() => trackEvent("follow_click", { network: name })}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
                >
                  <Icon name={icon} />
                  {name}
                </a>
              ))}
            </div>
            <p className="text-sm text-zinc-600">{t.followNote}</p>
          </div>
          <div className="space-y-3 lg:col-span-7">
            <h3 className="text-base font-bold">{t.share}</h3>
            <ShareButtons language={language} />
            <p className="text-sm text-zinc-600">{t.shareNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
