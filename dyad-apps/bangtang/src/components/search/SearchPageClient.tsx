"use client";

import React, { useState } from "react";
import { ProductCardNew } from "@/src/components/landing/ProductCardNew";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Button } from "@/src/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/src/components/ui/sheet";
import { Filter } from "lucide-react";
import { Prisma } from "@prisma/client";

// Define types for props
type Product = Prisma.ProductGetPayload<{}>;
type Category = Prisma.CategoryGetPayload<{}>;

interface SearchPageClientProps {
  products: Product[];
  categories: Category[];
  query: string;
}

const Filters = ({ categories }: { categories: Category[] }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold">Filters</h3>
      <Button variant="link" className="p-0 h-auto text-primary">
        Reset
      </Button>
    </div>
    <div>
      <label className="text-base font-medium">Category</label>
      <Select>
        <SelectTrigger className="mt-2">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.slug}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
    <div>
      <label htmlFor="price-range" className="text-base font-medium">
        Max Price: ৳5000
      </label>
      <input
        type="range"
        min="0"
        max="5000"
        defaultValue="5000"
        className="w-full mt-2"
      />
    </div>
    <div>
      <label className="text-base font-medium">Sort By</label>
      <Select defaultValue="relevance">
        <SelectTrigger className="mt-2">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="relevance">Relevance</SelectItem>
          <SelectItem value="price-asc">Price: Low to High</SelectItem>
          <SelectItem value="price-desc">Price: High to Low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
);

export const SearchPageClient = ({ products, categories, query }: SearchPageClientProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-xl sm:text-3xl font-extrabold tracking-tight">
          Search Results for "{query}"
        </h1>
        <p className="mt-1 text-sm sm:text-lg text-muted-foreground">
          Found {products.length} products.
        </p>
      </div>

      {/* Mobile Filter Button */}
      <div className="md:hidden mb-4">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <Filter className="mr-2 h-4 w-4" />
              Filters & Sort
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filter Products</SheetTitle>
            </SheetHeader>
            <div className="p-4">
              <Filters categories={categories} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Desktop Filters */}
        <aside className="hidden md:block md:col-span-1 p-4 border border-border rounded-lg bg-card sticky top-24 h-fit">
          <Filters categories={categories} />
        </aside>

        <main className="md:col-span-3">
          {products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
          ) : (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold">No Products Found</h2>
              <p className="text-muted-foreground mt-2">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </main>
      </div>
    </main>
  );
};