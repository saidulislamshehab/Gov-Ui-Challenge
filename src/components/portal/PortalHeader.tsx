"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, ChevronUp, ChevronDown } from "lucide-react";
import {
  PORTAL_MENUS,
  SITE_DATE_BN,
  SITE_TITLE_BN,
  type MenuItem,
} from "@/data/portal-data";

export function PortalHeader() {
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<"BN" | "EN">("BN");
  const [navExpanded, setNavExpanded] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchKey, setSearchKey] = useState("");

  const visibleMenus = navExpanded ? PORTAL_MENUS : PORTAL_MENUS.slice(0, 9);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchKey.trim();
    if (!q) return;
    window.open(
      `https://bangladesh.gov.bd/site/search?key=${encodeURIComponent(q)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const renderMenuLink = (item: MenuItem) => {
    if (item.isHome) {
      return (
        <Link
          href="/"
          title={item.label}
          className="inline-flex items-center justify-center w-[41px] h-[32px] shrink-0 hover:opacity-85 transition-opacity"
          aria-label={item.label}
        >
          <img
            src="/images/site/home_dark.png"
            alt={item.label}
            className="w-[26px] h-[26px] object-contain"
          />
        </Link>
      );
    }

    if (item.href === "#") {
      return (
        <button
          type="button"
          className="px-3 py-2 text-[14px] leading-[1.2] text-[#111] hover:text-[#008532] whitespace-nowrap cursor-pointer bg-transparent border-0"
        >
          {item.label}
        </button>
      );
    }

    return (
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        className="px-3 py-2 text-[14px] leading-[1.2] text-[#111] hover:text-[#008532] whitespace-nowrap no-underline"
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="w-full bg-white">
      {/* Top Green Utility Bar */}
      <div className="w-full bg-[#00A63E] h-[50px]">
        <div className="max-w-[1425px] mx-auto h-full px-6 md:px-[108px] flex items-center justify-between">
          <div className="text-white text-[14px] font-normal leading-[1.2]">
            {SITE_DATE_BN}
          </div>

          <div className="relative">
            <button
              type="button"
              id="bangladesh-header-widget-current-lang"
              onClick={() => setLangOpen((prev) => !prev)}
              className="bg-white text-[#111] rounded-[4px] h-[34px] px-3 inline-flex items-center gap-2 text-[13px] font-semibold cursor-pointer border-0 shadow-sm hover:bg-[#f5f5f5]"
              aria-expanded={langOpen}
            >
              <span>{lang}</span>
              <img
                src="/images/site/down-arrow.svg"
                alt="Arrow"
                className={`w-[10px] h-[10px] transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-1 w-[130px] bg-white border border-[#d0d0d0] rounded-[4px] shadow-[0_4px_8px_rgba(0,0,0,0.12)] z-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => {
                    setLang("BN");
                    setLangOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-[13px] hover:bg-[#f0f0f0] text-[#111] cursor-pointer bg-white border-0"
                >
                  বাংলা (BN)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLang("EN");
                    setLangOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-[13px] hover:bg-[#f0f0f0] text-[#111] cursor-pointer bg-white border-0"
                >
                  English (EN)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header: Logo, Site Title & Search */}
      <div className="w-full bg-white border-b border-[#f0f0f0]">
        <div className="max-w-[1425px] mx-auto px-6 md:px-[108px] py-2 min-h-[64px] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            title={SITE_TITLE_BN}
            className="inline-flex items-center gap-3 no-underline shrink-0"
          >
            <img
              src="/images/site/logo.png"
              alt="Office Logo"
              className="w-[48px] h-[48px] object-contain"
            />
            <span className="text-[#dc3545] text-[18px] md:text-[20px] font-bold leading-[1.2]">
              {SITE_TITLE_BN}
            </span>
          </Link>

          <form
            onSubmit={handleSearch}
            className="flex items-center w-full sm:w-[340px] md:w-[390px]"
          >
            <input
              type="text"
              name="key"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              placeholder="এখানে খুঁজুন..."
              className="flex-1 h-[36px] px-3 text-[14px] text-[#111] bg-white border border-[#d0d0d0] rounded-l-[4px] outline-none focus:border-[#1568b2]"
            />
            <button
              type="submit"
              aria-label="অনুসন্ধান"
              className="w-[42px] h-[36px] bg-[#1b81dd] hover:bg-[#1568b2] text-white rounded-r-[4px] inline-flex items-center justify-center cursor-pointer border-0 shrink-0"
            >
              <Search className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </form>
        </div>
      </div>

      {/* Floating Navigation Bar Card */}
      <div className="w-full bg-white py-3">
        <div className="max-w-[1209px] mx-auto px-4 md:px-0">
          <nav
            aria-label="প্রধান নেভিগেশন"
            className="relative bg-white rounded-[4px] shadow-[0_4px_8px_rgba(0,0,0,0.1)] border border-[#e6e6e6] px-3 py-2 flex items-start justify-between gap-2"
          >
            <ul className="flex flex-wrap items-center list-none m-0 p-0 gap-y-1 flex-1">
              {visibleMenus.map((item, idx) => (
                <li
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => item.columns && setOpenMenuId(item.id)}
                  onMouseLeave={() => setOpenMenuId(null)}
                >
                  {idx > 0 && (
                    <span
                      className="inline-block w-[1px] h-[18px] bg-[#d0d0d0] mx-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {renderMenuLink(item)}

                  {/* Dropdown Submenu */}
                  {item.columns && openMenuId === item.id && (
                    <div
                      className="absolute left-0 top-full pt-1 z-50"
                      style={{
                        minWidth: item.columns.length > 1 ? "420px" : "210px",
                      }}
                    >
                      <div className="bg-white border border-[#d0d0d0] rounded-[4px] shadow-[0_8px_16px_rgba(0,0,0,0.12)] p-3 grid gap-4"
                        style={{
                          gridTemplateColumns:
                            item.columns.length > 1 ? "1fr 1fr" : "1fr",
                        }}
                      >
                        {item.columns.map((col, colIdx) => (
                          <div key={colIdx} className="flex flex-col gap-1.5">
                            {col.map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[13px] text-[#222] hover:text-[#008532] hover:bg-[#f5f7f5] px-2 py-1 rounded-[2px] no-underline transition-colors"
                              >
                                {sub.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setNavExpanded((prev) => !prev)}
              className="shrink-0 bg-[#0C3576] hover:bg-[#082850] text-white text-[13px] px-3 py-1.5 rounded-[4px] inline-flex items-center gap-1.5 cursor-pointer border-0 mt-0.5"
            >
              {navExpanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>সংক্ষিপ্ত</span>
                </>
              ) : (
                <>
                  <Menu className="w-3.5 h-3.5" />
                  <span>আরও</span>
                  <ChevronDown className="w-3 h-3" />
                </>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
