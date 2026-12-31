"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/components/redesign/LanguageProvider";

export function SiteFooter() {
  const { t, portalMeta } = useLanguage();
  return (
    <footer className="site-footer w-full bg-white border-t border-[#eceee8] pt-3 pb-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-5">
        {/* Official Bangladesh Heritage Footer Illustration Strip */}
        <div
          aria-hidden="true"
          className="w-full h-[64px] sm:h-[96px] md:h-[116px] flex items-end justify-between gap-2 border-b-[3px] border-[#107c10] mb-10 sm:mb-12 overflow-hidden select-none pointer-events-none"
        >
          <div className="relative h-full w-[48%] shrink-0">
            <Image
              fill
              src="/images/site/left-footer.png"
              alt={t("Decorative Left")}
              sizes="(max-width: 768px) 48vw, 640px"
              className="object-contain object-bottom"
            />
          </div>
          <div className="relative h-full w-[48%] shrink-0">
            <Image
              fill
              src="/images/site/right-footer.png"
              alt={t("Decorative Right")}
              sizes="(max-width: 768px) 48vw, 640px"
              className="object-contain object-bottom"
              style={{ transform: "scaleX(-1)" }}
            />
          </div>
        </div>

        {/* Top Row: Brand Identity + Date Pill */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-[14px] bg-[#edf3e7] border border-[#ddebc8] flex items-center justify-center shrink-0">
              <Image
                src="/images/site/logo.png"
                alt={t("Government emblem of Bangladesh")}
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
            </div>
            <div>
              <p className="font-heading text-[20px] font-bold tracking-[-0.03em] text-[#18260d] m-0 leading-[1.15]">
                {portalMeta.siteTitle}
              </p>
              <p className="text-[14px] text-[#525252] m-0 mt-1">
                {portalMeta.siteSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 h-[42px] px-4 rounded-full bg-[#edf3e7] text-[#14261c] text-[13.5px] font-medium">
              <Calendar className="w-4 h-4 text-[#4f7f22]" aria-hidden="true" />
              <span>{portalMeta.date}</span>
            </span>
          </div>
        </div>

        {/* Middle Row: Beady.ai-style 4 Pastel Rounded Cards (6-col Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-12">
          {/* Card 1: Citizen Services (#edf3e7 Sage, spans 2 cols) */}
          <div className="lg:col-span-2 rounded-[18px] bg-[#edf3e7] p-6">
            <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-[#18260d] m-0 mb-4">
              {t("Citizen Services")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              <a
                href="https://bangladesh.gov.bd/views/all-eservices-in-bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("All e-Services")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/service-sectors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Service Sectors")}
              </a>
              <a
                href="https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Mobile Services")}
              </a>
              <a
                href="https://bangladesh.gov.bd/pages/np-services"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Passport & Visa")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/gurd-files-category"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Digital GURD File")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/sps-data"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Service Simplification")}
              </a>
            </div>
          </div>

          {/* Card 2: Government & Offices (#e3f0fe Sky Blue, spans 2 cols) */}
          <div className="lg:col-span-2 rounded-[18px] bg-[#e3f0fe] p-6">
            <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-[#18260d] m-0 mb-4">
              {t("Government & Offices")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              <a
                href="https://bangabhaban.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("President's Office")}
              </a>
              <a
                href="https://pmo.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Prime Minister's Office")}
              </a>
              <a
                href="https://cabinet.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Cabinet Division")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/ministry-and-directorate-list"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Ministries & Divisions")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/directorates-n-others"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Directorates")}
              </a>
              <a
                href="https://bangladesh.gov.bd/views/district-list"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("District Portals")}
              </a>
            </div>
          </div>

          {/* Card 3: Trade & Law (#f6f0e4 Warm Sand, 1 col) */}
          <div className="rounded-[18px] bg-[#f6f0e4] p-6">
            <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-[#18260d] m-0 mb-4">
              {t("Trade & Law")}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px]">
              <a
                href="https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Foreign Investment")}
              </a>
              <a
                href="https://tcb.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("TCB Bangladesh")}
              </a>
              <a
                href="http://bdlaws.minlaw.gov.bd/?language=bangla&page=home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Codes & Laws")}
              </a>
              <a
                href="https://www.bb.org.bd/en/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Exchange Rate")}
              </a>
            </div>
          </div>

          {/* Card 4: Portal & Access (#f1f3f5 Cool Slate, 1 col) */}
          <div className="rounded-[18px] bg-[#f1f3f5] p-6">
            <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-[#18260d] m-0 mb-4">
              {t("Portal & Access")}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px]">
              <Link
                href="/"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Home")}
              </Link>
              <Link
                href="/pages/photo-galleries"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Photo Gallery")}
              </Link>
              <a
                href="https://bangla.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Bangla AI Tools")}
              </a>
              <a
                href="https://www.nvaccess.org/files/nvda/releases/2020.4/nvda_2020.4.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525252] hover:text-[#18260d] no-underline transition-colors"
              >
                {t("Screen Reader")}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Implementation Row */}
        <div className="pt-6 pb-14 md:pb-4 md:pr-28 border-t border-black/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-[13.5px] text-[#525252] leading-[1.55]">
            <p className="m-0 font-medium text-[#18260d]">
              {portalMeta.copyright}
            </p>
            <p className="m-0">{portalMeta.lastUpdated}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[13px] text-[#525252]">
              {portalMeta.planningCredit}
            </span>
            <Image
              src="/images/site/a2iset.png"
              alt={t("a2i, Cabinet Division, ICT Division, and UNDP")}
              width={6189}
              height={1330}
              sizes="167px"
              className="h-9 max-w-full w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
