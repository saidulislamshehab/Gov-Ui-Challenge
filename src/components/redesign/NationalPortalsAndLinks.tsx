"use client";

import { useState } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { OFFICE_TYPES_EN, QUICK_LINKS_EN } from "@/data/portal-en-data";

const TONE_CLASSES: Record<string, string> = {
  sage: "bg-[#edf3e7] border-[#ddebc8]",
  sky: "bg-[#e3f0fe] border-[#cce0fb]",
  sand: "bg-[#f6f0e4] border-[#e8dcc2]",
  slate: "bg-[#f1f3f5] border-[#dfe4e9]",
};

export function NationalPortalsAndLinks() {
  const [selectedType, setSelectedType] = useState(OFFICE_TYPES_EN[0]);
  const isDisabled = selectedType === OFFICE_TYPES_EN[0];

  const handleOpenDirectory = (e: React.FormEvent) => {
    e.preventDefault();
    if (isDisabled) return;
    window.open(
      "https://bangladesh.gov.bd/views/ministry-and-directorate-list",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Dark Navy All National Portals Finder (Beady.ai .cta--dark aesthetic) */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#071d38] text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <div className="w-11 h-11 rounded-[12px] bg-white/10 border border-white/15 inline-flex items-center justify-center mb-5">
                <Compass className="w-5 h-5 text-[#abd37a]" aria-hidden="true" />
              </div>
              <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#abd37a] m-0 mb-2">
                Directory Lookup
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.12] text-white m-0">
                All National Portals
              </h2>
              <p className="text-[15px] text-white/75 leading-[1.55] m-0 mt-3">
                Jump directly to ministries, divisions, directorates, boards,
                districts, upazilas, unions, and field offices across all 36
                office categories.
              </p>
            </div>

            <form onSubmit={handleOpenDirectory} className="flex flex-col gap-3">
              <label htmlFor="office-type-select" className="sr-only">
                Select Office Type
              </label>
              <select
                id="office-type-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full h-[48px] px-4 rounded-[12px] bg-white text-[#18260d] text-[14.5px] font-medium border border-white/20 focus:outline-none"
              >
                {OFFICE_TYPES_EN.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                disabled={isDisabled}
                className={`h-[48px] px-5 rounded-[12px] font-medium text-[15px] border-0 transition-colors inline-flex items-center justify-center gap-2 ${
                  isDisabled
                    ? "bg-white/20 text-white/60 cursor-not-allowed"
                    : "bg-[#abd37a] hover:bg-[#cfe6b0] text-[#18260d] cursor-pointer"
                }`}
              >
                <span>Show</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Right: 7 Important Quick Links in Pastel Bento Tiles */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="mb-1">
              <p className="text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#076cea] m-0 mb-2">
                Important Links
              </p>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.12] text-[#18260d] m-0">
                Essential Public Resources
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {QUICK_LINKS_EN.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-3 p-4 sm:p-5 rounded-[18px] border no-underline transition-all hover:shadow-[-8px_8px_24px_rgba(132,132,132,0.12)] ${
                    TONE_CLASSES[link.tone]
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-[12px] bg-white border border-black/5 flex items-center justify-center shrink-0 p-2">
                      <img
                        src={link.icon}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-heading text-[15.5px] font-bold tracking-[-0.015em] text-[#18260d] leading-[1.25]">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#525252] group-hover:text-[#076cea] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
