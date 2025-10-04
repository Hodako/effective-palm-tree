import React from "react";

export const LandingPageSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Skeleton */}
      <div className="shimmer w-full h-48 md:h-64 rounded-lg"></div>
      {/* Featured Products Skeleton */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="shimmer h-8 w-48 rounded"></div>
          <div className="shimmer h-6 w-24 rounded"></div>
        </div>
        <div className="flex space-x-4 overflow-hidden">
          <div className="shimmer w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 h-64 rounded-lg"></div>
          <div className="shimmer w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 h-64 rounded-lg"></div>
          <div className="shimmer w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 h-64 rounded-lg"></div>
          <div className="shimmer w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 h-64 rounded-lg hidden lg:block"></div>
          <div className="shimmer w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 h-64 rounded-lg hidden lg:block"></div>
        </div>
      </div>
      {/* Best Sellers Skeleton */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="shimmer h-8 w-40 rounded"></div>
          <div className="shimmer h-6 w-24 rounded"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <div className="shimmer w-full h-64 rounded-lg"></div>
          <div className="shimmer w-full h-64 rounded-lg"></div>
          <div className="shimmer w-full h-64 rounded-lg"></div>
          <div className="shimmer w-full h-64 rounded-lg"></div>
          <div className="shimmer w-full h-64 rounded-lg"></div>
        </div>
      </div>
      {/* Just for You Skeleton */}
      <div>
        <div className="shimmer h-8 w-40 rounded mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="shimmer w-full h-48 rounded-lg"></div>
          <div className="shimmer w-full h-48 rounded-lg"></div>
        </div>
      </div>
      {/* Top Categories Skeleton */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="shimmer h-8 w-48 rounded"></div>
          <div className="shimmer h-6 w-24 rounded"></div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="shimmer w-full h-40 rounded-lg"></div>
          <div className="shimmer w-full h-40 rounded-lg"></div>
          <div className="shimmer w-full h-40 rounded-lg"></div>
          <div className="shimmer w-full h-40 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};