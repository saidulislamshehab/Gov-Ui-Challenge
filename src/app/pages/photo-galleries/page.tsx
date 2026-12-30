import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/redesign/SiteHeader";
import { SiteFooter } from "@/components/redesign/SiteFooter";
import { AccessibilityDrawer } from "@/components/redesign/AccessibilityDrawer";
import { PhotoGalleryClient } from "@/components/redesign/PhotoGalleryClient";
import { ScrollProgressBar } from "@/components/redesign/ScrollProgressBar";

export const metadata: Metadata = {
  title: "Photo Gallery | Bangladesh National Portal",
  description:
    "Photo Gallery — authentic photography albums from the Bangladesh National Portal.",
};

export default function PhotoGalleriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollProgressBar />
      <SiteHeader />
      <main className="flex-1 w-full">
        <Suspense
          fallback={
            <div className="max-w-[1320px] mx-auto px-5 py-20 text-[#525252]">
              Loading photo gallery...
            </div>
          }
        >
          <PhotoGalleryClient />
        </Suspense>
      </main>
      <SiteFooter />
      <AccessibilityDrawer />
    </div>
  );
}
