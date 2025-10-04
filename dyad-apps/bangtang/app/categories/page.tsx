import React from "react";
import { prisma } from "@/lib/prisma";
import { CategoryCardNew } from "@/src/components/landing/CategoryCardNew";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight">
          Product Categories
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our subscriptions by category.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <CategoryCardNew
            key={category.id}
            name={category.name}
            slug={category.slug}
            imageKey={category.imageKey}
          />
        ))}
      </div>
    </main>
  );
}