"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp, Phone } from "lucide-react";
import {
  EMERGENCY_HOTLINES,
  OFFICE_TYPES,
  SIDEBAR_QUICK_LINKS,
} from "@/data/portal-data";

export function RightSidebar() {
  const [selectedOffice, setSelectedOffice] = useState(OFFICE_TYPES[0]);
  const [showAllHotlines, setShowAllHotlines] = useState(false);

  const visibleHotlines = showAllHotlines
    ? EMERGENCY_HOTLINES
    : EMERGENCY_HOTLINES.slice(0, 6);

  const isSelectDisabled = selectedOffice === OFFICE_TYPES[0];

  const handleFindOffice = () => {
    if (isSelectDisabled) return;
    window.open(
      "https://bangladesh.gov.bd/views/ministry-and-directorate-list",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-5">
      {/* সকল জাতীয় বাতায়ন */}
      <div className="bg-white rounded-[8px] border border-[#d0d0d0] overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.06)]">
        <div className="bg-[#0C3576] text-white px-4 py-3">
          <h2 className="m-0 text-[16px] font-semibold text-center leading-[1.3]">
            সকল জাতীয় বাতায়ন
          </h2>
        </div>

        <div className="p-3 flex flex-col gap-2.5">
          {/* Office Type Dropdown + Button */}
          <div className="flex items-center gap-2">
            <select
              aria-label="অফিসের ধরণ নির্বাচন করুন"
              value={selectedOffice}
              onChange={(e) => setSelectedOffice(e.target.value)}
              className="flex-1 min-w-0 h-[34px] px-2 text-[13px] border border-[#d0d0d0] rounded-[4px] bg-white text-[#111]"
            >
              {OFFICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={isSelectDisabled}
              onClick={handleFindOffice}
              className={`h-[34px] px-3 rounded-[4px] text-[13px] text-white border-0 shrink-0 ${
                isSelectDisabled
                  ? "bg-[#90a4ae] cursor-not-allowed"
                  : "bg-[#00A63E] hover:bg-[#008532] cursor-pointer"
              }`}
            >
              দেখুন
            </button>
          </div>

          {/* 7 Quick Link Cards */}
          <div className="flex flex-col gap-2 mt-1">
            {SIDEBAR_QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[4px] border border-[#e0e0e0] bg-white hover:bg-[#f5f8f5] hover:border-[#00A63E] no-underline text-[#111] transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={link.icon}
                    alt={link.label}
                    className="w-[24px] h-[20px] object-contain shrink-0"
                  />
                  <span className="text-[13px] leading-[1.3] truncate">
                    {link.label}
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#666] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* জরুরি সেবা নম্বরসমূহ */}
      <div className="bg-white rounded-[8px] border border-[#d0d0d0] overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.06)]">
        <div className="bg-[#0C3576] text-white px-4 py-3">
          <h2 className="m-0 text-[16px] font-semibold text-center leading-[1.3]">
            জরুরি সেবা নম্বরসমূহ
          </h2>
        </div>

        <div className="p-3 flex flex-col gap-2">
          {visibleHotlines.map((hotline, idx) => (
            <div
              key={`${hotline.number}-${hotline.label}-${idx}`}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-[4px] border border-[#e5e5e5] bg-[#fafafa]"
            >
              <span className="text-[13px] text-[#222] leading-[1.3]">
                {hotline.label}
              </span>
              <a
                href={`tel:${hotline.number}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-white text-[13px] font-bold no-underline shrink-0"
                style={{ backgroundColor: hotline.color || "#0C3576" }}
              >
                <Phone className="w-3 h-3" />
                <span>{hotline.number}</span>
              </a>
            </div>
          ))}

          <button
            type="button"
            id="toggle-hotlines"
            onClick={() => setShowAllHotlines((prev) => !prev)}
            className="mt-1 w-full py-2 rounded-[4px] bg-[#f0f0f0] hover:bg-[#e0e0e0] text-[#0C3576] text-[13px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer border border-[#d0d0d0]"
          >
            {showAllHotlines ? (
              <>
                <span>সংক্ষিপ্ত করুন</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>আরও দেখুন ({EMERGENCY_HOTLINES.length - 6})</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
