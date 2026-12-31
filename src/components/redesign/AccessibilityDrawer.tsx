"use client";

import { useEffect, useState } from "react";
import { Accessibility, ChevronUp, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/components/redesign/LanguageProvider";

interface A11yState {
  fontScale: number;
  monochrome: boolean;
  inverted: boolean;
  bigCursor: boolean;
  highlightLinks: boolean;
  highlightHeadings: boolean;
  readingGuide: boolean;
}

const DEFAULT_STATE: A11yState = {
  fontScale: 100,
  monochrome: false,
  inverted: false,
  bigCursor: false,
  highlightLinks: false,
  highlightHeadings: false,
  readingGuide: false,
};

export function AccessibilityDrawer() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<A11yState>(DEFAULT_STATE);
  const [guideY, setGuideY] = useState(240);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = `${state.fontScale}%`;

    const filters: string[] = [];
    if (state.monochrome) filters.push("grayscale(100%)");
    if (state.inverted) filters.push("invert(100%)");
    html.style.filter = filters.join(" ");

    document.body.classList.toggle("a11y-highlight-links", state.highlightLinks);
    document.body.classList.toggle(
      "a11y-highlight-headings",
      state.highlightHeadings
    );
    document.body.classList.toggle("a11y-big-cursor", state.bigCursor);
  }, [state]);

  useEffect(() => {
    if (!state.readingGuide) return;
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [state.readingGuide]);

  return (
    <>
      {state.readingGuide && (
        <div
          className="fixed left-0 right-0 h-3 bg-[#abd37a]/40 border-y border-[#18260d]/30 pointer-events-none z-[9998]"
          style={{ top: guideY - 6 }}
          aria-hidden="true"
        />
      )}

      {/* Subtle bottom-right controls */}
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2">
        {open && (
          <div
            role="dialog"
            aria-label={t("Accessibility settings")}
            className="w-[min(280px,calc(100vw-2rem))] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[28px] bg-white shadow-[0_16px_40px_-8px_rgba(24,38,13,0.16)] p-5 mb-1"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#eceee8]">
              <h3 className="font-heading text-[16px] font-bold text-[#18260d] m-0">
                {t("Accessibility")}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("Close accessibility panel")}
                className="w-11 h-11 rounded-full hover:bg-[#f5f6f3] inline-flex items-center justify-center border-0 bg-transparent cursor-pointer text-[#525252]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    fontScale: Math.min(130, s.fontScale + 10),
                  }))
                }
                className="min-h-11 px-2.5 py-2 rounded-full bg-[#f5f6f3] hover:bg-[#edf3e7] border-0 text-[12.5px] font-medium text-[#18260d] cursor-pointer transition-colors"
              >
                {t("Font Increase")}
              </button>
              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    fontScale: Math.max(85, s.fontScale - 10),
                  }))
                }
                className="min-h-11 px-2.5 py-2 rounded-full bg-[#f5f6f3] hover:bg-[#edf3e7] border-0 text-[12.5px] font-medium text-[#18260d] cursor-pointer transition-colors"
              >
                {t("Font Decrease")}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 mb-3 text-[13.5px] text-[#0a0a0a]">
              {(
                [
                  ["monochrome", t("Monochrome")],
                  ["inverted", t("Invert")],
                  ["bigCursor", t("Big Cursor")],
                  ["highlightLinks", t("Highlight Links")],
                  ["highlightHeadings", t("Highlight Headings")],
                  ["readingGuide", t("Reading Guide")],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex min-h-11 items-center gap-2.5 px-3 py-1.5 rounded-[14px] hover:bg-[#f5f6f3] cursor-pointer select-none transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={state[key]}
                    onChange={(e) =>
                      setState((s) => ({ ...s, [key]: e.target.checked }))
                    }
                    className="accent-[#18260d]"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setState(DEFAULT_STATE)}
              className="w-full min-h-11 rounded-full bg-[#abd37a] hover:bg-[#cfe6b0] text-[#18260d] text-[13px] font-medium border-0 inline-flex items-center justify-center gap-1.5 cursor-pointer mb-2.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("Reset")}</span>
            </button>

            <a
              href="https://www.nvaccess.org/files/nvda/releases/2020.4/nvda_2020.4.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center px-2 text-center text-[12.5px] text-[#076cea] hover:underline no-underline"
            >
              {t("Download Screen Reader")}
            </a>
          </div>
        )}

        <div className="flex items-center gap-2">
          {showTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={t("Go to top")}
              title={t("Go to top")}
              className="w-11 h-11 rounded-full bg-white hover:bg-[#edf3e7] border-0 text-[#18260d] inline-flex items-center justify-center shadow-[0_6px_18px_rgba(24,38,13,0.1)] cursor-pointer transition-all active:scale-95"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={t("Accessibility")}
            title={t("Accessibility")}
            className="w-11 h-11 rounded-full bg-[#18260d] hover:bg-[#2a3f18] text-white border-0 inline-flex items-center justify-center shadow-[0_6px_18px_rgba(24,38,13,0.22)] cursor-pointer transition-all active:scale-95"
          >
            <Accessibility className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  );
}
