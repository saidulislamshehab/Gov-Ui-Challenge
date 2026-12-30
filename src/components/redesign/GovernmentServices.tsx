"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Building2, Search } from "lucide-react";
import {
  ALL_ESERVICES_EN,
  MOBILE_SERVICES_EN,
  NEW_SERVICES_EN,
  OFFICE_SERVICES_EN,
  POPULAR_SERVICES_EN,
  type ServiceItem,
} from "@/data/portal-en-data";

type TabId = "popular" | "new" | "mobile" | "office" | "all";

const SERVICE_TABS: {
  id: TabId;
  label: string;
  items: ServiceItem[];
  initialCount: number;
}[] = [
  { id: "popular", label: "Popular Services", items: POPULAR_SERVICES_EN, initialCount: 12 },
  { id: "new", label: "New Services", items: NEW_SERVICES_EN, initialCount: 8 },
  { id: "mobile", label: "Mobile Services", items: MOBILE_SERVICES_EN, initialCount: 5 },
  { id: "office", label: "Office Services", items: OFFICE_SERVICES_EN, initialCount: 15 },
  { id: "all", label: "All e-Services", items: ALL_ESERVICES_EN, initialCount: 12 },
];

export function GovernmentServices() {
  const [activeTab, setActiveTab] = useState<TabId>("popular");
  const [expanded, setExpanded] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");

  const currentTab = SERVICE_TABS.find((t) => t.id === activeTab) ?? SERVICE_TABS[0];

  const filtered = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return currentTab.items;
    return currentTab.items.filter((item) =>
      item.title.toLowerCase().includes(q)
    );
  }, [currentTab, filterQuery]);

  const isSearching = filterQuery.trim().length > 0;
  const visible =
    expanded || isSearching ? filtered : filtered.slice(0, currentTab.initialCount);
  const canExpand = !isSearching && filtered.length > currentTab.initialCount;

  const isOfficeTab = activeTab === "office";

  return (
    <section
      id="government-services"
      className="w-full bg-[#f5f6f3] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        {/* Section Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#076cea] m-0 mb-3">
              Service Discovery
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18260d] m-0">
              Government Services
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#525252] leading-[1.55] m-0 mt-3">
              Browse citizen e-services, mobile services, and ministry service
              directories directly linked to the official portal.
            </p>
          </div>

          {/* Local Filter Input */}
          <div className="relative w-full lg:w-[300px] shrink-0">
            <Search
              className="w-4 h-4 text-[#6b7066] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Filter ${currentTab.label.toLowerCase()}...`}
              aria-label={`Filter ${currentTab.label}`}
              className="w-full h-[46px] pl-10 pr-4 rounded-[12px] bg-white border border-[#e5e5e5] text-[14px] text-[#0a0a0a] placeholder:text-[#999999] focus:border-[#a1a1a1] focus:outline-none"
            />
          </div>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Government service categories"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {SERVICE_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setExpanded(false);
                }}
                className={`h-10 px-4 rounded-[12px] text-[14px] font-medium border cursor-pointer transition-colors ${
                  active
                    ? "bg-[#18260d] text-white border-[#18260d]"
                    : "bg-white text-[#525252] border-[#e5e5e5] hover:bg-[#edf3e7] hover:text-[#18260d]"
                }`}
              >
                {tab.label}
                <span
                  className={`ml-2 text-[12px] ${
                    active ? "text-[#abd37a]" : "text-[#6b7066]"
                  }`}
                >
                  {tab.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="rounded-[24px] bg-white border border-[#e5e5e5] p-12 text-center">
            <p className="text-[15px] text-[#525252] m-0">
              No services match &ldquo;{filterQuery}&rdquo; in {currentTab.label}.
            </p>
          </div>
        ) : isOfficeTab ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visible.map((item) => (
              <a
                key={`${item.title}-${item.href}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-5 py-4 rounded-[18px] bg-white border border-[#eceee8] hover:border-[#abd37a] hover:shadow-[-8px_8px_28px_rgba(132,132,132,0.12)] no-underline transition-all"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-[10px] bg-[#eaf3dc] text-[#18260d] inline-flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[14px] font-medium text-[#18260d] leading-[1.35]">
                    {item.title}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#6b7066] group-hover:text-[#076cea] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {visible.map((item) => (
              <a
                key={`${activeTab}-${item.title}-${item.href}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-5 p-5 rounded-[22px] bg-white border border-[#eceee8] hover:border-[#abd37a] hover:shadow-[-10px_10px_32px_rgba(132,132,132,0.14)] no-underline transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-[12px] bg-[#eaf3dc] border border-[#ddebc8] flex items-center justify-center shrink-0 p-2">
                    {item.icon && (
                      <img
                        src={item.icon}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#999999] group-hover:text-[#076cea] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-heading text-[16px] font-bold tracking-[-0.02em] leading-[1.25] text-[#18260d] m-0">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        )}

        {/* See More / See Less */}
        {canExpand && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="beady-btn-secondary"
            >
              {expanded ? (
                <>
                  <span>See Less</span>
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>See More ({filtered.length - currentTab.initialCount} more)</span>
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
