import React from "react";
import { prisma } from "@/lib/prisma";
import { ProductCardNew } from "@/src/components/landing/ProductCardNew";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Card } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Filter } from "lucide-react";

export default async function ProductsPage() {
  const products = await prisma.product.findMany();
  const categories = await prisma.category.findMany();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-2xl md:text-3xl font-extrabold tracking-tight">
          All Products
        </h1>
        <p className="mt-2 text-base md:text-lg text-muted-foreground">
          Find the perfect digital service for you.
        </p>
      </div>

      <div className="md:hidden mb-4">
        <Button variant="outline" className="w-full">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        <aside className="hidden md:block md:col-span-1 p-4 border border-border rounded-lg bg-card sticky top-24 h-fit">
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
              <Select defaultValue="popularity">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Popularity</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </aside>

        <main className="md:col-span-3">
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
          <div className="mt-8 flex justify-center items-center gap-4">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <span className="text-sm">Page 1 of 1</span>
            <Button variant="outline" disabled>
              Next
            </Button>
          </div>
        </main>
      </div>
    </main>
  );
}