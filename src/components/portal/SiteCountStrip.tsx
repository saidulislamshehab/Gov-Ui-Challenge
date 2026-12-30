import { SITE_COUNTS } from "@/data/portal-data";

export function SiteCountStrip() {
  return (
    <section
      aria-label="পোর্টাল পরিসংখ্যান"
      className="w-full bg-[#f0f0f0] border-y border-[#e0e0e0]"
    >
      <div className="max-w-[1425px] mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
        {SITE_COUNTS.map((item, idx) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 py-4 px-2 no-underline hover:bg-[#e7e7e7] transition-colors min-h-[72px] ${
              idx > 0 ? "lg:border-l border-[#d0d0d0]" : ""
            }`}
          >
            <span className="text-[#00A63E] text-[24px] md:text-[28px] font-bold leading-none">
              {item.count}
            </span>
            <span className="text-[#111] text-[13px] md:text-[14px] font-normal leading-[1.2] max-w-[90px]">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
