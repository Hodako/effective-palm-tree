import React from "react";
import { prisma } from "@/lib/prisma";
import { ProductCardNew } from "./ProductCardNew";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

export const BestSellersSection = async () => {
  const products = await prisma.product.findMany({
    where: {
      isBestSelling: true,
    },
    take: 5, // Limit to 5 products as per prototype layout
  });

  return (
    <section className="bg-muted/30 py-8 md:py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-headline flex items-center gap-2 text-lg font-bold tracking-tight md:text-2xl">
            <Star className="h-5 w-5 text-primary fill-primary" />
            Best Sellers
          </h2>
          <Link href="/best-sellers" className="flex items-center text-xs font-medium text-primary hover:underline md:text-sm">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCardNew
              key={product.id}
              id={product.id}
              name={product.name}
              slug={product.slug}
              price={product.price}
              originalPrice={product.originalPrice || undefined}
              imageKey={product.imageKey}
              isFeatured={product.isFeatured}
              isBestSelling={product.isBestSelling}
              description={product.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};