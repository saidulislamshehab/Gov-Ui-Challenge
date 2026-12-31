"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle, X } from "lucide-react";
import InteractiveBentoGallery, {
  type MediaItemType,
} from "@/components/ui/interactive-bento-gallery";
import { ALL_GALLERY_PHOTOS_EN, VIDEO_ITEMS_EN } from "@/data/portal-en-data";
import { useLanguage } from "@/components/redesign/LanguageProvider";

// Mathematically tight 4-column x 4-row bento grid (16/16 cells, zero gaps)
const BENTO_SPANS = [
  "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  "md:col-span-2 md:row-span-2 sm:col-span-2 sm:row-span-2",
  "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  "md:col-span-2 md:row-span-2 sm:col-span-2 sm:row-span-2",
  "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  "md:col-span-1 md:row-span-1 sm:col-span-1 sm:row-span-1",
  "md:col-span-1 md:row-span-1 sm:col-span-1 sm:row-span-1",
];

export function HomePhotoGallery() {
  const { content, locale, t } = useLanguage();
  const [tab, setTab] = useState<"photo" | "video">("photo");
  const [videoId, setVideoId] = useState<string | null>(null);

  const bentoItems: MediaItemType[] = useMemo(() => {
    const seen = new Set<string>();
    const uniquePhotos = ALL_GALLERY_PHOTOS_EN.filter((photo) => {
      if (seen.has(photo.src)) return false;
      seen.add(photo.src);
      return true;
    });

    return uniquePhotos.slice(0, 7).map((photo, index) => {
      const hoverPhoto = uniquePhotos[index + 7] ?? uniquePhotos[(index + 3) % uniquePhotos.length];
      return {
        id: index + 1,
        type: "image",
        title: content(photo.alt || photo.albumTitle),
        desc: "",
        url: photo.src,
        hoverUrl: hoverPhoto && hoverPhoto.src !== photo.src ? hoverPhoto.src : undefined,
        span: BENTO_SPANS[index] ?? "md:col-span-1 md:row-span-1",
      };
    });
  }, [content]);

  return (
    <section className="w-full bg-white py-6 sm:py-8 lg:py-8">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <h2 className="font-heading text-[32px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18260d] m-0">
            {t("Photo Gallery")}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={tab === "photo"}
              onClick={() => setTab("photo")}
              className={`min-h-11 px-5 py-2 rounded-full text-[14px] font-medium border cursor-pointer transition-all duration-200 ${
                tab === "photo"
                  ? "bg-[#18260d] text-white border-[#18260d] shadow-[0_4px_12px_-2px_rgba(24,38,13,0.2)]"
                  : "bg-[#fafafa] text-[#525252] border-black/[0.08] hover:bg-[#edf3e7] hover:text-[#18260d]"
              }`}
            >
              {t("Photo")}
            </button>
            <button
              type="button"
              aria-pressed={tab === "video"}
              onClick={() => setTab("video")}
              className={`min-h-11 px-5 py-2 rounded-full text-[14px] font-medium border cursor-pointer transition-all duration-200 ${
                tab === "video"
                  ? "bg-[#18260d] text-white border-[#18260d] shadow-[0_4px_12px_-2px_rgba(24,38,13,0.2)]"
                  : "bg-[#fafafa] text-[#525252] border-black/[0.08] hover:bg-[#edf3e7] hover:text-[#18260d]"
              }`}
            >
              {t("Video")}
            </button>
          </div>
        </div>

        {tab === "photo" ? (
          <>
            <InteractiveBentoGallery
              key={locale}
              mediaItems={bentoItems}
            />

            <div className="mt-10 flex justify-center">
              <Link href="/pages/photo-galleries" className="beady-btn-primary">
                <span>{t("All Photo Gallery")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VIDEO_ITEMS_EN.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setVideoId(video.id)}
                className="group relative rounded-[24px] overflow-hidden bg-black aspect-video border-0 p-0 cursor-pointer"
              >
                <Image
                  fill
                  src={video.thumbnail}
                  alt={content(video.title)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                  <PlayCircle className="w-12 h-12 text-white" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Video Modal */}
        {videoId && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("Video player")}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setVideoId(null)}
          >
            <div
              className="relative w-full max-w-[880px] rounded-[24px] overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVideoId(null)}
                aria-label={t("Close video")}
                className="absolute right-3 top-3 z-10 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white border-0 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title={content("Beautiful Bangladesh - Land Of Stories")}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
