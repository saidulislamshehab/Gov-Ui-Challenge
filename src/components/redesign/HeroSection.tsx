"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

  const current = HERO_BANNERS[active];

  return (
    <section className="w-full bg-white pt-6 sm:pt-8 pb-12 sm:pb-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        {/* 1. Official Portal Highlights Carousel (directly after navbar) */}
        <div
          className="rounded-[24px] border border-[#e5e5e5] bg-[#f5f6f3] p-2.5 sm:p-3.5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative rounded-[18px] overflow-hidden bg-white border border-[#eceee8]">
            {current.href ? (
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative group"
              >
                <img
                  src={current.image}
                  alt={current.alt}
                  className="w-full h-[210px] sm:h-[320px] lg:h-[420px] object-cover block"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-white/95 text-[#18260d] text-[13px] font-medium shadow-sm border border-[#e5e5e5] opacity-95 group-hover:bg-[#abd37a] transition-colors">
                  <span>{current.title}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ) : (
              <div className="relative">
                <img
                  src={current.image}
                  alt={current.alt}
                  className="w-full h-[210px] sm:h-[320px] lg:h-[420px] object-cover block"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center px-3.5 py-2 rounded-[10px] bg-white/95 text-[#18260d] text-[13px] font-medium shadow-sm border border-[#e5e5e5]">
                  {current.title}
                </span>
              </div>
            )}
          </div>

          {/* Controls Bar */}
          <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {HERO_BANNERS.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View highlight: ${slide.title}`}
                  aria-current={idx === active ? "true" : undefined}
                  className={`h-8 px-3 rounded-[10px] text-[12.5px] font-medium border cursor-pointer transition-colors ${
                    idx === active
                      ? "bg-[#18260d] text-white border-[#18260d]"
                      : "bg-white text-[#525252] border-[#e5e5e5] hover:bg-[#edf3e7] hover:text-[#18260d]"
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
                className="w-10 h-10 rounded-[12px] bg-[#fafafa] hover:bg-[#eeeeee] border border-[#e5e5e5] text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev + 1) % HERO_BANNERS.length)
                }
                aria-label="Next highlight"
                className="w-10 h-10 rounded-[12px] bg-[#fafafa] hover:bg-[#eeeeee] border border-[#e5e5e5] text-[#18260d] inline-flex items-center justify-center cursor-pointer transition-colors"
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
          <Link href="/pages/photo-galleries" className="beady-btn-secondary">
            <span>Photo Gallery</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
