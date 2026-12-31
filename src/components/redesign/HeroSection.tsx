"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";
import { HERO_BANNERS, SITE_STATS } from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

export function HeroSection() {
  const { content, number, t } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_BANNERS.length);

  useEffect(() => {
    if (paused || userPaused || focusPaused || prefersReducedMotion) return;
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [active, focusPaused, paused, prefersReducedMotion, userPaused]);

  return (
    <section className="w-full bg-white pt-5 sm:pt-6 pb-12 sm:pb-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") goPrev();
            if (event.key === "ArrowRight") goNext();
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setFocusPaused(true)}
          onBlurCapture={(event) => {
            if (
              !(event.relatedTarget instanceof Node) ||
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setFocusPaused(false);
            }
          }}
        >
          <div className="relative -mx-4 sm:mx-0 rounded-none sm:rounded-[28px] overflow-hidden aspect-[14/5] bg-[#edf3e7] ring-1 ring-inset ring-[#18260d]/[0.06] sm:shadow-[0_12px_32px_rgba(24,38,13,0.08)]">
            {HERO_BANNERS.map((slide, idx) => {
              const isActive = idx === active;
              const media = (
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    fill
                    src={slide.image}
                    alt={content(slide.alt)}
                    sizes="(max-width: 1320px) 100vw, 1320px"
                    loading={isActive ? "eager" : "lazy"}
                    fetchPriority={isActive ? "high" : "auto"}
                    className={`w-full h-full object-contain object-center block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "sm:scale-100 sm:group-hover:scale-[1.015]"
                        : "sm:scale-[1.03]"
                    }`}
                  />
                  <span className="hidden sm:inline-flex absolute right-4 bottom-4 z-20 items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-[#18260d] text-[13px] font-medium shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:bg-[#abd37a]">
                    <span>{content(slide.title)}</span>
                    {slide.href && (
                      <ExternalLink
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </div>
              );
              const layerClass = `absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`;

              return slide.href ? (
                <a
                  key={slide.id}
                  href={slide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`${layerClass} block group`}
                >
                  {media}
                </a>
              ) : (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={layerClass}
                >
                  {media}
                </div>
              );
            })}

            <button
              type="button"
              onClick={goPrev}
              aria-label={t("Previous highlight")}
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:inline-flex w-11 h-11 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-black/10 text-[#18260d] shadow-[0_4px_14px_rgba(0,0,0,0.14)] items-center justify-center cursor-pointer transition-all duration-200 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t("Next highlight")}
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 hidden sm:inline-flex w-11 h-11 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-black/10 text-[#18260d] shadow-[0_4px_14px_rgba(0,0,0,0.14)] items-center justify-center cursor-pointer transition-all duration-200 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3.5 px-1 flex flex-wrap items-center justify-center sm:justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t("Previous highlight")}
                className="w-11 h-11 rounded-full bg-[#f5f6f3] hover:bg-[#edf3e7] border-0 text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="max-w-[100px] text-center text-[12px] font-semibold leading-[1.3] text-[#18260d]">
                {content(HERO_BANNERS[active].title)}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label={t("Next highlight")}
                className="w-11 h-11 rounded-full bg-[#f5f6f3] hover:bg-[#edf3e7] border-0 text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="hidden sm:flex flex-wrap items-center gap-1.5">
              {HERO_BANNERS.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={t("View highlight: {title}", {
                    title: content(slide.title),
                  })}
                  aria-current={idx === active ? "true" : undefined}
                  className={`min-h-11 px-3.5 py-2 rounded-full text-[12.5px] font-medium border-0 cursor-pointer transition-all duration-300 ease-out active:scale-[0.97] ${
                    idx === active
                      ? "bg-[#18260d] text-white shadow-[0_2px_10px_rgba(24,38,13,0.18)]"
                      : "bg-[#f5f6f3] text-[#525252] hover:bg-[#edf3e7] hover:text-[#18260d]"
                  }`}
                >
                  {content(slide.title)}
                </button>
              ))}
            </div>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={t(
                  userPaused
                    ? "Resume highlight rotation"
                    : "Pause highlight rotation",
                )}
                aria-pressed={userPaused}
                title={t(
                  userPaused
                    ? "Resume highlight rotation"
                    : "Pause highlight rotation",
                )}
                className="w-11 h-11 rounded-full bg-[#f5f6f3] hover:bg-[#edf3e7] border-0 text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95"
              >
                {userPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        <div
          aria-label={t("Portal statistics")}
          className="mt-8 sm:mt-12 sm:border-t sm:border-[#e1e5dc] sm:pt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-y-6 sm:gap-x-2"
        >
          {SITE_STATS.map((stat, idx) => {
            const isLastOdd = idx === SITE_STATS.length - 1;
            return (
              <a
                key={stat.label}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col items-center sm:items-start justify-center sm:justify-start text-center sm:text-left px-3 py-4 sm:py-0 sm:px-4 lg:px-5 rounded-[20px] sm:rounded-none bg-[#f5f6f3] sm:bg-transparent min-w-0 no-underline ${
                  isLastOdd ? "col-span-2 sm:col-span-1" : ""
                } ${
                  idx > 0 ? "lg:border-l border-[#e1e5dc]" : "lg:pl-0"
                }`}
              >
                <span className="font-heading text-[26px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#18260d] group-hover:text-[#2e4a17] transition-colors leading-none">
                  {number(Number(stat.count))}
                </span>
                <span className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-[13px] leading-[1.35] text-[#525252] group-hover:text-[#0a0a0a] transition-colors">
                  {content(stat.label)}
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-9 pt-7 border-t border-[#eceee8] flex flex-wrap items-center justify-center gap-3">
          <a href="#government-services" className="beady-btn-primary">
            <span>{t("Explore e-Services")}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#emergency-numbers"
            onClick={(event) => {
              event.preventDefault();
              document
                .getElementById("emergency-numbers")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="beady-btn-secondary"
          >
            <span>{t("Emergency Numbers")}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
