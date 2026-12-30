import type { Metadata } from "next";
import { PortalHeader } from "@/components/portal/PortalHeader";
import { SiteCountStrip } from "@/components/portal/SiteCountStrip";
import { PhotoGalleriesClient } from "@/components/portal/PhotoGalleriesClient";
import { PortalFooter } from "@/components/portal/PortalFooter";
import { FloatingWidgets } from "@/components/portal/FloatingWidgets";

export const metadata: Metadata = {
  title: "ফটোগ্যালারি | বাংলাদেশ জাতীয় তথ্য বাতায়ন",
  description:
    "ফটোগ্যালারি - বাংলাদেশ জাতীয় তথ্য বাতায়ন | Bangladesh National Portal",
};

export default function PhotoGalleriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f3f3]">
      <PortalHeader />
      <SiteCountStrip />

      {/* Main Container on #C2D7EC Backdrop (No Sidebars) */}
      <main className="portal-blue-backdrop flex-1 w-full py-6 px-4">
        <div className="max-w-[1332px] mx-auto">
          <PhotoGalleriesClient />
        </div>
      </main>

      <PortalFooter />
      <FloatingWidgets />
    </div>
  );
}
