"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import Image from "next/image";
import { Loader2, UploadCloud, XCircle } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Textarea } from "@/src/components/ui/textarea";
import { Checkbox } from "@/src/components/ui/checkbox";
import Link from "next/link";
import { getR2PublicUrl } from "@/src/lib/r2";

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required." }),
  description: z.string().min(1, { message: "Description is required." }),
  imageKey: z.string().min(1, { message: "Image is required." }),
  link: z.string().min(1, { message: "Link is required." }),
  order: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export default function AddNewPromotionPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedImageKey, setUploadedImageKey] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      imageKey: "",
      link: "",
      order: 0,
      isActive: true,
    },
  });

  const { register, handleSubmit, setValue, watch, formState: { errors } } = form;
  const watchedImageKey = watch("imageKey");

  useEffect(() => {
    if (watchedImageKey) {
      setPreviewImage(getR2PublicUrl(watchedImageKey));
    } else {
      setPreviewImage(null);
    }
  }, [watchedImageKey]);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'promotions'); // Specify folder for R2

    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Image upload failed.');
      }

      setUploadedImageKey(data.imageKey);
      setValue("imageKey", data.imageKey, { shouldValidate: true });
      toast.success("Image uploaded successfully!");
    } catch (error: any) {
      console.error("Image upload error:", error);
      toast.error("Image upload failed!", { description: error.message });
      setUploadedImageKey(null);
      setValue("imageKey", "", { shouldValidate: true });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImageKey(null);
    setValue("imageKey", "", { shouldValidate: true });
    setPreviewImage(null);
    // In a real app, you might want to call an API to delete the image from R2 here
    toast.info("Image removed from selection.");
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/promotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create promotion.');
      }

      toast.success("Promotion created successfully!");
      router.push("/admin/promotions");
      router.refresh();
    } catch (error: any) {
      console.error("Promotion creation error:", error);
      toast.error("Failed to create promotion!", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Add New Promotion</h1>
        <Button variant="outline" asChild>
          <Link href="/admin/promotions">Back to Promotions</Link>
        </Button>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Promotion Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...register("title")} />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description")} rows={4} />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Link</Label>
              <Input id="link" {...register("link")} placeholder="e.g., /products or https://example.com" />
              {errors.link && <p className="text-sm text-destructive">{errors.link.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="order">Order</Label>
                <Input id="order" type="number" {...register("order")} />
                {errors.order && <p className="text-sm text-destructive">{errors.order.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Promotion Image</Label>
              <div className="flex items-center space-x-4">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="flex-1"
                  disabled={isLoading}
                />
                {previewImage && (
                  <div className="relative h-24 w-24 flex-shrink-0 rounded-md border overflow-hidden">
                    <Image src={previewImage} alt="Promotion Preview" fill className="object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                      onClick={handleRemoveImage}
                      disabled={isLoading}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {!previewImage && !isLoading && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-md border border-dashed flex items-center justify-center text-muted-foreground">
                    <UploadCloud className="h-8 w-8" />
                  </div>
                )}
                {isLoading && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-md border border-dashed flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
              </div>
              {errors.imageKey && <p className="text-sm text-destructive">{errors.imageKey.message}</p>}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="isActive" checked={watch("isActive")} onCheckedChange={(checked) => setValue("isActive", checked as boolean)} />
              <Label htmlFor="isActive">Active</Label>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Promotion
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
