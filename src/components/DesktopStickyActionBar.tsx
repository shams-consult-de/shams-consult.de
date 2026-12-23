import { Translations } from "../lib/i18n";
import { Icon } from "./icon";
import { CONTACT, getWhatsappHref } from "../lib/contact";

interface DesktopStickyActionBarProps {
  t: Translations["mobileActionBar"];
  contactT: Translations["contact"];
  onBookConsultation: () => void;
  showShare: boolean;
}

export function DesktopStickyActionBar({
  t,
  contactT,
  onBookConsultation,
  showShare,
}: DesktopStickyActionBarProps) {
  const whatsappUrl = getWhatsappHref(contactT.whatsappMessage);

  return (
    <aside
      id="desktop-sticky-action-bar"
      aria-label="Direktkontakt"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-1.5 py-1.5 px-3 rounded-full bg-zinc-950/90 text-white backdrop-blur-md border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-red-950/20"
    >
      <a
        href={CONTACT.primaryPhoneHref}
        className="p-2.5 rounded-full hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
        title={`${t.call}: ${CONTACT.primaryPhone}`}
        aria-label={t.call}
      >
        <Icon name="phone" className="text-base" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-full hover:bg-[#25D366]/20 text-[#25D366] transition-colors cursor-pointer"
        title={t.whatsapp}
        aria-label={t.whatsapp}
      >
        <Icon name="whatsapp" className="text-xl" />
      </a>

      <a
        href={`mailto:${CONTACT.email}`}
        className="p-2.5 rounded-full hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
        title={`${t.email}: ${CONTACT.email}`}
        aria-label={t.email}
      >
        <Icon name="envelope" className="text-base" />
      </a>

      {showShare && (
        <button
          type="button"
          onClick={() => document.getElementById("share")?.scrollIntoView({ behavior: "smooth" })}
          className="p-2.5 rounded-full hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          title="Teilen / Share"
          aria-label="Teilen / Share"
        >
          <Icon name="share-nodes" className="text-base" />
        </button>
      )}

      <span className="h-4 w-px bg-white/20 my-auto" />

      <button
        type="button"
        onClick={onBookConsultation}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold tracking-wider transition-all transform hover:scale-105 active:scale-95 shadow-md shadow-red-950/30 cursor-pointer"
        aria-label={t.book}
      >
        <Icon name="calendar-check" className="text-sm shrink-0" />
        <span>{t.book}</span>
      </button>
    </aside>
  );
}