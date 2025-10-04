import React from "react";

const CategoryCardSkeleton = () => (
    <div className="space-y-2">
        <div className="shimmer aspect-video w-full rounded-lg"></div>
        <div className="shimmer h-6 w-3/4 rounded mt-2"></div>
    </div>
);

export const CategoryGridSkeleton = ({ count = 4 }: { count?: number }) => {
  return (
    <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
            <div className="shimmer h-10 w-1/2 mx-auto rounded"></div>
            <div className="shimmer h-6 w-3/4 mx-auto mt-2 rounded"></div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: count }).map((_, i) => (
                <CategoryCardSkeleton key={i} />
            ))}
        </div>
    </main>
  );
};