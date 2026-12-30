import { PortalHeader } from "@/components/portal/PortalHeader";
import { HeroCarousel } from "@/components/portal/HeroCarousel";
import { SiteCountStrip } from "@/components/portal/SiteCountStrip";
import { ServicesWidget } from "@/components/portal/ServicesWidget";
import { HomeGalleryWidget } from "@/components/portal/HomeGalleryWidget";
import { RightSidebar } from "@/components/portal/RightSidebar";
import { PortalFooter } from "@/components/portal/PortalFooter";
import { FloatingWidgets } from "@/components/portal/FloatingWidgets";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f3f3]">
      <PortalHeader />
      <HeroCarousel />
      <SiteCountStrip />

      {/* Main Content Area on #C2D7EC Backdrop */}
      <main className="portal-blue-backdrop flex-1 w-full py-6 px-4">
        <div className="max-w-[1332px] mx-auto flex flex-col lg:flex-row items-start gap-6 justify-center">
          {/* Left Main Column (960px on desktop) */}
          <div className="w-full lg:flex-1 lg:max-w-[960px] flex flex-col gap-6">
            <ServicesWidget />
            <HomeGalleryWidget />
          </div>

          {/* Right Sidebar (300px on desktop) */}
          <RightSidebar />
        </div>
      </main>

      <PortalFooter />
      <FloatingWidgets />
    </div>
  );
}
