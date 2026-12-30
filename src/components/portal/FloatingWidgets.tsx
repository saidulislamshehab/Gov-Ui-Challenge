"use client";

import { useEffect, useState } from "react";
import { Accessibility, ChevronUp, XCircle } from "lucide-react";

interface A11yState {
  fontScale: number;
  monochrome: boolean;
  inverted: boolean;
  bigCursor: boolean;
  highlightLinks: boolean;
  highlightHeadings: boolean;
  readingGuide: boolean;
}

const DEFAULT_A11Y: A11yState = {
  fontScale: 100,
  monochrome: false,
  inverted: false,
  bigCursor: false,
  highlightLinks: false,
  highlightHeadings: false,
  readingGuide: false,
};

export function FloatingWidgets() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<A11yState>(DEFAULT_A11Y);
  const [guideY, setGuideY] = useState(200);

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {state.readingGuide && (
        <div
          className="fixed left-0 right-0 h-[10px] bg-[#00A63E]/30 border-y border-[#00A63E] pointer-events-none z-[9998]"
          style={{ top: guideY - 5 }}
        />
      )}

      {/* Accessibility Floating Button */}
      <button
        type="button"
        id="accessibility-btn"
        title="এক্সেসিবিলিটি"
        aria-label="এক্সেসিবিলিটি"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed right-2 top-1/2 -translate-y-1/2 z-[999] w-[40px] h-[40px] rounded-full bg-[#00A63E] hover:bg-[#008532] text-white shadow-[0_4px_10px_rgba(0,0,0,0.2)] inline-flex items-center justify-center cursor-pointer border-0"
      >
        <Accessibility className="w-5 h-5" />
      </button>

      {/* Accessibility Panel */}
      {open && (
        <div
          id="accessibility-card"
          className="fixed right-14 top-1/2 -translate-y-1/2 z-[1000] w-[270px] bg-white border border-[#d0d0d0] rounded-[8px] shadow-[0_8px_20px_rgba(0,0,0,0.18)] p-4 text-[13px] text-[#111]"
        >
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#e5e5e5]">
            <h3 className="m-0 text-[16px] font-semibold">এক্সেসিবিলিটি</h3>
            <button
              type="button"
              id="accessibility-close"
              onClick={() => setOpen(false)}
              className="text-[#666] hover:text-[#111] cursor-pointer bg-transparent border-0 p-0"
              aria-label="বন্ধ করুন"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-3">
            <button
              type="button"
              id="font-increase"
              onClick={() =>
                setState((s) => ({
                  ...s,
                  fontScale: Math.min(130, s.fontScale + 10),
                }))
              }
              className="px-2 py-1.5 border border-[#d0d0d0] rounded-[4px] bg-[#f8f8f8] hover:bg-[#ececec] cursor-pointer text-[12px]"
            >
              ফন্ট বৃদ্ধি
            </button>
            <button
              type="button"
              id="font-decrease"
              onClick={() =>
                setState((s) => ({
                  ...s,
                  fontScale: Math.max(80, s.fontScale - 10),
                }))
              }
              className="px-2 py-1.5 border border-[#d0d0d0] rounded-[4px] bg-[#f8f8f8] hover:bg-[#ececec] cursor-pointer text-[12px]"
            >
              ফন্ট হ্রাস
            </button>
          </div>

          <div className="flex flex-col gap-2 mb-3">
            {(
              [
                ["monochrome", "মনোক্রোম"],
                ["inverted", "ইনভার্ট"],
                ["bigCursor", "বড় কার্সর"],
                ["highlightLinks", "লিঙ্ক হাইলাইট"],
                ["highlightHeadings", "শিরোনাম হাইলাইট"],
                ["readingGuide", "পড়ার গাইড"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-2 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  id={key}
                  checked={state[key]}
                  onChange={(e) =>
                    setState((s) => ({ ...s, [key]: e.target.checked }))
                  }
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setState(DEFAULT_A11Y)}
            className="w-full py-1.5 mb-2 bg-[#00A63E] hover:bg-[#008532] text-white rounded-[4px] cursor-pointer border-0 text-[13px]"
          >
            রিসেট
          </button>

          <a
            href="https://www.nvaccess.org/files/nvda/releases/2020.4/nvda_2020.4.exe"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-[#1568b2] hover:underline text-[12px]"
          >
            স্ক্রিন রিডার ডাউনলোড করুন
          </a>
        </div>
      )}

      {/* Go To Top Floating Button */}
      <button
        type="button"
        id="go-to-top-btn"
        title="উপরে যান"
        aria-label="উপরে যান"
        onClick={scrollToTop}
        className="fixed right-2 bottom-2 z-[999] w-[40px] h-[40px] rounded-full bg-white hover:bg-[#f0f0f0] text-[#008532] border border-[#d0d0d0] shadow-[0_4px_10px_rgba(0,0,0,0.15)] inline-flex items-center justify-center cursor-pointer"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </>
  );
}
