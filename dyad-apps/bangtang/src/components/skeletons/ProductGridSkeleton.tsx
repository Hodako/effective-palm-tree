import React from "react";

const ProductCardSkeleton = () => (
  <div className="space-y-2">
    <div className="shimmer aspect-[4/3] w-full rounded-lg"></div>
    <div className="shimmer h-4 w-3/4 rounded"></div>
    <div className="shimmer h-6 w-1/2 rounded"></div>
    <div className="shimmer h-9 w-full rounded-lg"></div>
  </div>
);

export const ProductGridSkeleton = ({ count = 10 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};