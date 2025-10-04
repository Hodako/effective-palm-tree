import React from "react";

export const AdminDashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="shimmer h-9 w-48 rounded"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="shimmer h-28 w-full rounded-lg"></div>
        <div className="shimmer h-28 w-full rounded-lg"></div>
        <div className="shimmer h-28 w-full rounded-lg"></div>
        <div className="shimmer h-28 w-full rounded-lg"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="shimmer lg:col-span-2 h-80 w-full rounded-lg"></div>
        <div className="shimmer h-80 w-full rounded-lg"></div>
      </div>
    </div>
  );
};