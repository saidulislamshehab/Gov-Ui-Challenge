"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { HERO_BANNERS, SITE_STATS } from "@/data/portal-en-data";

export function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="w-full bg-white pt-6 sm:pt-8 pb-12 sm:pb-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        {/* 1. Official Portal Highlights Carousel (directly after navbar) */}
        <div
          className="rounded-[32px] border border-[#e5e5e5]/80 bg-[#f5f6f3] p-2.5 sm:p-3.5 shadow-[0_12px_40px_-16px_rgba(24,38,13,0.08)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative rounded-[24px] overflow-hidden bg-white border border-black/[0.05] h-[210px] sm:h-[320px] lg:h-[420px]">
            {HERO_BANNERS.map((slide, idx) => {
              const isActive = idx === active;
              const media = (
                <>
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className={`w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-100 group-hover:scale-[1.015]" : "scale-[1.03]"
                    }`}
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md text-[#18260d] text-[13px] font-medium shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-white/80 transition-all duration-300 group-hover:bg-[#abd37a] group-hover:border-[#abd37a]">
                    <span>{slide.title}</span>
                    {slide.href && (
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                </>
              );

              const layerClass = `absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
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
          </div>

          {/* Controls Bar */}
          <div className="mt-3.5 px-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {HERO_BANNERS.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View highlight: ${slide.title}`}
                  aria-current={idx === active ? "true" : undefined}
                  className={`h-8 px-3.5 rounded-full text-[12.5px] font-medium border cursor-pointer transition-all duration-300 ease-out active:scale-[0.97] ${
                    idx === active
                      ? "bg-[#18260d] text-white border-[#18260d] shadow-[0_2px_10px_rgba(24,38,13,0.18)]"
                      : "bg-white/90 text-[#525252] border-black/[0.08] hover:bg-[#edf3e7] hover:text-[#18260d] hover:border-[#ddebc8]"
                  }`}
                >
                  {slide.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActive(
                    (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
                  )
                }
                aria-label="Previous highlight"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#edf3e7] border border-black/[0.08] text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev + 1) % HERO_BANNERS.length)
                }
                aria-label="Next highlight"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#edf3e7] border border-black/[0.08] text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Hairline-Divided Key Statistics Strip (directly after banner) */}
        <div
          aria-label="Portal statistics"
          className="mt-10 sm:mt-12 border-t border-[#e1e5dc] pt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-y-6"
        >
          {SITE_STATS.map((stat, idx) => (
            <a
              key={stat.label}
              href={stat.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col justify-start px-4 lg:px-5 no-underline ${
                idx > 0 ? "lg:border-l border-[#e1e5dc]" : "lg:pl-0"
              }`}
            >
              <span className="font-heading text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#18260d] group-hover:text-[#076cea] transition-colors leading-none">
                {stat.count}
              </span>
              <span className="mt-2 text-[13px] leading-[1.35] text-[#525252] group-hover:text-[#0a0a0a] transition-colors">
                {stat.label}
              </span>
            </a>
          ))}
        </div>

        {/* 3. Primary Action Buttons */}
        <div className="mt-9 pt-7 border-t border-[#eceee8] flex flex-wrap items-center justify-center gap-3">
          <a href="#government-services" className="beady-btn-primary">
            <span>Explore e-Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#emergency-numbers"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("emergency-numbers")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="beady-btn-secondary"
          >
            <span>Emergency Numbers</span>
          </a>
        </div>
      </div>
    </section>
  );
}
