export interface ShareTarget {
  url: string;
  title: string;
}

export type ShareChannel = "whatsapp" | "facebook" | "linkedin" | "email";

/** Aktuelle Seite mit kanonischer Adresse, damit geteilte Links immer sauber sind. */
export function getCurrentPageTarget(): ShareTarget {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  return {
    url: canonical || window.location.href.split("#")[0],
    title: document.title.split("|")[0].trim(),
  };
}

export function getShareHref(channel: ShareChannel, { url, title }: ShareTarget): string {
  const u = encodeURIComponent(url);
  switch (channel) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case "email":
      return `mailto:?subject=${encodeURIComponent(title)}&body=${u}`;
  }
}

export async function copyLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}

/** Öffnet das Teilen-Menü des Geräts (am Handy z. B. mit Instagram). false = nicht verfügbar. */
export async function shareNative(target: ShareTarget): Promise<boolean> {
  if (typeof navigator.share !== "function") return false;
  try {
    await navigator.share(target);
    return true;
  } catch (error) {
    return error instanceof DOMException && error.name === "AbortError";
  }
}
