"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

interface ImageLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number;
  albumHref?: string;
  lastUpdated?: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ImageLightbox({
  photos,
  currentIndex,
  albumHref,
  lastUpdated,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const { content, date, number, t } = useLanguage();
  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowRight") {
        onChangeIndex((currentIndex + 1) % photos.length);
      }
      if (hasMultiple && e.key === "ArrowLeft") {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentIndex, hasMultiple, onChangeIndex, onClose, photos.length]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${content(photo.albumTitle)} ${t("Photo viewer")}`}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (!hasMultiple || touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const diff = endX - touchStartXRef.current;
        if (Math.abs(diff) > 50) {
          onChangeIndex(
            diff < 0
              ? (currentIndex + 1) % photos.length
              : (currentIndex - 1 + photos.length) % photos.length
          );
        }
        touchStartXRef.current = null;
      }}
    >
      {/* Top Bar */}
      <div
        className="max-w-[1200px] w-full mx-auto flex items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-heading text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] m-0 break-words leading-snug !text-white">
            {content(photo.albumTitle)}
          </p>
          <p className="text-[13px] text-white/80 m-0 mt-0.5">
            {t("Photo {index} of {count}", {
              index: number(currentIndex + 1),
              count: number(photos.length),
            })}
            {lastUpdated
              ? ` · ${t("Updated {date}", { date: date(lastUpdated) })}`
              : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {albumHref && (
            <a
              href={albumHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-white/10 hover:bg-white/20 text-white text-[13px] font-medium no-underline transition-colors"
            >
              <span>{t("Original Page")}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close photo viewer")}
            className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border-0 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Frame */}
      <div
        className="relative max-w-[1160px] w-full mx-auto flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-full w-[calc(100%-6rem)] sm:w-[calc(100%-8rem)]">
          <Image
            fill
            src={photo.src}
            alt={content(photo.alt)}
            sizes="(max-width: 768px) calc(100vw - 6rem), (max-width: 1200px) calc(100vw - 8rem), 1160px"
            className="rounded-[20px] object-contain shadow-2xl bg-black/20"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + photos.length) % photos.length)
            }
            aria-label={t("Previous photo")}
            className="absolute left-1 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#abd37a] hover:text-[#18260d] text-white border-0 inline-flex items-center justify-center cursor-pointer transition-colors backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
            aria-label={t("Next photo")}
            className="absolute right-1 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#abd37a] hover:text-[#18260d] text-white border-0 inline-flex items-center justify-center cursor-pointer transition-colors backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div
          className="max-w-[1000px] w-full mx-auto flex items-center justify-center gap-2 overflow-x-auto pb-1"
          onClick={(e) => e.stopPropagation()}
        >
          {photos.map((thumb, idx) => (
            <button
              key={`${thumb.src}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={t("View photo {index}: {title}", {
                index: number(idx + 1),
                title: content(thumb.alt),
              })}
              className={`relative w-16 h-12 rounded-[10px] overflow-hidden border-2 shrink-0 cursor-pointer p-0 transition-all ${
                idx === currentIndex
                  ? "border-[#abd37a] opacity-100 scale-105"
                  : "border-transparent opacity-55 hover:opacity-90"
              }`}
            >
              <Image
                fill
                src={thumb.src}
                alt=""
                sizes="64px"
                className="w-full h-full object-cover block"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
