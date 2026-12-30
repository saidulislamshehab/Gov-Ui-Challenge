"use client";

import { useState } from "react";
import Link from "next/link";
import { PlayCircle, X } from "lucide-react";
import { HOME_GALLERY_COLUMNS, VIDEO_GALLERY_ITEMS } from "@/data/portal-data";

export function HomeGalleryWidget() {
  const [tab, setTab] = useState<"photo" | "video">("photo");
  const [videoModalId, setVideoModalId] = useState<string | null>(null);

  return (
    <section className="bg-white rounded-[16px] p-5 md:p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
      <h3 className="text-center text-[24px] font-semibold text-[#111] mb-4 m-0">
        ফটোগ্যালারি
      </h3>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setTab("photo")}
          className={`px-6 py-2 rounded-[6px] text-[14px] font-medium cursor-pointer border transition-colors ${
            tab === "photo"
              ? "bg-[#00A63E] text-white border-[#00A63E]"
              : "bg-white text-[#222] border-[#d0d0d0] hover:bg-[#f0f0f0]"
          }`}
        >
          ছবি
        </button>
        <button
          type="button"
          onClick={() => setTab("video")}
          className={`px-6 py-2 rounded-[6px] text-[14px] font-medium cursor-pointer border transition-colors ${
            tab === "video"
              ? "bg-[#00A63E] text-white border-[#00A63E]"
              : "bg-white text-[#222] border-[#d0d0d0] hover:bg-[#f0f0f0]"
          }`}
        >
          ভিডিও
        </button>
      </div>

      {/* Photo Masonry Grid */}
      {tab === "photo" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HOME_GALLERY_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              {col.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-[8px] overflow-hidden border border-[#e0e0e0] bg-[#f5f5f5]"
                  style={{ height: card.height ?? 240 }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 py-2.5">
                    <span className="text-white text-[14px] font-medium">
                      {card.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {VIDEO_GALLERY_ITEMS.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setVideoModalId(video.youtubeId)}
              className="group relative block w-full text-left rounded-[8px] overflow-hidden border border-[#d0d0d0] bg-black p-0 cursor-pointer"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-[200px] object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                <PlayCircle className="w-12 h-12 text-white drop-shadow-md" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-white text-[13px]">
                {video.title}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* CTA Button */}
      <div className="mt-6 flex justify-center">
        <Link
          href="/pages/photo-galleries"
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-[6px] bg-[#00A63E] hover:bg-[#008532] text-white text-[14px] font-medium no-underline transition-colors"
        >
          সকল ফটোগ্যালারি
        </Link>
      </div>

      {/* Video Modal */}
      {videoModalId && (
        <div
          className="fixed inset-0 z-[10000] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setVideoModalId(null)}
        >
          <div
            className="relative w-full max-w-[800px] bg-black rounded-[8px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalId(null)}
              aria-label="ভিডিও বন্ধ করুন"
              className="absolute right-2 top-2 z-10 w-8 h-8 rounded-full bg-black/70 text-white inline-flex items-center justify-center cursor-pointer border-0 hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoModalId}?autoplay=1`}
                title="Beautiful Bangladesh - Land Of Stories"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="border-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
