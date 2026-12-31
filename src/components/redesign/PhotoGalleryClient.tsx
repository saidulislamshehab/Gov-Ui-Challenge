"use client";

import { useEffect, useMemo, useState } from "react";
import { BorderBeam } from "@/components/ui/border-beam-search";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  Grid3x3,
  Images,
  Layers,
  Search,
} from "lucide-react";
import {
  ALL_GALLERY_PHOTOS_EN,
  GALLERY_ALBUMS_EN,
  type GalleryAlbum,
  type GalleryPhoto,
} from "@/data/portal-en-data";
import { Breadcrumbs } from "./Breadcrumbs";
import { ImageLightbox } from "./ImageLightbox";

export function PhotoGalleryClient() {
  const searchParams = useSearchParams();
  const [view, setView] = useState<"albums" | "photos">("albums");
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("-1");
  const [pageSize, setPageSize] = useState("10");

  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number;
    albumHref?: string;
    lastUpdated?: string;
  } | null>(null);

  // Support deep linking from homepage cards (?album=<id>)
  useEffect(() => {
    const albumId = searchParams.get("album");
    if (!albumId) return;
    const found = GALLERY_ALBUMS_EN.find((a) => a.id === albumId);
    if (found) {
      setLightboxState({
        photos: found.photos,
        index: 0,
        albumHref: found.href,
        lastUpdated: found.lastUpdated,
      });
    }
  }, [searchParams]);

  const filteredAlbums = useMemo(() => {
    let list = [...GALLERY_ALBUMS_EN];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((a) => a.title.toLowerCase().includes(q));
    }
    if (orderBy === "title_en") {
      list.sort((a, b) => a.title.localeCompare(b.title, "en"));
    }
    return list.slice(0, Number(pageSize));
  }, [search, orderBy, pageSize]);

  const filteredPhotos = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? ALL_GALLERY_PHOTOS_EN.filter(
          (p) =>
            p.albumTitle.toLowerCase().includes(q) ||
            p.alt.toLowerCase().includes(q)
        )
      : ALL_GALLERY_PHOTOS_EN;
    if (orderBy === "title_en") {
      return [...list].sort((a, b) => a.albumTitle.localeCompare(b.albumTitle, "en"));
    }
    return list;
  }, [search, orderBy]);

  const openAlbum = (album: GalleryAlbum) => {
    setLightboxState({
      photos: album.photos,
      index: 0,
      albumHref: album.href,
      lastUpdated: album.lastUpdated,
    });
  };

  const openPhoto = (idx: number) => {
    setLightboxState({
      photos: filteredPhotos,
      index: idx,
    });
  };

  const totalCount =
    view === "albums" ? filteredAlbums.length : filteredPhotos.length;

  return (
    <div className="w-full">
      {/* Hero / Page Intro Band (#ffffff) */}
      <section className="w-full bg-white pt-10 sm:pt-14 pb-10 border-b border-[#eceee8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Photo Gallery" }]}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf3e7] border border-[#ddebc8] text-[#18260d] text-[12.5px] font-semibold mb-4">
                <Images className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {GALLERY_ALBUMS_EN.length} albums ·{" "}
                  {ALL_GALLERY_PHOTOS_EN.length} photographs
                </span>
              </span>
              <h1 className="font-heading text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.08] text-[#18260d] m-0">
                Photo Gallery
              </h1>
              <p className="text-[16px] sm:text-[17px] text-[#525252] leading-[1.55] m-0 mt-3">
                Explore authentic photography albums from the Bangladesh
                National Portal showcasing national landmarks, heritage, winter
                mornings, Sundarbans, and Cox&apos;s Bazar.
              </p>
            </div>

            {/* View Switcher */}
            <div
              className="flex items-center gap-1.5 bg-[#f5f6f3] p-1.5 rounded-[24px] shrink-0 self-start lg:self-auto"
              style={{
                boxShadow: "inset 0 0 0 1px rgba(24,38,13,0.08)",
              }}
            >
              <button
                type="button"
                onClick={() => setView("albums")}
                className={`inline-flex items-center gap-2 h-[38px] px-4 rounded-[20px] text-[14px] font-medium border-0 cursor-pointer transition-colors ${
                  view === "albums"
                    ? "bg-white text-[#18260d]"
                    : "bg-transparent text-[#525252] hover:text-[#18260d]"
                }`}
                style={
                  view === "albums"
                    ? {
                        boxShadow:
                          "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                      }
                    : undefined
                }
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Albums ({GALLERY_ALBUMS_EN.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setView("photos")}
                className={`inline-flex items-center gap-2 h-[38px] px-4 rounded-[20px] text-[14px] font-medium border-0 cursor-pointer transition-colors ${
                  view === "photos"
                    ? "bg-white text-[#18260d]"
                    : "bg-transparent text-[#525252] hover:text-[#18260d]"
                }`}
                style={
                  view === "photos"
                    ? {
                        boxShadow:
                          "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                      }
                    : undefined
                }
              >
                <Grid3x3 className="w-4 h-4" aria-hidden="true" />
                <span>All Photos ({ALL_GALLERY_PHOTOS_EN.length})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Band (#f5f6f3 warm-sage alternating section) */}
      <section className="w-full bg-[#f5f6f3] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="w-full md:w-[320px]">
              <BorderBeam
                size="line"
                theme="light"
                colorVariant="colorful"
                duration={3.1}
                borderRadius={20}
              >
                <div
                  className="relative flex items-center w-full h-[42px] rounded-[20px] px-[13px] gap-[10px]"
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
                    id="search"
                    name="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search"
                    aria-label="Search photo gallery"
                    className="w-full h-full bg-transparent border-0 text-[15px] leading-[18px] text-[#18260d] placeholder:text-[#6b7066] focus:outline-none focus-visible:outline-none"
                  />
                </div>
              </BorderBeam>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[14px] text-[#18260d]">
              <label className="inline-flex items-center gap-2">
                <span className="text-[#525252]">Order by</span>
                <select
                  id="orderBySelect"
                  name="orderBy"
                  value={orderBy}
                  onChange={(e) => setOrderBy(e.target.value)}
                  className="h-[42px] px-4 py-0 leading-normal rounded-[20px] bg-white border-0 text-[14px] text-[#18260d] font-medium focus:outline-none focus-visible:outline-none cursor-pointer"
                  style={{
                    boxShadow:
                      "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                  }}
                >
                  <option value="-1">Default</option>
                  <option value="title_en">Title</option>
                  <option value="photo_gallery_type">Photo Gallery Type</option>
                </select>
              </label>

              {view === "albums" && (
                <label className="inline-flex items-center gap-2">
                  <span className="text-[#525252]">Page items</span>
                  <select
                    id="pageSizeSelect"
                    name="pageSize"
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value)}
                    className="h-[42px] px-4 py-0 leading-normal rounded-[20px] bg-white border-0 text-[14px] text-[#18260d] font-medium focus:outline-none focus-visible:outline-none cursor-pointer"
                    style={{
                      boxShadow:
                        "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                    }}
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </label>
              )}
            </div>
          </div>

          {/* Content Grid */}
          {totalCount === 0 ? (
            <div className="rounded-[24px] bg-white border border-[#e5e5e5] p-14 text-center">
              <p className="text-[15px] text-[#525252] m-0">
                No galleries match &ldquo;{search}&rdquo;.
              </p>
            </div>
          ) : view === "albums" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAlbums.map((album) => (
                <article
                  key={album.id}
                  className="group flex flex-col p-3.5 rounded-[24px] bg-white border border-[#eceee8] hover:shadow-[-12px_12px_42px_rgba(132,132,132,0.18)] transition-all"
                >
                  <button
                    type="button"
                    onClick={() => openAlbum(album)}
                    className="block w-full p-0 border-0 bg-transparent cursor-pointer text-left"
                    aria-label={`Open ${album.title} album (${album.photos.length} ${
                      album.photos.length === 1 ? "photo" : "photos"
                    })`}
                  >
                    <div className="relative rounded-[16px] overflow-hidden bg-[#f5f6f3] aspect-[4/3]">
                      <img
                        src={album.cover}
                        alt={album.title}
                        className="w-full h-full object-cover block transition-transform duration-400 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-white/95 text-[#18260d] text-[12px] font-semibold border border-black/5">
                        <Images className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {album.photos.length}{" "}
                          {album.photos.length === 1 ? "photo" : "photos"}
                        </span>
                      </span>
                    </div>
                  </button>

                  <div className="pt-4 px-1 pb-1 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <h2 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#18260d] m-0 leading-[1.2]">
                        {album.title}
                      </h2>
                      <p className="text-[12.5px] text-[#6b7066] m-0 mt-1.5 inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{album.lastUpdated}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#f0f1ed]">
                      <button
                        type="button"
                        onClick={() => openAlbum(album)}
                        className="h-9 px-4 rounded-[10px] bg-[#abd37a] hover:bg-[#e7f2d5] text-[#18260d] text-[13.5px] font-medium border-0 cursor-pointer transition-colors"
                      >
                        View
                      </button>
                      <a
                        href={album.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#525252] hover:text-[#076cea] no-underline transition-colors"
                      >
                        <span>Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  onClick={() => openPhoto(idx)}
                  className="group p-2.5 rounded-[20px] bg-white border border-[#eceee8] hover:shadow-[-10px_10px_32px_rgba(132,132,132,0.16)] cursor-pointer text-left transition-all"
                  aria-label={`View ${photo.alt}`}
                >
                  <div className="rounded-[14px] overflow-hidden bg-[#f5f6f3] aspect-[4/3]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover block transition-transform duration-400 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-2.5 px-1 pb-0.5 flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-[#18260d] truncate">
                      {photo.albumTitle}
                    </span>
                    <span className="text-[12px] text-[#6b7066] shrink-0">
                      Open
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Pagination & Entry Count (preserving exact English portal text) */}
          <div className="mt-12 pt-6 border-t border-[#e1e5dc] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <ul className="flex items-center gap-1.5 list-none m-0 p-0">
              <li>
                <span
                  aria-current="page"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#18260d] text-white text-[14px] font-semibold"
                >
                  1
                </span>
              </li>
            </ul>

            <p className="text-[13.5px] text-[#525252] m-0">
              {search.trim().length > 0
                ? `Showing ${totalCount > 0 ? 1 : 0} to ${totalCount} matching ${
                    view === "albums" ? "entries" : "photographs"
                  }`
                : view === "albums"
                ? `Showing ${totalCount > 0 ? 1 : 0} to ${totalCount} of total ${GALLERY_ALBUMS_EN.length} entries`
                : `Showing ${totalCount > 0 ? 1 : 0} to ${totalCount} of total ${ALL_GALLERY_PHOTOS_EN.length} photographs`}
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxState && (
        <ImageLightbox
          photos={lightboxState.photos}
          currentIndex={lightboxState.index}
          albumHref={lightboxState.albumHref}
          lastUpdated={lightboxState.lastUpdated}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(nextIdx) =>
            setLightboxState((prev) =>
              prev ? { ...prev, index: nextIdx } : null
            )
          }
        />
      )}
    </div>
  );
}
