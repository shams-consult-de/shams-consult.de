import { useState } from "react";
import { trackEvent } from "../lib/analytics";
import { Language } from "../lib/i18n";
import {
  copyLink,
  getCurrentPageTarget,
  getShareHref,
  ShareChannel,
  shareNative,
  ShareTarget,
} from "../lib/share";
import { Icon } from "./icon";

const TEXT = {
  de: { share: "Teilen", email: "E-Mail", copy: "Link kopieren", copied: "Link kopiert", manual: "Bitte Link kopieren:", via: "Teilen über" },
  en: { share: "Share", email: "Email", copy: "Copy link", copied: "Link copied", manual: "Please copy this link:", via: "Share via" },
} as const;

const CHANNELS: { id: ShareChannel; icon: string; label?: string }[] = [
  { id: "whatsapp", icon: "whatsapp", label: "WhatsApp" },
  { id: "facebook", icon: "facebook", label: "Facebook" },
  { id: "linkedin", icon: "linkedin-in", label: "LinkedIn" },
  { id: "email", icon: "envelope" },
];

const BUTTON =
  "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors cursor-pointer hover:border-[#DC2626] hover:text-[#DC2626]";

interface ShareButtonsProps {
  language?: Language;
  /** Ohne Angabe wird die aktuelle Seite geteilt. */
  target?: ShareTarget;
}

/** Teilen-Knöpfe als einfache Links: keine fremden Skripte, keine Cookies. */
export function ShareButtons({ language = "de", target }: ShareButtonsProps) {
  const [message, setMessage] = useState("");
  const t = TEXT[language];
  const getTarget = () => target ?? getCurrentPageTarget();

  const track = (method: string, url: string) => trackEvent("share", { method, item_id: url });

  const handleCopy = async () => {
    const { url } = getTarget();
    setMessage((await copyLink(url)) ? t.copied : `${t.manual} ${url}`);
    track("copy", url);
  };

  const handleShare = async () => {
    const current = getTarget();
    if (await shareNative(current)) {
      track("native", current.url);
    } else {
      await handleCopy();
    }
  };

  const handleChannel = (channel: ShareChannel) => {
    const current = getTarget();
    const href = getShareHref(channel, current);
    if (channel === "email") {
      window.location.href = href;
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
    track(channel, current.url);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer hover:bg-red-700"
      >
        <Icon name="share-nodes" />
        {t.share}
      </button>
      {CHANNELS.map(({ id, icon, label = t.email }) => (
        <button key={id} type="button" onClick={() => handleChannel(id)} aria-label={`${t.via} ${label}`} className={BUTTON}>
          <Icon name={icon} />
          {label}
        </button>
      ))}
      <button type="button" onClick={handleCopy} className={BUTTON}>
        <Icon name="link" />
        {t.copy}
      </button>
      <span role="status" className="text-sm text-zinc-600 break-all">
        {message}
      </span>
    </div>
  );
}
