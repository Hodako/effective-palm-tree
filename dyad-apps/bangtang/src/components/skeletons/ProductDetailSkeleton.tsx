import React from "react";
import { ProductGridSkeleton } from "./ProductGridSkeleton";

export const ProductDetailSkeleton = () => {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <div className="shimmer aspect-video w-full rounded-lg"></div>
        <div className="flex flex-col justify-center space-y-4">
          <div className="shimmer h-4 w-1/4 rounded"></div>
          <div className="shimmer h-10 w-3/4 rounded"></div>
          <div className="shimmer h-6 w-full rounded"></div>
          <div className="shimmer h-6 w-5/6 rounded"></div>
          <div className="shimmer h-12 w-1/2 rounded"></div>
          <div className="shimmer h-9 w-3/4 rounded-lg"></div>
        </div>
      </div>
      <div className="mt-16 md:mt-24">
        <div className="shimmer h-8 w-1/3 rounded mb-8"></div>
        <ProductGridSkeleton count={4} />
      </div>
    </main>
  );
};