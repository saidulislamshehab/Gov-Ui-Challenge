"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from "lucide-react";
import { NAV_ITEMS, PORTAL_META, type NavItem } from "@/data/portal-en-data";

const PRIMARY_DESKTOP_NAV = NAV_ITEMS.slice(0, 7);
const OVERFLOW_DESKTOP_NAV = NAV_ITEMS.slice(7);

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [langNotice, setLangNotice] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const langRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) return;
    window.open(
      `https://bangladesh.gov.bd/site/search?key=${encodeURIComponent(q)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSelectBn = () => {
    setLangOpen(false);
    setLangNotice(
      "This redesign currently presents the English edition. Bengali localization is ready to plug in next."
    );
    window.setTimeout(() => setLangNotice(null), 5000);
  };

  const isNavActive = (item: NavItem) => {
    if (item.id === "home") return pathname === "/";
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-250 ${
        scrolled
          ? "shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
          : "border-b border-[#eceee8]"
      }`}
    >
      {/* Level 1: Identity (Left) + Rounded Search & Language Dropdown (Right) */}
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-5 py-3 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Government Identity */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 no-underline min-w-0 flex-1 md:flex-none group focus-visible:rounded-xl"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[10px] sm:rounded-[12px] bg-[#edf3e7] border border-[#ddebc8] flex items-center justify-center shrink-0">
            <img
              src="/images/site/logo.png"
              alt="Government emblem of Bangladesh"
              className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading text-[15px] sm:text-[19px] font-bold tracking-[-0.03em] text-[#18260d] leading-[1.15] truncate group-hover:text-[#076cea] transition-colors">
              {PORTAL_META.siteTitle}
            </span>
            <span className="text-[12px] text-[#525252] leading-[1.3] hidden sm:block truncate">
              {PORTAL_META.siteSubtitle}
            </span>
          </div>
        </Link>

        {/* Right Controls: Search Bar + EN/BN Dropdown + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 md:flex-1 md:justify-end md:max-w-[520px]">
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden md:flex items-center relative flex-1 max-w-[380px]"
          >
            <Search
              className="w-4 h-4 text-[#6b7066] absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              name="key"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={PORTAL_META.searchPlaceholder}
              aria-label="Search Bangladesh National Portal"
              className="w-full h-[46px] pl-11 pr-24 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] text-[14px] text-[#0a0a0a] placeholder:text-[#999999] shadow-[0_1px_0.5px_rgba(29,41,61,0.02)] transition-colors focus:bg-white focus:border-[#a1a1a1] focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 h-[34px] px-3.5 rounded-[8px] bg-[#abd37a] hover:bg-[#e7f2d5] text-[#18260d] text-[13px] font-medium border-0 cursor-pointer transition-colors"
            >
              Search
            </button>
          </form>

          {/* Language Dropdown */}
          <div ref={langRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Select language"
              className="h-[40px] sm:h-[46px] px-2.5 sm:px-3.5 rounded-[10px] sm:rounded-[12px] bg-white hover:bg-[#fafafa] border border-[#e5e5e5] text-[#18260d] text-[13px] sm:text-[14px] font-semibold tracking-[0.02em] inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors shadow-[0_1px_0.5px_rgba(29,41,61,0.02)]"
            >
              <Globe
                className="w-4 h-4 text-[#525252] hidden sm:block"
                aria-hidden="true"
              />
              <span>EN</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#525252] transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 mt-2 w-[210px] rounded-[16px] bg-white border border-black/8 shadow-[0_12px_32px_-4px_rgba(10,10,10,0.08),0_4px_12px_rgba(10,10,10,0.03)] p-1.5 z-50"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected="true"
                  onClick={() => setLangOpen(false)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] bg-[#edf5e5] text-[#18260d] text-[14px] font-medium border-0 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-[#abd37a] text-[#18260d] text-[11px] font-bold">
                      EN
                    </span>
                    <span>English</span>
                  </span>
                  <Check className="w-4 h-4 text-[#4f7f22]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  role="option"
                  aria-selected="false"
                  onClick={handleSelectBn}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 mt-0.5 rounded-[10px] hover:bg-[#f5f6f4] text-[#18260d] text-[14px] font-medium border-0 bg-transparent cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-[#f1f3f5] text-[#525252] text-[11px] font-bold">
                      BN
                    </span>
                    <span>বাংলা</span>
                  </span>
                  <span className="text-[11px] text-[#6b7066]">Soon</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden h-[40px] w-[40px] sm:h-[46px] sm:w-[46px] rounded-[10px] sm:rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] text-[#18260d] inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Honest EN/BN Switch Notice Banner (only shown if user clicks BN) */}
      {langNotice && (
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5 pb-2">
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-[12px] bg-[#f6f0e4] border border-[#e8dcc2] text-[13px] text-[#5c4a2a]"
          >
            <span>{langNotice}</span>
            <button
              type="button"
              onClick={() => setLangNotice(null)}
              aria-label="Dismiss notice"
              className="p-1 rounded-md hover:bg-black/5 border-0 bg-transparent cursor-pointer text-[#5c4a2a]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Level 2: Primary Navigation (Desktop — compact single line with More menu) */}
      <div
        ref={navRef}
        className="hidden lg:block border-t border-[#eceee8] bg-white"
      >
        <div className="max-w-[1320px] mx-auto px-5">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-3 h-[48px]"
          >
            <ul className="flex items-center gap-0.5 list-none m-0 p-0 min-w-0">
              {PRIMARY_DESKTOP_NAV.map((item) => {
                const hasDropdown = Boolean(item.columns && item.columns.length > 0);
                const isOpen = openMenuId === item.id;
                const active = isNavActive(item);

                return (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenMenuId(item.id)}
                    onMouseLeave={() => hasDropdown && setOpenMenuId(null)}
                  >
                    {hasDropdown ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        aria-expanded={isOpen}
                        className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${
                          isOpen
                            ? "text-[#076cea] bg-[#f5f6f3]"
                            : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#6b7066] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#076cea]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ) : item.isInternal ? (
                      <Link
                        href={item.href}
                        className={`inline-flex items-center px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none no-underline transition-colors whitespace-nowrap ${
                          active
                            ? "bg-[#edf3e7] text-[#18260d] font-semibold"
                            : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3] no-underline transition-colors whitespace-nowrap"
                      >
                        {item.label}
                      </a>
                    )}

                    {/* Dropdown Panel */}
                    {hasDropdown && isOpen && item.columns && (
                      <div
                        className="absolute left-0 top-full pt-2 z-50"
                        style={{
                          minWidth: item.columns.length > 1 ? "480px" : "220px",
                        }}
                      >
                        <div
                          className="rounded-[16px] bg-white border border-black/8 shadow-[0_12px_32px_-4px_rgba(10,10,10,0.08),0_4px_12px_rgba(10,10,10,0.03)] p-3 grid gap-3"
                          style={{
                            gridTemplateColumns:
                              item.columns.length > 1 ? "1fr 1fr" : "1fr",
                          }}
                        >
                          {item.columns.map((col, colIdx) => (
                            <div key={colIdx} className="flex flex-col gap-0.5">
                              {col.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-2 rounded-[10px] text-[13.5px] font-medium text-[#18260d] hover:bg-[#edf3e7] no-underline transition-colors leading-[1.35]"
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
                );
              })}

              {/* More Dropdown for remaining official links */}
              <li
                className="relative"
                onMouseEnter={() => setOpenMenuId("more")}
                onMouseLeave={() => setOpenMenuId(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenuId((prev) => (prev === "more" ? null : "more"))
                  }
                  aria-expanded={openMenuId === "more"}
                  className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${
                    openMenuId === "more"
                      ? "text-[#076cea] bg-[#f5f6f3]"
                      : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                  }`}
                >
                  <span>More</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#6b7066] transition-transform duration-200 ${
                      openMenuId === "more" ? "rotate-180 text-[#076cea]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {openMenuId === "more" && (
                  <div className="absolute left-0 top-full pt-2 z-50 min-w-[270px]">
                    <div className="rounded-[16px] bg-white border border-black/8 shadow-[0_12px_32px_-4px_rgba(10,10,10,0.08),0_4px_12px_rgba(10,10,10,0.03)] p-2 flex flex-col gap-0.5">
                      {OVERFLOW_DESKTOP_NAV.map((moreItem) => (
                        <div key={moreItem.id} className="flex flex-col">
                          <a
                            href={moreItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 rounded-[10px] text-[13.5px] font-medium text-[#18260d] hover:bg-[#edf3e7] no-underline transition-colors"
                          >
                            {moreItem.label}
                          </a>
                          {moreItem.columns && (
                            <div className="pl-3 flex flex-col gap-0.5">
                              {moreItem.columns.flat().map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1.5 rounded-[8px] text-[12.5px] text-[#525252] hover:bg-[#f5f6f3] hover:text-[#18260d] no-underline transition-colors"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            </ul>

            <Link
              href="/pages/photo-galleries"
              className={`inline-flex items-center px-3.5 py-1.5 rounded-[10px] text-[13px] font-semibold no-underline transition-colors whitespace-nowrap shrink-0 ${
                pathname === "/pages/photo-galleries"
                  ? "bg-[#abd37a] text-[#18260d]"
                  : "bg-[#f5f6f3] text-[#18260d] hover:bg-[#edf3e7]"
              }`}
            >
              Photo Gallery
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#eceee8] bg-white max-h-[80vh] overflow-y-auto px-4 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <form onSubmit={handleSearch} role="search" className="mb-4 relative">
            <Search
              className="w-4 h-4 text-[#6b7066] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={PORTAL_META.searchPlaceholder}
              aria-label="Search Bangladesh National Portal"
              className="w-full h-[44px] pl-10 pr-20 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] text-[14px] text-[#0a0a0a] focus:bg-white focus:border-[#a1a1a1] focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-[32px] px-3 rounded-[8px] bg-[#abd37a] text-[#18260d] text-[13px] font-medium border-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.columns && item.columns.length > 0);
              const expanded = mobileExpanded === item.id;
              return (
                <li
                  key={item.id}
                  className="border-b border-[#f0f0f0] last:border-0 pb-1"
                >
                  {hasDropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        aria-expanded={expanded}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[#18260d] bg-transparent border-0 cursor-pointer text-left"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expanded && item.columns && (
                        <div className="pl-3 pb-2 flex flex-col gap-0.5">
                          {item.columns.flat().map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-2 rounded-[8px] text-[14px] text-[#525252] hover:bg-[#edf3e7] hover:text-[#18260d] no-underline"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : item.isInternal ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[#18260d] hover:bg-[#f5f6f3] no-underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[#18260d] hover:bg-[#f5f6f3] no-underline"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/pages/photo-galleries"
                onClick={() => setMobileOpen(false)}
                className="beady-btn-primary w-full"
              >
                Photo Gallery
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
