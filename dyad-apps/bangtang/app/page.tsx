import { Suspense } from "react";
import { HeroBanner } from "@/src/components/landing/HeroBanner";
import { FeaturedProductsSection } from "@/src/components/landing/FeaturedProductsSection";
import { BestSellersSection } from "@/src/components/landing/BestSellersSection";
import { JustForYouSection } from "@/src/components/landing/JustForYouSection";
import { TopCategoriesSection } from "@/src/components/landing/TopCategoriesSection";
import { LandingPageSkeleton } from "@/src/components/landing/LandingPageSkeleton";
import { prisma } from "@/lib/prisma";
import { HeroBanner as HeroBannerType } from "@prisma/client";

async function getBanners(): Promise<HeroBannerType[]> {
  try {
    const banners = await prisma.heroBanner.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });
    return banners;
  } catch (error) {
    console.error("Failed to fetch hero banners:", error);
    return [];
  }
}

export default async function Home() {
  const banners = await getBanners();

  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<LandingPageSkeleton />}>
        <HeroBanner banners={banners} />
        <FeaturedProductsSection />
        <BestSellersSection />
        <JustForYouSection />
        <TopCategoriesSection />
      </Suspense>
    </div>
  );
}