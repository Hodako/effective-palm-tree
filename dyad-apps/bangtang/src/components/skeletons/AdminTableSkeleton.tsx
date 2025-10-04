import React from "react";

export const AdminTableSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="shimmer h-9 w-48 rounded"></div>
        <div className="shimmer h-10 w-36 rounded-lg"></div>
      </div>
      <div className="rounded-lg border">
        <div className="p-4">
          <div className="shimmer h-8 w-64 rounded"></div>
        </div>
        <div className="border-t">
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="shimmer h-12 w-12 rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="shimmer h-4 w-3/4 rounded"></div>
                  <div className="shimmer h-4 w-1/2 rounded"></div>
                </div>
                <div className="shimmer h-8 w-24 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};