import { Suspense } from "react";
import { SiteHeader } from "@/components/redesign/SiteHeader";
import { SiteFooter } from "@/components/redesign/SiteFooter";
import { AccessibilityDrawer } from "@/components/redesign/AccessibilityDrawer";
import {
  PhotoGalleryClient,
  PhotoGalleryLoading,
} from "@/components/redesign/PhotoGalleryClient";
import { ScrollProgressBar } from "@/components/redesign/ScrollProgressBar";

export default function PhotoGalleriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollProgressBar />
      <SiteHeader />
      <main className="flex-1 w-full">
        <Suspense
          fallback={<PhotoGalleryLoading />}
        >
          <PhotoGalleryClient />
        </Suspense>
      </main>
      <SiteFooter />
      <AccessibilityDrawer />
    </div>
  );
}
