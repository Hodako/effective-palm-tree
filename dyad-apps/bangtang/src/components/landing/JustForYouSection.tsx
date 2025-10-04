import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { getR2PublicUrl } from "@/src/lib/r2";
import { prisma } from "@/lib/prisma";
import { JustForYouCard } from "@prisma/client";

async function getJustForYouCards(): Promise<JustForYouCard[]> {
  try {
    const cards = await prisma.justForYouCard.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      take: 2,
    });
    return cards;
  } catch (error) {
    console.error("Failed to fetch 'Just for You' cards:", error);
    return [];
  }
}

export const JustForYouSection = async () => {
  const cards = await getJustForYouCards();

  if (cards.length < 2) {
    return null; // Don't render the section if settings are incomplete
  }

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-headline flex items-center gap-2 text-xl font-bold tracking-tight md:text-3xl">
            <Heart className="h-5 w-5 text-primary fill-primary md:h-6 md:w-6" />
            Just for You
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <div key={card.id} className="group relative overflow-hidden rounded-lg border border-border">
              <Link href={card.link}>
                <Image
                  src={getR2PublicUrl(card.imageKey)}
                  alt={card.title}
                  width={800}
                  height={400}
                  className="h-auto w-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-3 sm:p-4 md:p-6">
                  <h3 className="text-base font-bold text-white sm:text-lg md:text-xl lg:text-2xl">{card.title}</h3>
                  <p className="mb-2 mt-1 text-xs text-white/90 sm:text-sm sm:mb-3 md:text-base md:mb-4">{card.description}</p>
                  <Button size="sm" className="h-8 px-3 text-xs bg-primary text-primary-foreground hover:bg-primary/90 sm:h-9 sm:px-4 sm:text-sm md:h-10 md:px-6 md:text-base">
                    Buy Now
                  </Button>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
