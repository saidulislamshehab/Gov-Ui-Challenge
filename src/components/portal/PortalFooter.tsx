import { SITE_COPYRIGHT_BN, SITE_UPDATED_BN } from "@/data/portal-data";

export function PortalFooter() {
  return (
    <footer className="w-full bg-white pt-6 pb-8">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Decorative Illustrations Strip */}
        <div className="w-full h-[120px] flex items-end justify-between border-b-[3px] border-[#107c10] overflow-hidden">
          <img
            src="/images/site/left-footer.png"
            alt="Decorative Left"
            className="h-[116px] w-auto object-contain"
          />
          <img
            src="/images/site/right-footer.png"
            alt="Decorative Right"
            className="h-[116px] w-auto object-contain"
            style={{ transform: "scaleX(-1)" }}
          />
        </div>

        {/* Footer Meta Content */}
        <div className="bg-white/90 rounded-[8px] px-5 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 text-[13px] md:text-[14px] text-[#111] leading-[1.4]">
            <p className="m-0">{SITE_COPYRIGHT_BN}</p>
            <p className="m-0 text-[#444]">{SITE_UPDATED_BN}</p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5">
            <span className="text-[13px] text-[#444]">
              পরিকল্পনা এবং বাস্তবায়ন
            </span>
            <img
              src="/images/site/a2iset.png"
              alt="a2i"
              className="h-[40px] w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
