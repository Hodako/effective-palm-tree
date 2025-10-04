"use client";

import React from "react";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getR2PublicUrl } from "@/src/lib/r2";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/src/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { HeroBanner as HeroBannerType } from "@prisma/client";

interface HeroBannerProps {
  banners: HeroBannerType[];
}

export const HeroBanner = ({ banners }: HeroBannerProps) => {
  if (!banners || banners.length === 0) {
    return null; // Don't render anything if there are no banners
  }

  return (
    <section className="relative bg-muted/30 pt-2 pb-0">
      <div className="container mx-auto px-4">
        <Carousel
          className="w-full"
          plugins={[
            Autoplay({
              delay: 5000,
            }),
          ]}
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {banners.map((banner, index) => (
              <CarouselItem key={banner.id}>
                <div className="relative h-36 w-full overflow-hidden rounded-lg sm:h-44 md:h-52 lg:h-60">
                  <Image
                    src={getR2PublicUrl(banner.imageKey)}
                    alt={banner.title}
                    fill
                    className="object-cover"
                    priority={index === 0} // Prioritize loading the first image
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-2 text-center text-white sm:p-3 md:p-4">
                    <h1 className="font-headline text-sm font-extrabold tracking-tight sm:text-base md:text-xl lg:text-2xl xl:text-3xl">
                      {banner.title}
                    </h1>
                    <p className="mt-1 max-w-xl text-xs sm:text-sm md:text-base lg:text-base md:mt-2">
                      {banner.description}
                    </p>
                    {banner.link && (
                      <Button asChild className="mt-2 h-6 px-3 text-xs sm:mt-3 sm:h-7 sm:px-4 sm:text-xs md:mt-4 md:h-8 md:px-5 md:text-sm lg:mt-5 lg:h-9 lg:px-6 lg:text-sm">
                        <Link href={banner.link}>
                          Shop Now
                          <ArrowRight className="ml-1 h-3 w-3 sm:ml-1 sm:h-3 sm:w-3 md:ml-2 md:h-4 md:w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 hidden sm:inline-flex md:left-8" />
          <CarouselNext className="right-4 hidden sm:inline-flex md:right-8" />
        </Carousel>
      </div>
    </section>
  );
};
