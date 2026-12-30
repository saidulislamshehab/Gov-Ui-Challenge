import { SiteHeader } from "@/components/redesign/SiteHeader";
import { HeroSection } from "@/components/redesign/HeroSection";
import { GovernmentServices } from "@/components/redesign/GovernmentServices";
import { NationalPortalsAndLinks } from "@/components/redesign/NationalPortalsAndLinks";
import { EmergencyNumbers } from "@/components/redesign/EmergencyNumbers";
import { HomePhotoGallery } from "@/components/redesign/HomePhotoGallery";
import { SiteFooter } from "@/components/redesign/SiteFooter";
import { AccessibilityDrawer } from "@/components/redesign/AccessibilityDrawer";
import { MotionReveal } from "@/components/redesign/MotionReveal";
import { ScrollProgressBar } from "@/components/redesign/ScrollProgressBar";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollProgressBar />
      <SiteHeader />
      <main className="flex-1 w-full">
        <HeroSection />
        <MotionReveal>
          <GovernmentServices />
        </MotionReveal>
        <MotionReveal>
          <NationalPortalsAndLinks />
        </MotionReveal>
        <MotionReveal>
          <EmergencyNumbers />
        </MotionReveal>
        <MotionReveal>
          <HomePhotoGallery />
        </MotionReveal>
      </main>
      <MotionReveal>
        <SiteFooter />
      </MotionReveal>
      <AccessibilityDrawer />
    </div>
  );
}
