"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Phone } from "lucide-react";
import { EMERGENCY_HOTLINES_EN, type HotlineItem } from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

type CategoryFilter = "all" | HotlineItem["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "emergency", label: "Emergency" },
  { id: "civic", label: "Civic Services" },
  { id: "welfare", label: "Welfare & Rights" },
  { id: "utility", label: "Utilities & Transport" },
];

const BADGE_STYLE: Record<HotlineItem["category"], string> = {
  emergency: "bg-[#fbe3e4] text-[#b42318] border-[#f6c7c9]",
  civic: "bg-[#e3f0fe] text-[#1d5fbf] border-[#c5dcfb]",
  welfare: "bg-[#eaf3dc] text-[#2e4a17] border-[#d3e4bc]",
  utility: "bg-[#fbefd6] text-[#8a5a00] border-[#efd9a8]",
};

export function EmergencyNumbers() {
  const { content, digits, t } = useLanguage();
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [expanded, setExpanded] = useState(false);

  const filtered =
    category === "all"
      ? EMERGENCY_HOTLINES_EN
      : EMERGENCY_HOTLINES_EN.filter((h) => h.category === category);

  const initialCount = 9;
  const visible = expanded || category !== "all" ? filtered : filtered.slice(0, initialCount);

  return (
    <section
      id="emergency-numbers"
      className="w-full bg-[#f5f6f3] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[640px]">
            <p className="text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#d01e23] m-0 mb-3">
              {t("24/7 Public Helplines")}
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18260d] m-0">
              {t("Emergency Numbers")}
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#525252] leading-[1.55] m-0 mt-3">
              {t("Direct national hotline numbers for emergency response, public information, land, passport, utility, and citizen welfare support.")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id)}
                className={`h-9 px-3.5 rounded-[10px] text-[13px] font-medium border cursor-pointer transition-colors ${
                  category === f.id
                    ? "bg-[#18260d] text-white border-[#18260d]"
                    : "bg-white text-[#525252] border-[#e5e5e5] hover:bg-[#edf3e7] hover:text-[#18260d]"
                }`}
              >
                {content(f.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {visible.map((item, idx) => (
            <a
              key={`${item.number}-${item.label}-${idx}`}
              href={`tel:${item.number}`}
              className="group flex items-center justify-between gap-4 p-5 rounded-[18px] bg-white border border-[#eceee8] hover:border-[#abd37a] hover:shadow-[-8px_8px_24px_rgba(132,132,132,0.12)] no-underline transition-all"
            >
              <div className="min-w-0">
                <p className="text-[14.5px] font-medium text-[#18260d] leading-[1.35] m-0">
                  {content(item.label)}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border font-heading text-[15px] font-bold tracking-[-0.01em] shrink-0 ${
                  BADGE_STYLE[item.category]
                }`}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{digits(item.number)}</span>
              </span>
            </a>
          ))}
        </div>

        {category === "all" && filtered.length > initialCount && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="beady-btn-secondary"
            >
              {expanded ? (
                <>
                  <span>{t("Show Less")}</span>
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    {t("Show All {count} Numbers", {
                      count: digits(String(filtered.length)),
                    })}
                  </span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
