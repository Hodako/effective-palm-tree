"use client";

import React from "react";
import { BannerForm } from "@/src/components/admin/BannerForm";

export default function AddNewBannerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Add New Banner</h1>
      </div>
      <BannerForm />
    </div>
  );
}