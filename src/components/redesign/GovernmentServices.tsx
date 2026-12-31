"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { BorderBeam } from "@/components/ui/border-beam-search";
import { ArrowDown, ArrowUp, ArrowUpRight, Building2, Search } from "lucide-react";
import {
  ALL_ESERVICES_EN,
  MOBILE_SERVICES_EN,
  NEW_SERVICES_EN,
  OFFICE_SERVICES_EN,
  POPULAR_SERVICES_EN,
  type ServiceItem,
} from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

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
  const { content, digits, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>("popular");
  const [expanded, setExpanded] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");

  const currentTab = SERVICE_TABS.find((t) => t.id === activeTab) ?? SERVICE_TABS[0];

  const filtered = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return currentTab.items;
    return currentTab.items.filter((item) =>
      content(item.title).toLowerCase().includes(q)
    );
  }, [content, currentTab, filterQuery]);

  const isSearching = filterQuery.trim().length > 0;
  const visible =
    expanded || isSearching ? filtered : filtered.slice(0, currentTab.initialCount);
  const canExpand = !isSearching && filtered.length > currentTab.initialCount;

  const isOfficeTab = activeTab === "office";

  return (
    <section
      id="government-services"
      className="w-full bg-[#f5f6f3] pt-10 pb-6 sm:pt-12 sm:pb-8 lg:pt-12 lg:pb-8"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        {/* Section Heading */}
        <div className="mb-7">
          <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18260d] m-0">
            {t("Government Services")}
          </h2>
        </div>

        {/* Unified Filter Tabs (Left) + Search Bar (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9">
          <div
            role="tablist"
            aria-label={t("Government service categories")}
            className="flex flex-wrap items-center gap-2"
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
                  className={`min-h-11 px-4 py-2 rounded-full text-[13.5px] font-medium border-0 cursor-pointer transition-all duration-250 ease-out active:scale-[0.97] ${
                    active
                      ? "bg-[#18260d] text-white shadow-[0_4px_14px_-2px_rgba(24,38,13,0.22)]"
                      : "bg-white text-[#525252] hover:bg-[#edf3e7] hover:text-[#18260d]"
                  }`}
                >
                  {content(tab.label)}
                  <span
                    className={`ml-2 text-[12px] ${
                      active ? "text-[#abd37a]" : "text-[#6b7066]"
                    }`}
                  >
                    {digits(String(tab.items.length))}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Local Filter Input */}
          <div className="w-full lg:w-[290px] shrink-0">
            <BorderBeam
              size="line"
              theme="light"
              colorVariant="colorful"
              duration={3.1}
              borderRadius={20}
            >
              <div
                className="relative flex items-center w-full h-11 rounded-[20px] px-[13px] gap-[10px]"
                style={{
                  background: "#ffffff",
                  boxShadow:
                    "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                }}
              >
                <Search
                  className="w-5 h-5 shrink-0 text-[#6b7066] pointer-events-none"
                  style={{ opacity: 0.7 }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder={t("Filter {label}...", {
                    label: content(currentTab.label).toLowerCase(),
                  })}
                  aria-label={t("Filter {label}", {
                    label: content(currentTab.label),
                  })}
                  className="w-full h-full bg-transparent border-0 text-[16px] leading-[20px] text-[#18260d] placeholder:text-[#6b7066]"
                />
              </div>
            </BorderBeam>
          </div>
        </div>

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="rounded-[28px] bg-white p-12 text-center shadow-[0_2px_12px_rgba(24,38,13,0.03)]">
            <p className="text-[15px] text-[#525252] m-0">
              {t("No services match “{query}” in {tab}.", {
                query: filterQuery,
                tab: content(currentTab.label),
              })}
            </p>
          </div>
        ) : isOfficeTab ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((item) => (
              <a
                key={`${item.title}-${item.href}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-5 py-4 rounded-[24px] bg-white shadow-[0_2px_10px_rgba(24,38,13,0.025)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(24,38,13,0.14)] no-underline transition-all duration-300 ease-out"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <Building2
                    className="w-6 h-6 text-[#18260d] shrink-0 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="text-[14.5px] font-medium text-[#18260d] leading-[1.35]">
                    {content(item.title)}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#999999] group-hover:text-[#076cea] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-300"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {visible.map((item) => (
              <a
                key={`${activeTab}-${item.title}-${item.href}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-5 p-6 rounded-[28px] bg-white shadow-[0_2px_10px_rgba(24,38,13,0.025)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(24,38,13,0.14)] no-underline transition-all duration-300 ease-out"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    {item.icon && (
                      <Image
                        src={item.icon}
                        alt=""
                        width={56}
                        height={56}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#999999] group-hover:text-[#076cea] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-heading text-[16.5px] font-bold tracking-[-0.02em] leading-[1.25] text-[#18260d] m-0 group-hover:text-[#076cea] transition-colors duration-200">
                  {content(item.title)}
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
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-white hover:bg-[#edf3e7] border-0 text-[#18260d] text-[14.5px] font-medium shadow-[0_2px_10px_rgba(24,38,13,0.04)] cursor-pointer transition-all duration-250 ease-out active:scale-[0.97]"
            >
              {expanded ? (
                <>
                  <span>{t("See Less")}</span>
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    {t("See More ({count} more)", {
                      count: digits(
                        String(filtered.length - currentTab.initialCount),
                      ),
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
