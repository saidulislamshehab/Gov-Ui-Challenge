"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BANNER_SLIDES } from "@/data/portal-data";

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setActive((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);

  const nextSlide = () =>
    setActive((prev) => (prev + 1) % BANNER_SLIDES.length);

  const slide = BANNER_SLIDES[active];

  const imgEl = (
    <img
      src={slide.image}
      alt={slide.alt}
      className="w-full h-[220px] sm:h-[320px] md:h-[450px] object-cover block"
    />
  );

  return (
    <section
      aria-label="হিরো ব্যানার"
      className="relative w-full h-[220px] sm:h-[320px] md:h-[450px] overflow-hidden bg-[#107c10]"
    >
      {slide.href ? (
        <a
          href={slide.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full h-full"
        >
          {imgEl}
        </a>
      ) : (
        imgEl
      )}

      {/* Prev / Next Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="পূর্ববর্তী ব্যানার"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white inline-flex items-center justify-center cursor-pointer border-0"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="পরবর্তী ব্যানার"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white inline-flex items-center justify-center cursor-pointer border-0"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {BANNER_SLIDES.map((s, idx) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`ব্যানার ${idx + 1}: ${s.alt}`}
            className={`w-2.5 h-2.5 rounded-full border-0 cursor-pointer transition-all ${
              idx === active
                ? "bg-[#00A63E] scale-110 ring-2 ring-white"
                : "bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
