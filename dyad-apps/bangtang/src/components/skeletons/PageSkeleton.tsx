import React from "react";
import { ProductGridSkeleton } from "./ProductGridSkeleton";

export const PageSkeleton = () => {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <div className="shimmer h-10 w-1/2 mx-auto rounded"></div>
        <div className="shimmer h-6 w-3/4 mx-auto mt-2 rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        <aside className="hidden md:block md:col-span-1 p-4 border border-border rounded-lg bg-card sticky top-24 h-fit space-y-6">
          <div className="shimmer h-8 w-1/2 rounded"></div>
          <div className="shimmer h-10 w-full rounded"></div>
          <div className="shimmer h-10 w-full rounded"></div>
          <div className="shimmer h-10 w-full rounded"></div>
        </aside>
        <main className="md:col-span-3">
          <ProductGridSkeleton />
        </main>
      </div>
    </main>
  );
};