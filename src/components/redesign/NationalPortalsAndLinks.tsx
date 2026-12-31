"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Phone,
  RotateCcw,
} from "lucide-react";
import {
  EMERGENCY_HOTLINES_EN,
  OFFICE_TYPES_EN,
  QUICK_LINKS_EN,
  type HotlineItem,
} from "@/data/portal-en-data";
import {
  OFFICE_LEVELS_EN,
  OFFICE_TYPE_DIRECT_LIST,
  resolvePortalDirectoryUrl,
  type OfficeLevelOption,
} from "@/data/bd-portals-hierarchy";
import {
  getDirectPortalOptions,
  getDistrictOptions,
  getDivisionOptions,
  getOfficeTypeOptions,
} from "@/lib/i18n";
import { useLanguage } from "@/components/redesign/LanguageProvider";

type CategoryFilter = "all" | HotlineItem["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "emergency", label: "Emergency" },
  { id: "civic", label: "Civic" },
  { id: "welfare", label: "Welfare" },
  { id: "utility", label: "Utilities" },
];

const BADGE_STYLE: Record<HotlineItem["category"], string> = {
  emergency: "bg-[#fbe3e4] text-[#b42318] border-[#f4c6c8]",
  civic: "bg-[#edf3e7] text-[#18260d] border-[#d3e2c4]",
  welfare: "bg-[#eaf3dc] text-[#2e4a17] border-[#d0e2b9]",
  utility: "bg-[#f6f0e4] text-[#7c5308] border-[#e8d9b8]",
};

const LOCATION_FIRST_TYPES = new Set([
  "District Portal",
  "Pourashava Portal",
  "Upazila Portal",
  "Union Portal",
  "Zila Porishod Portal",
]);

function CascadingSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 pl-4 pr-10 appearance-none rounded-full bg-white text-[#18260d] text-[14px] font-medium border-0 cursor-pointer transition-shadow duration-200 hover:shadow-[inset_0_0_0_1px_rgba(24,38,13,0.22)]"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(24,38,13,0.12)",
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="w-4 h-4 text-[#525252] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

function RevealStep({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
      }`}
    >
      <div className="overflow-hidden">
        <div className={open ? "pt-2.5" : ""}>{children}</div>
      </div>
    </div>
  );
}

export function NationalPortalsAndLinks() {
  const { locale, content, digits, t } = useLanguage();
  const [selectedType, setSelectedType] = useState(OFFICE_TYPES_EN[0]);
  const [officeLevel, setOfficeLevel] =
    useState<OfficeLevelOption["id"]>("select");
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [directChoice, setDirectChoice] = useState("");

  const [category, setCategory] = useState<CategoryFilter>("all");
  const [expanded, setExpanded] = useState(false);

  const hasOfficeType = selectedType !== OFFICE_TYPES_EN[0];
  const directListConfig = OFFICE_TYPE_DIRECT_LIST[selectedType];
  const isLocationFirst = LOCATION_FIRST_TYPES.has(selectedType);

  const showLevelPicker =
    hasOfficeType && !directListConfig && !isLocationFirst;

  const needsDivision =
    hasOfficeType &&
    !directListConfig &&
    (isLocationFirst ||
      (officeLevel !== "select" && officeLevel !== "central"));

  const needsDistrict =
    needsDivision &&
    Boolean(division) &&
    (isLocationFirst ||
      (officeLevel !== "divisional" &&
        officeLevel !== "select" &&
        officeLevel !== "central"));

  const handleTypeChange = (nextType: string) => {
    setSelectedType(nextType);
    setOfficeLevel("select");
    setDivision("");
    setDistrict("");
    setDirectChoice("");
  };

  const handleLevelChange = (nextLevel: string) => {
    setOfficeLevel(nextLevel as OfficeLevelOption["id"]);
    setDivision("");
    setDistrict("");
  };

  const handleDivisionChange = (nextDivision: string) => {
    setDivision(nextDivision);
    setDistrict("");
  };

  const handleReset = () => {
    setSelectedType(OFFICE_TYPES_EN[0]);
    setOfficeLevel("select");
    setDivision("");
    setDistrict("");
    setDirectChoice("");
  };

  const handleOpenDirectory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasOfficeType) return;
    const url = resolvePortalDirectoryUrl({
      officeType: selectedType,
      officeLevel,
      division,
      district,
      directChoice,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const filteredHotlines =
    category === "all"
      ? EMERGENCY_HOTLINES_EN
      : EMERGENCY_HOTLINES_EN.filter((h) => h.category === category);

  const initialCount = 8;
  const visibleHotlines =
    expanded || category !== "all"
      ? filteredHotlines
      : filteredHotlines.slice(0, initialCount);

  return (
    <section
      id="emergency-numbers"
      className="w-full bg-white py-6 sm:py-8 lg:py-8"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: All National Portals (Cascading Dropdowns) + Quick Links */}
          <div className="lg:col-span-5 rounded-[32px] bg-[#f5f6f3] p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] leading-[1.12] text-[#18260d] m-0">
                  {t("All National Portals")}
                </h2>
                {hasOfficeType && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-11 items-center gap-1 px-3 py-2 rounded-full bg-white hover:bg-[#edf3e7] border-0 text-[12px] font-medium text-[#525252] hover:text-[#18260d] cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{t("Reset")}</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleOpenDirectory} className="flex flex-col">
                {/* Step 1: Office Type */}
                <CascadingSelect
                  id="office-type-select"
                  label={t("Select Office Type")}
                  value={selectedType}
                  onChange={handleTypeChange}
                  options={getOfficeTypeOptions(locale)}
                />

                {/* Step 2a: Direct sub-list (Division Portal / City Corporation / Education Board) */}
                <RevealStep open={Boolean(hasOfficeType && directListConfig)}>
                  <CascadingSelect
                    id="direct-portal-select"
                    label={content(directListConfig?.label ?? "Select Option")}
                    value={directChoice}
                    onChange={setDirectChoice}
                    placeholder={content(
                      directListConfig?.label ?? "Select Option",
                    )}
                    options={getDirectPortalOptions(
                      locale,
                      directListConfig?.options ?? [],
                    )}
                  />
                </RevealStep>

                {/* Step 2b: Office Level (for Museum, Ministry, Directorate, etc.) */}
                <RevealStep open={showLevelPicker}>
                  <CascadingSelect
                    id="office-level-select"
                    label={t("Select Office Level")}
                    value={officeLevel}
                    onChange={handleLevelChange}
                    options={OFFICE_LEVELS_EN.map((lvl) => ({
                      value: lvl.id,
                      label: content(lvl.label),
                    }))}
                  />
                </RevealStep>

                {/* Step 3: Division (appears for Divisional / District / Upazila / Union / Field) */}
                <RevealStep open={needsDivision}>
                  <CascadingSelect
                    id="division-select"
                    label={t("Select Division")}
                    value={division}
                    onChange={handleDivisionChange}
                    placeholder={t("Select Division")}
                    options={getDivisionOptions(locale)}
                  />
                </RevealStep>

                {/* Step 4: District (appears after Division is selected) */}
                <RevealStep open={needsDistrict}>
                  <CascadingSelect
                    id="district-select"
                    label={t("Select District")}
                    value={district}
                    onChange={setDistrict}
                    placeholder={t("Select District")}
                    options={getDistrictOptions(locale, division)}
                  />
                </RevealStep>

                <button
                  type="submit"
                  disabled={!hasOfficeType}
                  className={`mt-3 h-[44px] px-5 rounded-full font-medium text-[14px] border-0 transition-all duration-200 inline-flex items-center justify-center gap-1.5 ${
                    !hasOfficeType
                      ? "bg-[#18260d]/10 text-[#18260d]/40 cursor-not-allowed"
                      : "bg-[#18260d] hover:bg-[#2a3f18] text-white cursor-pointer active:scale-[0.98] shadow-[0_4px_14px_-2px_rgba(24,38,13,0.22)]"
                  }`}
                >
                  <span>{t("Show")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="border-t border-black/[0.06] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
              {QUICK_LINKS_EN.map((link, idx) => {
                const isLastOdd =
                  QUICK_LINKS_EN.length % 2 === 1 &&
                  idx === QUICK_LINKS_EN.length - 1;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between gap-3 px-4 py-3.5 rounded-[22px] bg-white shadow-[0_2px_8px_rgba(24,38,13,0.025)] no-underline transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(24,38,13,0.14)] ${
                      isLastOdd ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src={link.icon}
                        alt=""
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="min-w-0 flex-1 whitespace-normal break-words font-heading text-[14px] font-semibold tracking-[-0.015em] text-[#18260d] leading-[1.35]">
                        {content(link.label)}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#999999] group-hover:text-[#18260d] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-250"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Emergency Numbers */}
          <div className="lg:col-span-7 rounded-[32px] bg-[#f5f6f3] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="font-heading text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] leading-[1.12] text-[#18260d] m-0">
                  {t("Emergency Numbers")}
                </h2>

                <div className="flex flex-wrap items-center gap-1.5">
                  {FILTERS.map((f) => {
                    const active = category === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setCategory(f.id);
                          setExpanded(false);
                        }}
                        className={`min-h-11 min-w-11 justify-center px-3 py-2 rounded-full text-[12.5px] font-medium border-0 cursor-pointer transition-all duration-200 active:scale-[0.97] ${
                          active
                            ? "bg-[#18260d] text-white shadow-[0_2px_10px_rgba(24,38,13,0.18)]"
                            : "bg-white text-[#525252] hover:bg-[#edf3e7] hover:text-[#18260d]"
                        }`}
                      >
                        {content(f.label)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {visibleHotlines.map((item, idx) => (
                  <a
                    key={`${item.number}-${item.label}-${idx}`}
                    href={`tel:${item.number}`}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-[22px] bg-white shadow-[0_2px_8px_rgba(24,38,13,0.025)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(24,38,13,0.14)] no-underline transition-all duration-300 ease-out"
                  >
                    <p className="text-[13.5px] font-medium text-[#18260d] leading-[1.35] m-0 min-w-0">
                      {content(item.label)}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-heading text-[13.5px] font-bold tracking-[-0.01em] shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
                        BADGE_STYLE[item.category]
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{digits(item.number)}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {category === "all" && filteredHotlines.length > initialCount && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2 rounded-full bg-white hover:bg-[#edf3e7] border-0 text-[#18260d] text-[13.5px] font-medium shadow-[0_2px_8px_rgba(24,38,13,0.03)] cursor-pointer transition-all duration-200 active:scale-[0.97]"
                >
                  {expanded ? (
                    <>
                      <span>{t("Show Less")}</span>
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        {t("Show All {count} Numbers", {
                          count: digits(String(filteredHotlines.length)),
                        })}
                      </span>
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
