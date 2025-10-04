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
import Link from "next/link";
import { getR2PublicUrl } from "@/src/lib/r2";

const formSchema = z.object({
  name: z.string().min(1, { message: "Category name is required." }),
  slug: z.string().min(1, { message: "Category slug is required." }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, and use hyphens for spaces."),
  imageKey: z.string().optional().nullable(),
});

type CategoryFormData = z.infer<typeof formSchema>;

export default function EditCategoryPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;
  const [isLoading, setIsLoading] = useState(true); // Initial loading for fetching category
  const [isSubmitting, setIsSubmitting] = useState(false); // For form submission
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedImageKey, setUploadedImageKey] = useState<string | null>(null);

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
      imageKey: null,
    },
  });

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = form;
  const watchedImageKey = watch("imageKey");

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch category data
        const categoryRes = await fetch(`/api/admin/categories/${id}`);
        if (!categoryRes.ok) {
          if (categoryRes.status === 404) {
            toast.error("Category not found.");
            router.push("/admin/categories");
            return;
          }
          throw new Error('Failed to fetch category');
        }
        const categoryData = await categoryRes.json();
        const category = categoryData.category;

        // Set form values
        reset({
          name: category.name,
          slug: category.slug,
          imageKey: category.imageKey,
        });
        setUploadedImageKey(category.imageKey); // Set current image key for display
        if (category.imageKey) {
          setPreviewImage(getR2PublicUrl(category.imageKey));
        }

      } catch (error: any) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load category data.", { description: error.message });
        router.push("/admin/categories"); // Redirect on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, reset, router]);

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

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'categories');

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
      setValue("imageKey", null, { shouldValidate: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImageKey(null);
    setValue("imageKey", null, { shouldValidate: true });
    setPreviewImage(null);
    toast.info("Image removed from selection.");
  };

  const onSubmit = async (values: CategoryFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/admin/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update category.');
      }

      toast.success("Category updated successfully!");
      router.push("/admin/categories");
      router.refresh();
    } catch (error: any) {
      console.error("Category update error:", error);
      toast.error("Failed to update category!", { description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
        <p className="mt-4 text-muted-foreground">Loading category data...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Edit Category</h1>
        <Button variant="outline" asChild>
          <Link href="/admin/categories">Back to Categories</Link>
        </Button>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Category Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Category Slug</Label>
              <Input id="slug" {...register("slug")} />
              {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Category Image (Optional)</Label>
              <div className="flex items-center space-x-4">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="flex-1"
                  disabled={isSubmitting}
                />
                {previewImage && (
                  <div className="relative h-24 w-24 flex-shrink-0 rounded-md border overflow-hidden">
                    <Image src={previewImage} alt="Category Preview" fill className="object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                      onClick={handleRemoveImage}
                      disabled={isSubmitting}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                {!previewImage && !isSubmitting && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-md border border-dashed flex items-center justify-center text-muted-foreground">
                    <UploadCloud className="h-8 w-8" />
                  </div>
                )}
                {isSubmitting && (
                  <div className="h-24 w-24 flex-shrink-0 rounded-md border border-dashed flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
              </div>
              {errors.imageKey && <p className="text-sm text-destructive">{errors.imageKey.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Category
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}