"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Images, PlayCircle, X } from "lucide-react";
import { HOME_PREVIEW_ALBUMS_EN, VIDEO_ITEMS_EN } from "@/data/portal-en-data";

export function HomePhotoGallery() {
  const [tab, setTab] = useState<"photo" | "video">("photo");
  const [videoId, setVideoId] = useState<string | null>(null);

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#076cea] m-0 mb-3">
              Discover Bangladesh
            </p>
            <h2 className="font-heading text-[32px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#18260d] m-0">
              Photo Gallery
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("photo")}
              className={`h-10 px-5 rounded-[12px] text-[14px] font-medium border cursor-pointer transition-colors ${
                tab === "photo"
                  ? "bg-[#18260d] text-white border-[#18260d]"
                  : "bg-[#fafafa] text-[#525252] border-[#e5e5e5] hover:bg-[#edf3e7] hover:text-[#18260d]"
              }`}
            >
              Photo
            </button>
            <button
              type="button"
              onClick={() => setTab("video")}
              className={`h-10 px-5 rounded-[12px] text-[14px] font-medium border cursor-pointer transition-colors ${
                tab === "video"
                  ? "bg-[#18260d] text-white border-[#18260d]"
                  : "bg-[#fafafa] text-[#525252] border-[#e5e5e5] hover:bg-[#edf3e7] hover:text-[#18260d]"
              }`}
            >
              Video
            </button>
          </div>
        </div>

        {tab === "photo" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {HOME_PREVIEW_ALBUMS_EN.map((album) => (
                <Link
                  key={album.id}
                  href={`/pages/photo-galleries?album=${album.id}`}
                  className="group flex flex-col p-3.5 rounded-[24px] bg-white border border-[#eceee8] hover:shadow-[-12px_12px_42px_rgba(132,132,132,0.18)] no-underline transition-all"
                >
                  <div className="rounded-[16px] overflow-hidden bg-[#f5f6f3] aspect-[4/3]">
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-4 px-1 pb-1 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[#18260d] m-0 group-hover:text-[#076cea] transition-colors">
                        {album.title}
                      </h3>
                      <p className="text-[13px] text-[#6b7066] m-0 mt-0.5 inline-flex items-center gap-1.5">
                        <Images className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {album.photos.length}{" "}
                          {album.photos.length === 1 ? "photo" : "photos"}
                        </span>
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[#6b7066] group-hover:text-[#076cea] group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link href="/pages/photo-galleries" className="beady-btn-primary">
                <span>All Photo Gallery</span>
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
                className="group text-left p-3.5 rounded-[24px] bg-white border border-[#eceee8] hover:shadow-[-12px_12px_42px_rgba(132,132,132,0.18)] cursor-pointer transition-all"
              >
                <div className="relative rounded-[16px] overflow-hidden bg-black aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                    <PlayCircle className="w-12 h-12 text-white" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-heading text-[17px] font-bold tracking-[-0.02em] text-[#18260d] m-0 pt-4 px-1 pb-1">
                  {video.title}
                </h3>
              </button>
            ))}
          </div>
        )}

        {/* Video Modal */}
        {videoId && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Video player"
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setVideoId(null)}
          >
            <div
              className="relative w-full max-w-[880px] rounded-[20px] overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVideoId(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border-0 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="Beautiful Bangladesh - Land Of Stories"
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
