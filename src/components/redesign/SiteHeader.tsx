"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  ChevronDown,
  Globe,
  Home,
  Menu,
  Search,
  X,
} from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam-search";
import { NAV_ITEMS, type NavItem } from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

const OVERFLOW_DESKTOP_IDS = new Set([
  "foreign-investment",
  "law-policy",
  "bangla-ai",
  "office-form",
]);

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, content, t, portalMeta } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [hideUpper, setHideUpper] = useState(false);
  const [upperHeight, setUpperHeight] = useState(66);
  const [searchValue, setSearchValue] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const langRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const upperRef = useRef<HTMLDivElement>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const measureUpper = () => {
      if (upperRef.current) {
        setUpperHeight(upperRef.current.offsetHeight);
      }
      if (window.matchMedia("(min-width: 1280px)").matches) {
        setMobileOpen(false);
      }
    };
    measureUpper();
    window.addEventListener("resize", measureUpper, { passive: true });
    return () => window.removeEventListener("resize", measureUpper);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);

      const delta = currentY - lastScrollYRef.current;
      if (currentY < 80) {
        setHideUpper(false);
      } else if (delta > 6) {
        setHideUpper(true);
        setLangOpen(false);
      } else if (delta < -6) {
        setHideUpper(false);
      }
      lastScrollYRef.current = currentY;
    };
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

  const handleSelectLanguage = (nextLocale: "en" | "bn") => {
    setLocale(nextLocale);
    setLangOpen(false);
  };

  const navItems: NavItem[] = NAV_ITEMS.map((item) => ({
    ...item,
    label: content(item.label),
    columns: item.columns?.map((column) =>
      column.map((subItem) => ({
        ...subItem,
        label: content(subItem.label),
      })),
    ),
  }));
  const overflowNavItems = navItems.filter((item) =>
    OVERFLOW_DESKTOP_IDS.has(item.id),
  );

  const isNavActive = (item: NavItem) => {
    if (item.id === "home") return pathname === "/";
    return false;
  };

  const shouldHideUpper = hideUpper && !mobileOpen && !langOpen;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[transform,background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${scrolled
        ? "bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.06] shadow-[0_8px_32px_rgba(24,38,13,0.08)]"
        : "bg-white border-b border-[#eceee8]"
        } ${shouldHideUpper ? "xl:-translate-y-[var(--upper-nav-h)]" : "translate-y-0"}`}
      style={{
        ["--upper-nav-h" as string]: `${upperHeight}px`,
      }}
    >
      <a href="#main-content" className="skip-link">
        {t("Skip to main content")}
      </a>

      {/* Level 1: Identity (Left) + Rounded Search & Language Dropdown (Right) */}
      <div
        ref={upperRef}
        className={`max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4 min-w-0 transition-opacity duration-250 ease-out ${shouldHideUpper ? "xl:opacity-0 xl:pointer-events-none" : "opacity-100"
          }`}
      >
        {/* Government Identity */}
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 sm:gap-3 no-underline min-w-0 flex-1 md:flex-none group focus-visible:rounded-xl"
        >
          <Image
            src="/images/site/logo.png"
            alt={content("Government emblem of Bangladesh")}
            width={40}
            height={40}
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
          />
          <span className="min-w-0 font-heading text-[13px] sm:text-[19px] font-bold tracking-normal sm:tracking-[-0.03em] text-[#18260d] leading-tight sm:leading-[1.15] whitespace-normal sm:whitespace-nowrap group-hover:text-[#076cea] transition-colors">
            {portalMeta.siteTitle}
          </span>
        </Link>

        {/* Right Controls: Search Bar + EN/BN Dropdown + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 md:flex-1 md:justify-end md:max-w-[520px]">
          <div className="hidden md:block flex-1 max-w-[366px]">
            <BorderBeam
              size="line"
              theme="light"
              colorVariant="colorful"
              duration={3.1}
              borderRadius={20}
            >
              <form
                onSubmit={handleSearch}
                role="search"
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
                  name="key"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={t("Search")}
                  aria-label={t("Search Bangladesh National Portal")}
                  className="w-full h-full bg-transparent border-0 text-[16px] leading-[20px] text-[#18260d] placeholder:text-[#6b7066]"
                />
              </form>
            </BorderBeam>
          </div>

          {/* Language Dropdown */}
          <div ref={langRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t("Select language")}
              className="h-11 px-3 sm:px-3.5 rounded-[20px] bg-white hover:bg-[#fafafa] border-0 text-[#18260d] text-[13px] sm:text-[14px] font-semibold tracking-[0.02em] inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors"
              style={{
                boxShadow:
                  "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
              }}
            >
              <Globe
                className="w-4 h-4 text-[#525252] hidden sm:block"
                aria-hidden="true"
              />
              <span>{locale === "bn" ? "বাংলা" : "EN"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#525252] transition-transform duration-200 ${langOpen ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t("Language options")}
                className="absolute right-0 mt-2 w-[210px] rounded-[16px] bg-white border border-black/8 shadow-[0_12px_32px_-4px_rgba(10,10,10,0.08),0_4px_12px_rgba(10,10,10,0.03)] p-1.5 z-50"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "en"}
                  onClick={() => handleSelectLanguage("en")}
                  className={`w-full min-h-11 flex items-center justify-between gap-2 px-3 py-3 rounded-[10px] text-[#18260d] text-[14px] font-medium border-0 cursor-pointer ${
                    locale === "en" ? "bg-[#edf5e5]" : "bg-transparent hover:bg-[#f5f6f4]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-[#abd37a] text-[#18260d] text-[11px] font-bold">
                      EN
                    </span>
                    <span>{t("English")}</span>
                  </span>
                  {locale === "en" && (
                    <Check className="w-4 h-4 text-[#4f7f22]" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  role="option"
                  aria-selected={locale === "bn"}
                  onClick={() => handleSelectLanguage("bn")}
                  className={`w-full min-h-11 flex items-center justify-between gap-2 px-3 py-3 mt-0.5 rounded-[10px] text-[#18260d] text-[14px] font-medium border-0 cursor-pointer transition-colors ${
                    locale === "bn" ? "bg-[#edf5e5]" : "bg-transparent hover:bg-[#f5f6f4]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-[#f1f3f5] text-[#525252] text-[11px] font-bold">
                      বাংলা
                    </span>
                    <span>বাংলা</span>
                  </span>
                  {locale === "bn" && (
                    <Check className="w-4 h-4 text-[#4f7f22]" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t(mobileOpen ? "Close menu" : "Open menu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="xl:hidden h-11 w-11 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] text-[#18260d] inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar (always visible directly under navbar on mobile) */}
      <div className="md:hidden px-4 pb-3">
        <BorderBeam
          size="line"
          theme="light"
          colorVariant="colorful"
          duration={3.1}
          borderRadius={20}
        >
          <form
            onSubmit={handleSearch}
            role="search"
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
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={t("Search")}
              aria-label={t("Search Bangladesh National Portal")}
              className="w-full h-full bg-transparent border-0 text-[16px] leading-[20px] text-[#18260d] placeholder:text-[#6b7066]"
            />
          </form>
        </BorderBeam>
      </div>

      {/* Level 2: Primary Navigation (Desktop — compact single line with More menu) */}
      <div
        ref={navRef}
        className={`hidden xl:block transition-[border-color,background-color] duration-300 ${scrolled
            ? shouldHideUpper
              ? "bg-transparent border-t border-transparent"
              : "bg-transparent border-t border-black/[0.06]"
            : "bg-white border-t border-[#eceee8]"
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 2xl:px-8">
          <nav
            aria-label={t("Primary navigation")}
            className="flex items-center justify-between gap-2 xl:gap-3 min-h-[48px] py-1"
          >
              <ul className="flex items-center flex-wrap gap-0.5 list-none m-0 p-0 min-w-0">
                {navItems.map((item) => {
                  const hasDropdown = Boolean(item.columns && item.columns.length > 0);
                  const isOpen = openMenuId === item.id;
                  const active = isNavActive(item);

                  return (
                    <li
                      key={item.id}
                      className={`relative ${
                        OVERFLOW_DESKTOP_IDS.has(item.id) ? "hidden 2xl:block" : ""
                      }`}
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
                          className={`inline-flex min-h-11 items-center gap-1 px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${isOpen
                            ? "text-[#076cea] bg-[#f5f6f3]"
                            : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                            }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#6b7066] transition-transform duration-200 ${isOpen ? "rotate-180 text-[#076cea]" : ""
                              }`}
                            aria-hidden="true"
                          />
                        </button>
                      ) : item.isInternal ? (
                        <Link
                          href={item.href}
                          aria-label={item.id === "home" ? t("Home") : undefined}
                          className={`inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none no-underline transition-colors whitespace-nowrap ${active
                            ? "bg-[#edf3e7] text-[#18260d] font-semibold"
                            : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                            }`}
                        >
                          {item.id === "home" ? (
                            <Home className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            item.label
                          )}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3] no-underline transition-colors whitespace-nowrap"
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
                                    className="flex min-h-11 items-center px-3 py-2 rounded-[10px] text-[13.5px] font-medium text-[#18260d] hover:bg-[#edf3e7] no-underline transition-colors leading-[1.35]"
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
                {overflowNavItems.length > 0 && (
                  <li
                    className="relative 2xl:hidden"
                    onMouseLeave={() => setOpenMenuId(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId((prev) => (prev === "more" ? null : "more"))
                      }
                      aria-expanded={openMenuId === "more"}
                      className={`inline-flex min-h-11 items-center gap-1 px-2.5 py-2 rounded-[10px] text-[13.5px] font-medium leading-none border-0 bg-transparent cursor-pointer transition-colors whitespace-nowrap ${openMenuId === "more"
                        ? "text-[#076cea] bg-[#f5f6f3]"
                        : "text-[#0a0a0a] hover:text-[#18260d] hover:bg-[#f5f6f3]"
                        }`}
                    >
                      <span>{t("More")}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#6b7066] transition-transform duration-200 ${openMenuId === "more" ? "rotate-180 text-[#076cea]" : ""
                          }`}
                        aria-hidden="true"
                      />
                    </button>

                    {openMenuId === "more" && (
                      <div className="absolute left-0 top-full pt-2 z-50 min-w-[270px]">
                        <div className="rounded-[16px] bg-white border border-black/8 shadow-[0_12px_32px_-4px_rgba(10,10,10,0.08),0_4px_12px_rgba(10,10,10,0.03)] p-2 flex flex-col gap-0.5">
                          {overflowNavItems.map((moreItem) => (
                            <div key={moreItem.id} className="flex flex-col">
                              <a
                                href={moreItem.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-11 items-center px-3 py-2 rounded-[10px] text-[13.5px] font-medium text-[#18260d] hover:bg-[#edf3e7] no-underline transition-colors"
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
                                      className="flex min-h-11 items-center px-3 py-1.5 rounded-[8px] text-[12.5px] text-[#525252] hover:bg-[#f5f6f3] hover:text-[#18260d] no-underline transition-colors"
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
                )}
              </ul>

              <Link
                href="/pages/photo-galleries"
                className={`inline-flex min-h-11 items-center px-4 py-2 rounded-[20px] text-[13px] font-semibold no-underline transition-colors whitespace-nowrap shrink-0 ${pathname === "/pages/photo-galleries"
                  ? "bg-[#abd37a] text-[#18260d]"
                  : "bg-[#f5f6f3] text-[#18260d] hover:bg-[#edf3e7]"
                  }`}
              >
                {t("Photo Gallery")}
              </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`xl:hidden overflow-hidden bg-white transition-[max-height,opacity] duration-200 ease-out ${
          mobileOpen
            ? "max-h-[80vh] border-t border-[#eceee8] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-h-[80vh] overflow-y-auto px-4 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            {navItems.map((item) => {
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
                        className="w-full min-h-11 flex items-center justify-between px-3 py-3 rounded-[10px] text-[15px] font-medium text-[#18260d] bg-transparent border-0 cursor-pointer text-left"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""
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
                              className="flex min-h-11 items-center px-3 py-2 rounded-[8px] text-[14px] text-[#525252] hover:bg-[#edf3e7] hover:text-[#18260d] no-underline"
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
                      className="flex min-h-11 items-center px-3 py-3 rounded-[10px] text-[15px] font-medium text-[#18260d] hover:bg-[#f5f6f3] no-underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center px-3 py-3 rounded-[10px] text-[15px] font-medium text-[#18260d] hover:bg-[#f5f6f3] no-underline"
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
                {t("Photo Gallery")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
