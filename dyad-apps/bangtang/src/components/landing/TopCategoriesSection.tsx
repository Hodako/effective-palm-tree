import React from "react";
import { prisma } from "@/lib/prisma";
import { CategoryCardNew } from "./CategoryCardNew";
import Link from "next/link";
import { LayoutGrid, ArrowRight } from "lucide-react";

export const TopCategoriesSection = async () => {
  const categories = await prisma.category.findMany({
    take: 4, // Limit to 4 categories as per prototype layout
  });

  return (
    <section className="py-8 md:py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-headline flex items-center gap-2 text-lg font-bold tracking-tight md:text-2xl">
            <LayoutGrid className="h-5 w-5 text-primary" />
            Top Categories
          </h2>
          <Link href="/categories" className="flex items-center text-xs font-medium text-primary hover:underline md:text-sm">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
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
      </div>
    </section>
  );
};