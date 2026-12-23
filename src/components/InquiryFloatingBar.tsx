import { useEffect, useRef, useState } from "react";
import { content, Language } from "../lib/i18n";
import {
  CURRENT_PROJECT_SECTION_ID,
  INQUIRY_SECTION_ID,
  MODEL_STARTED_EVENT,
  openInquiryModal,
} from "../lib/inquiry";
import { Icon } from "./icon";

const DISMISS_KEY = "shams_inquiry_bar_closed";
const MOBILE_BAR_ID = "mobile-sticky-action-bar";
const DESKTOP_BAR_ID = "desktop-sticky-action-bar";
const GAP = 12;
const EDGE = 12;

function wasDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function isShown(el: HTMLElement | null): el is HTMLElement {
  return el !== null && getComputedStyle(el).display !== "none";
}

/**
 * Schwebende Leiste "Projekt anfragen". Nur sichtbar, solange die aktuellen Projekte im Bild sind.
 * Sie weicht den festen Kontaktleisten aus und verdeckt kein gestartetes 3D-Modell.
 */
export function InquiryFloatingBar({ language = "de" }: { language?: Language }) {
  const t = content[language].projectInquiry.bar;
  const barRef = useRef<HTMLElement>(null);
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [projectsInView, setProjectsInView] = useState(false);
  const [inquirySectionInView, setInquirySectionInView] = useState(false);
  const [modelStarted, setModelStarted] = useState(false);
  const [coversModel, setCoversModel] = useState(false);
  const [offsets, setOffsets] = useState({ bottom: 112, left: EDGE, right: EDGE });

  const active = !dismissed && projectsInView && !inquirySectionInView;

  // Sichtbarkeit: Bereich der aktuellen Projekte im Bild, neuer Abschnitt noch nicht
  useEffect(() => {
    if (dismissed || typeof IntersectionObserver === "undefined") return;
    const projects = document.getElementById(CURRENT_PROJECT_SECTION_ID);
    const inquirySection = document.getElementById(INQUIRY_SECTION_ID);
    if (!projects) return;

    const projectsObserver = new IntersectionObserver(([entry]) =>
      setProjectsInView(entry.isIntersecting)
    );
    projectsObserver.observe(projects);

    // Unterer Rand ausgenommen: dort liegen die festen Leisten über dem Inhalt
    const sectionObserver = new IntersectionObserver(
      ([entry]) => setInquirySectionInView(entry.isIntersecting),
      { rootMargin: "0px 0px -96px 0px" }
    );
    if (inquirySection) sectionObserver.observe(inquirySection);

    return () => {
      projectsObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, [dismissed]);

  // Abstand zu den festen Leisten: mobil darüber, auf dem Desktop links daneben
  useEffect(() => {
    if (!active) return;
    const mobileBar = document.getElementById(MOBILE_BAR_ID);
    const desktopBar = document.getElementById(DESKTOP_BAR_ID);

    const measure = () => {
      if (isShown(mobileBar)) {
        setOffsets({ bottom: mobileBar.offsetHeight + GAP, left: EDGE, right: EDGE });
      } else if (isShown(desktopBar)) {
        const rect = desktopBar.getBoundingClientRect();
        setOffsets({
          bottom: Math.max(window.innerHeight - rect.bottom, EDGE),
          left: EDGE,
          right: Math.max(window.innerWidth - rect.left + GAP, EDGE),
        });
      } else {
        setOffsets({ bottom: 24, left: EDGE, right: EDGE });
      }
    };

    measure();
    window.addEventListener("resize", measure);
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    if (mobileBar) resizeObserver?.observe(mobileBar);
    if (desktopBar) resizeObserver?.observe(desktopBar);

    return () => {
      window.removeEventListener("resize", measure);
      resizeObserver?.disconnect();
    };
  }, [active]);

  useEffect(() => {
    const onStarted = () => setModelStarted(true);
    window.addEventListener(MODEL_STARTED_EVENT, onStarted);
    return () => window.removeEventListener(MODEL_STARTED_EVENT, onStarted);
  }, []);

  // Gestartetes 3D-Modell: Leiste ausblenden, solange sie über dem Modell läge
  useEffect(() => {
    if (!active || !modelStarted) return;
    let frame = 0;

    const check = () => {
      frame = 0;
      const bar = barRef.current?.getBoundingClientRect();
      if (!bar) return;
      const models = document.querySelectorAll<HTMLIFrameElement>(
        `#${CURRENT_PROJECT_SECTION_ID} iframe`
      );
      let covers = false;
      models.forEach((model) => {
        const rect = model.getBoundingClientRect();
        if (
          rect.bottom > bar.top - GAP &&
          rect.top < bar.bottom &&
          rect.right > bar.left &&
          rect.left < bar.right
        ) {
          covers = true;
        }
      });
      setCoversModel(covers);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [active, modelStarted, offsets]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ohne sessionStorage bleibt die Leiste nur bis zum Neuladen geschlossen
    }
  };

  if (!active) return null;

  return (
    <div
      className={`fixed z-30 flex justify-center pointer-events-none ${coversModel ? "invisible" : ""}`}
      style={{ bottom: offsets.bottom, left: offsets.left, right: offsets.right }}
    >
      <aside
        ref={barRef}
        aria-label={t.ariaLabel}
        className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-zinc-950/75 py-1.5 pl-4 pr-1.5 text-white shadow-2xl backdrop-blur-xl"
      >
        {!modelStarted && (
          <p className="min-w-0 text-xs font-medium leading-tight sm:text-sm">{t.question}</p>
        )}
        <button
          type="button"
          onClick={() => openInquiryModal()}
          className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-4 text-xs font-bold text-white shadow-md shadow-red-950/30 transition-colors hover:bg-[#B91C1C] active:scale-95 sm:text-sm ${
            modelStarted ? "-ml-2.5" : ""
          }`}
        >
          <Icon name="paper-plane" className="text-xs" />
          {t.button}
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={t.closeAria}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-white/15 hover:text-white"
        >
          <Icon name="xmark" className="text-sm" />
        </button>
      </aside>
    </div>
  );
}
