"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
  ALL_ESERVICES,
  MOBILE_SERVICES,
  NEW_SERVICES,
  OFFICE_SERVICES,
  POPULAR_SERVICES,
  type ServiceItem,
} from "@/data/portal-data";

type TabKey = "popular" | "new" | "mobile" | "office" | "all";

const TABS: { key: TabKey; label: string; items: ServiceItem[]; expandable: boolean }[] = [
  { key: "popular", label: "জনপ্রিয় সেবা", items: POPULAR_SERVICES, expandable: true },
  { key: "new", label: "নতুন সেবা", items: NEW_SERVICES, expandable: true },
  { key: "mobile", label: "মোবাইল সেবা", items: MOBILE_SERVICES, expandable: false },
  { key: "office", label: "দপ্তর সেবা", items: OFFICE_SERVICES, expandable: true },
  { key: "all", label: "সকল ই-সেবা", items: ALL_ESERVICES, expandable: true },
];

export function ServicesWidget() {
  const [activeTab, setActiveTab] = useState<TabKey>("popular");
  const [expanded, setExpanded] = useState(false);

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const isOfficeTab = activeTab === "office";
  const initialCount = isOfficeTab ? 16 : 8;
  const shownItems =
    currentTab.expandable && !expanded
      ? currentTab.items.slice(0, initialCount)
      : currentTab.items;

  const handleTabChange = (key: TabKey) => {
    setActiveTab(key);
    setExpanded(false);
  };

  return (
    <section className="bg-white rounded-[16px] p-5 md:p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
      <h2 className="text-center text-[24px] md:text-[28px] font-bold text-[#111] mb-5 m-0">
        সরকারি সেবাসমূহ
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-[#e5e5e5] pb-3">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleTabChange(tab.key)}
              className={`px-4 py-2 rounded-[6px] text-[14px] font-medium cursor-pointer transition-colors border ${
                isActive
                  ? "bg-[#0C3576] text-white border-[#0C3576]"
                  : "bg-[#f8f9fa] text-[#222] border-[#d0d0d0] hover:bg-[#e9ecef]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Service Grid */}
      {isOfficeTab ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {shownItems.map((item) => (
            <a
              key={`${item.title}-${item.href}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-3 rounded-[8px] border border-[#d9e2ec] bg-white hover:border-[#00A63E] hover:shadow-[0_4px_10px_rgba(0,0,0,0.08)] transition-all no-underline text-[#111] text-[14px] leading-[1.35]"
            >
              {item.title}
            </a>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {shownItems.map((item) => (
            <a
              key={`${activeTab}-${item.title}-${item.icon}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center text-center gap-3 p-4 min-h-[120px] rounded-[8px] border border-[#d9e2ec] bg-white hover:border-[#00A63E] hover:shadow-[0_4px_10px_rgba(0,0,0,0.08)] transition-all no-underline text-[#111]"
            >
              {item.icon && (
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-[46px] h-[46px] object-contain"
                />
              )}
              <span className="text-[14px] leading-[1.3]">{item.title}</span>
            </a>
          ))}
        </div>
      )}

      {/* Expand / Collapse */}
      {currentTab.expandable && currentTab.items.length > initialCount && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-[6px] border border-[#00A63E] bg-white hover:bg-[#00A63E] text-[#008532] hover:text-white text-[14px] font-medium cursor-pointer transition-colors"
          >
            {expanded ? (
              <>
                <span>সংক্ষিপ্ত</span>
                <ArrowUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>আরো দেখুন</span>
                <ArrowDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
