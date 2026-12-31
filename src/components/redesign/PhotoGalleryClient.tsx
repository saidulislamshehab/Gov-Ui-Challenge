"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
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
  SITE_STATS,
  type GalleryAlbum,
  type GalleryPhoto,
} from "@/data/portal-en-data";
import { Breadcrumbs } from "./Breadcrumbs";
import { ImageLightbox } from "./ImageLightbox";
import { useLanguage } from "@/components/redesign/LanguageProvider";

export function PhotoGalleryLoading() {
  const { t } = useLanguage();
  return (
    <div className="max-w-[1320px] mx-auto px-5 py-20 text-[#525252]">
      {t("Loading photo gallery...")}
    </div>
  );
}

export function PhotoGalleryClient() {
  const { locale, content, date, number, t } = useLanguage();
  const searchParams = useSearchParams();
  const [view, setView] = useState<"albums" | "photos">("albums");
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("-1");
  const [pageSize, setPageSize] = useState("6");
  const [currentPage, setCurrentPage] = useState(1);

  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number;
    albumHref?: string;
    lastUpdated?: string;
  } | null>(null);
  const [dismissedAlbumId, setDismissedAlbumId] = useState<string | null>(null);

  // Support deep linking from homepage cards (?album=<id>) without
  // synchronously updating state inside an effect.
  const albumId = searchParams.get("album");
  const deepLinkedAlbum =
    albumId && albumId !== dismissedAlbumId
      ? GALLERY_ALBUMS_EN.find((album) => album.id === albumId)
      : undefined;
  const activeLightboxState =
    lightboxState ??
    (deepLinkedAlbum
      ? {
          photos: deepLinkedAlbum.photos,
          index: 0,
          albumHref: deepLinkedAlbum.href,
          lastUpdated: deepLinkedAlbum.lastUpdated,
        }
      : null);

  const itemsPerPage = Number(pageSize) || 6;

  const filteredAlbums = useMemo(() => {
    let list = [...GALLERY_ALBUMS_EN];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((a) => content(a.title).toLowerCase().includes(q));
    }
    if (orderBy === "title_en") {
      list.sort((a, b) =>
        content(a.title).localeCompare(content(b.title), locale === "bn" ? "bn" : "en"),
      );
    }
    return list;
  }, [content, locale, search, orderBy]);

  const filteredPhotos = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? ALL_GALLERY_PHOTOS_EN.filter(
          (p) =>
            content(p.albumTitle).toLowerCase().includes(q) ||
            content(p.alt).toLowerCase().includes(q)
        )
      : ALL_GALLERY_PHOTOS_EN;
    if (orderBy === "title_en") {
      return [...list].sort((a, b) =>
        content(a.albumTitle).localeCompare(
          content(b.albumTitle),
          locale === "bn" ? "bn" : "en",
        ),
      );
    }
    return list;
  }, [content, locale, search, orderBy]);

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
  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const paginatedAlbums = filteredAlbums.slice(startIdx, startIdx + itemsPerPage);
  const paginatedPhotos = filteredPhotos.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="w-full">
      {/* Hero / Page Intro Band (#ffffff) */}
      <section className="w-full bg-white pt-10 sm:pt-14 pb-10 border-b border-[#eceee8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Photo Gallery" }]}
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-[680px]">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf3e7] border border-[#ddebc8] text-[#18260d] text-[12.5px] font-semibold mb-4">
                <Images className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t("{count} albums · {photos} photographs", {
                    count: number(GALLERY_ALBUMS_EN.length),
                    photos: number(ALL_GALLERY_PHOTOS_EN.length),
                  })}
                </span>
              </span>
              <h1 className="font-heading text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.08] text-[#18260d] m-0">
                {t("Photo Gallery")}
              </h1>
              <p className="text-[16px] sm:text-[17px] text-[#525252] leading-[1.55] m-0 mt-3">
                {t("Explore authentic photography albums from the Bangladesh National Portal showcasing national landmarks, heritage, winter mornings, Sundarbans, and Cox's Bazar.")}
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
                aria-pressed={view === "albums"}
                onClick={() => {
                  setView("albums");
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-[20px] text-[14px] font-medium border-0 cursor-pointer transition-colors ${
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
                <span>
                  {t("Albums ({count})", {
                    count: number(GALLERY_ALBUMS_EN.length),
                  })}
                </span>
              </button>
              <button
                type="button"
                aria-pressed={view === "photos"}
                onClick={() => {
                  setView("photos");
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-[20px] text-[14px] font-medium border-0 cursor-pointer transition-colors ${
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
                <span>
                  {t("All Photos ({count})", {
                    count: number(ALL_GALLERY_PHOTOS_EN.length),
                  })}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Rounded Stats Bar */}
      <section className="w-full bg-white py-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
          <div
            aria-label={t("Portal statistics")}
            className="rounded-[28px] bg-[#f5f6f3] py-4 px-2 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-y-3"
          >
            {SITE_STATS.map((stat, idx) => {
              const isLastOdd = idx === SITE_STATS.length - 1;
              return (
                <a
                  key={stat.label}
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex min-h-11 flex-col sm:flex-row sm:flex-wrap items-center sm:items-baseline justify-center gap-0.5 sm:gap-x-2 sm:gap-y-0.5 px-2.5 py-2 sm:py-1.5 min-w-0 text-center no-underline group ${
                    isLastOdd ? "col-span-2 sm:col-span-1" : ""
                  } ${idx > 0 ? "lg:border-l lg:border-black/[0.08]" : ""}`}
                >
                  <span className="font-heading text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#18260d] group-hover:text-[#2e4a17] transition-colors leading-none">
                    {number(Number(stat.count))}
                  </span>
                  <span className="text-[11.5px] sm:text-[12px] text-[#525252] leading-tight">
                    {content(stat.label)}
                  </span>
                </a>
              );
            })}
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
                    id="search"
                    name="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder={t("Search")}
                    aria-label={t("Search photo gallery")}
                    className="w-full h-full bg-transparent border-0 text-[16px] leading-[20px] text-[#18260d] placeholder:text-[#6b7066]"
                  />
                </div>
              </BorderBeam>
            </div>

            <div className="flex flex-nowrap items-center justify-between sm:justify-end gap-2 sm:gap-3 text-[13px] sm:text-[14px] text-[#18260d] w-full md:w-auto">
              <label className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0 shrink">
                <span className="text-[#525252]">{t("Order by")}</span>
                <select
                  id="orderBySelect"
                  name="orderBy"
                  value={orderBy}
                  onChange={(e) => {
                    setOrderBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-11 px-2.5 sm:px-4 py-0 leading-normal rounded-[20px] bg-white border-0 text-[13px] sm:text-[14px] text-[#18260d] font-medium cursor-pointer min-w-0 max-w-[140px] sm:max-w-none"
                  style={{
                    boxShadow:
                      "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                  }}
                >
                  <option value="-1">{t("Default")}</option>
                  <option value="title_en">{t("Title")}</option>
                  <option value="photo_gallery_type">{t("Photo Gallery Type")}</option>
                </select>
              </label>

              {view === "albums" && (
                <label className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="text-[#525252]">{t("Page items")}</span>
                  <select
                    id="pageSizeSelect"
                    name="pageSize"
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="h-11 px-2.5 sm:px-4 py-0 leading-normal rounded-[20px] bg-white border-0 text-[13px] sm:text-[14px] text-[#18260d] font-medium cursor-pointer"
                    style={{
                      boxShadow:
                        "inset 0 0 0 1px rgba(24,38,13,0.12), inset 0 0 50px 0 rgba(0,0,0,0.01)",
                    }}
                  >
                    <option value="6">{number(6)}</option>
                    <option value="10">{number(10)}</option>
                    <option value="20">{number(20)}</option>
                    <option value="50">{number(50)}</option>
                  </select>
                </label>
              )}
            </div>
          </div>

          {/* Content Grid */}
          {totalCount === 0 ? (
            <div className="rounded-[28px] bg-white p-14 text-center">
              <p className="text-[15px] text-[#525252] m-0">
                {t("No galleries match “{query}”.", { query: search })}
              </p>
            </div>
          ) : view === "albums" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {paginatedAlbums.map((album, index) => (
                <article key={album.id} className="group flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => openAlbum(album)}
                    className="block w-full p-0 border-0 bg-transparent cursor-pointer text-left"
                    aria-label={t("Open {title} album ({count} photos)", {
                      title: content(album.title),
                      count: number(album.photos.length),
                    })}
                  >
                    <div className="relative rounded-[28px] overflow-hidden aspect-[4/3]">
                      <Image
                        fill
                        src={album.cover}
                        alt={content(album.title)}
                        sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1320px) 50vw, 640px"
                        loading={index === 0 ? "eager" : "lazy"}
                        className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#18260d] text-[12px] font-semibold">
                        <Images className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {t("{count} photos", {
                            count: number(album.photos.length),
                          })}
                        </span>
                      </span>
                    </div>
                  </button>

                  <div className="pt-4 px-1 pb-1 flex flex-col flex-1 justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#18260d] m-0 leading-[1.3] break-words">
                        {content(album.title)}
                      </h2>
                      <p className="text-[12.5px] text-[#6b7066] m-0 mt-1 inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{date(album.lastUpdated)}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openAlbum(album)}
                        className="min-h-11 px-4 py-2 rounded-full bg-[#abd37a] hover:bg-[#cfe6b0] text-[#18260d] text-[13px] font-medium border-0 cursor-pointer transition-colors"
                      >
                        {t("View")}
                      </button>
                      <a
                        href={album.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 px-2 text-[13px] font-medium text-[#525252] hover:text-[#18260d] no-underline transition-colors"
                      >
                        <span>{t("Source")}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {paginatedPhotos.map((photo, idx) => (
                <button
                  key={`${photo.src}-${startIdx + idx}`}
                  type="button"
                  onClick={() => openPhoto(startIdx + idx)}
                  className="group p-0 border-0 bg-transparent cursor-pointer text-left"
                  aria-label={t("View {title}", {
                    title: content(photo.alt),
                  })}
                >
                  <div className="relative rounded-[28px] overflow-hidden aspect-[4/3]">
                    <Image
                      fill
                      src={photo.src}
                      alt={content(photo.alt)}
                      sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1320px) 50vw, 640px"
                      loading={idx === 0 ? "eager" : "lazy"}
                      className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-2.5 px-1 pb-0.5 flex items-center justify-between gap-2">
                    <span className="min-w-0 flex-1 text-[13.5px] font-semibold text-[#18260d] break-words">
                      {content(photo.albumTitle)}
                    </span>
                    <span className="text-[12px] text-[#6b7066] shrink-0">
                      {t("Open")}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Pagination & Entry Count */}
          <div className="mt-12 pt-6 border-t border-[#e1e5dc] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <ul className="flex flex-wrap items-center gap-1.5 list-none m-0 p-0">
              <li>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className={`h-11 px-4 rounded-full text-[13.5px] font-medium border-0 transition-colors ${
                    safePage <= 1
                      ? "bg-[#e8ebe4] text-[#9aa195] cursor-not-allowed"
                      : "bg-white hover:bg-[#edf3e7] text-[#18260d] cursor-pointer"
                  }`}
                >
                  {t("Previous")}
                </button>
              </li>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    aria-current={page === safePage ? "page" : undefined}
                    onClick={() => setCurrentPage(page)}
                    className={`inline-flex items-center justify-center min-w-11 h-11 rounded-full text-[14px] font-semibold border-0 cursor-pointer transition-colors ${
                      page === safePage
                        ? "bg-[#18260d] text-white"
                        : "bg-white hover:bg-[#edf3e7] text-[#18260d]"
                    }`}
                  >
                    {number(page)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className={`h-11 px-4 rounded-full text-[13.5px] font-medium border-0 transition-colors ${
                    safePage >= totalPages
                      ? "bg-[#e8ebe4] text-[#9aa195] cursor-not-allowed"
                      : "bg-white hover:bg-[#edf3e7] text-[#18260d] cursor-pointer"
                  }`}
                >
                  {t("Next")}
                </button>
              </li>
            </ul>

            <p className="text-[13.5px] text-[#525252] m-0">
              {search.trim().length > 0
                ? t("Showing {start} to {end} matching {kind}", {
                    start: number(totalCount > 0 ? startIdx + 1 : 0),
                    end: number(Math.min(startIdx + itemsPerPage, totalCount)),
                    kind:
                      locale === "bn"
                        ? view === "albums"
                          ? "অ্যালবাম"
                          : "ছবি"
                        : view === "albums"
                          ? "entries"
                          : "photographs",
                  })
                : t("Showing {start} to {end} of total {count} {kind}", {
                    start: number(totalCount > 0 ? startIdx + 1 : 0),
                    end: number(Math.min(startIdx + itemsPerPage, totalCount)),
                    count: number(totalCount),
                    kind:
                      locale === "bn"
                        ? view === "albums"
                          ? "অ্যালবাম"
                          : "ছবি"
                        : view === "albums"
                          ? "entries"
                          : "photographs",
                  })}
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxState && (
        <ImageLightbox
          photos={activeLightboxState.photos}
          currentIndex={activeLightboxState.index}
          albumHref={activeLightboxState.albumHref}
          lastUpdated={activeLightboxState.lastUpdated}
          onClose={() => {
            setLightboxState(null);
            if (deepLinkedAlbum) setDismissedAlbumId(deepLinkedAlbum.id);
          }}
          onChangeIndex={(nextIdx) =>
            setLightboxState({
              ...activeLightboxState,
              index: nextIdx,
            })
          }
        />
      )}
    </div>
  );
}
