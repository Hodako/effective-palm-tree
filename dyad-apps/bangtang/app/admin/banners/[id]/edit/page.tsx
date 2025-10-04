"use client";

import React, { useState, useEffect } from "react";
import { BannerForm } from "@/src/components/admin/BannerForm";
import { HeroBanner } from "@prisma/client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function EditBannerPage({ params }: { params: { id: string } }) {
  const [banner, setBanner] = useState<HeroBanner | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch(`/api/admin/banners/${params.id}`);
        if (!res.ok) throw new Error("Failed to fetch banner");
        const data = await res.json();
        setBanner(data.banner);
      } catch (error) {
        toast.error("Failed to load banner data.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchBanner();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Edit Banner</h1>
      </div>
      {banner ? <BannerForm initialData={banner} /> : <p>Banner not found.</p>}
    </div>
  );
}