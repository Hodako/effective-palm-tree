import React from "react";
import { prisma } from "@/lib/prisma";
import { SearchPageClient } from "@/src/components/search/SearchPageClient";

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = (searchParams?.query as string) || "";
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ],
    },
  });
  const categories = await prisma.category.findMany();

  return (
    <SearchPageClient products={products} categories={categories} query={query} />
  );
}