import React from "react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ProductCardNew } from "@/src/components/landing/ProductCardNew";

export default async function CategoryDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
    include: {
      products: true,
    },
  });

  if (!category) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-extrabold tracking-tight">
          {category.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse all products in the {category.name} category.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {category.products.length > 0 ? (
          category.products.map((product) => (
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
          ))
        ) : (
          <p className="col-span-full text-center text-muted-foreground">
            No products found in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}