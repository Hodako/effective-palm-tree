import React from "react";
import { prisma } from "@/lib/prisma";
import { ProductCardNew } from "@/src/components/landing/ProductCardNew";

export default async function BestSellersPage() {
  const bestSellingProducts = await prisma.product.findMany({
    where: {
      isBestSelling: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight">
          Our Best Sellers
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover the products our customers love the most.
        </p>
      </div>

      {bestSellingProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {bestSellingProducts.map((product) => (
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
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold">No Best Sellers Found</h2>
          <p className="text-muted-foreground mt-2">
            Check back soon to see our top products!
          </p>
        </div>
      )}
    </main>
  );
}