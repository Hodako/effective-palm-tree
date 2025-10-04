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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import Link from "next/link";
import { getR2PublicUrl } from "@/src/lib/r2";

const formSchema = z.object({
  name: z.string().min(1, { message: "Product name is required." }),
  slug: z.string().min(1, { message: "Product slug is required." }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, and use hyphens for spaces."),
  description: z.string().min(1, { message: "Product description is required." }),
  price: z.coerce.number().min(0.01, { message: "Price must be a positive number." }),
  originalPrice: z.coerce.number().optional().nullable(),
  categoryId: z.string().min(1, { message: "Category is required." }),
  imageKey: z.string().min(1, { message: "Product image is required." }),
  isFeatured: z.boolean().default(false),
  isBestSelling: z.boolean().default(false),
});

type Category = {
  id: string;
  name: string;
  slug: string;
};

export default function AddNewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedImageKey, setUploadedImageKey] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      price: 0.01,
      originalPrice: null,
      categoryId: "",
      imageKey: "",
      isFeatured: false,
      isBestSelling: false,
    },
  });

  const { register, handleSubmit, setValue, watch, formState: { errors } } = form;
  const watchedImageKey = watch("imageKey");

  useEffect(() => {
    // Fetch categories
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories'); // Assuming an API route for categories
        if (!res.ok) throw new Error('Failed to fetch categories');
        const data = await res.json();
        setCategories(data.categories);
      } catch (error) {
        console.error("Error fetching categories:", error);
        toast.error("Failed to load categories.");
      }
    };
    fetchCategories();
  }, []);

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
    formData.append('folder', 'products'); // Specify folder for R2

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
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create product.');
      }

      toast.success("Product created successfully!");
      router.push("/admin/products");
      router.refresh();
    } catch (error: any) {
      console.error("Product creation error:", error);
      toast.error("Failed to create product!", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Add New Product</h1>
        <Button variant="outline" asChild>
          <Link href="/admin/products">Back to Products</Link>
        </Button>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Product Slug</Label>
                <Input id="slug" {...register("slug")} />
                {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description")} rows={4} />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price (৳)</Label>
                <Input id="price" type="number" step="0.01" {...register("price")} />
                {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalPrice">Original Price (৳) (Optional)</Label>
                <Input id="originalPrice" type="number" step="0.01" {...register("originalPrice")} />
                {errors.originalPrice && <p className="text-sm text-destructive">{errors.originalPrice.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="categoryId">Category</Label>
              <Select onValueChange={(value) => setValue("categoryId", value, { shouldValidate: true })} value={watch("categoryId")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoryId && <p className="text-sm text-destructive">{errors.categoryId.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Product Image</Label>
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
                    <Image src={previewImage} alt="Product Preview" fill className="object-cover" />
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

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="isFeatured" checked={watch("isFeatured")} onCheckedChange={(checked) => setValue("isFeatured", checked as boolean)} />
                <Label htmlFor="isFeatured">Featured Product</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="isBestSelling" checked={watch("isBestSelling")} onCheckedChange={(checked) => setValue("isBestSelling", checked as boolean)} />
                <Label htmlFor="isBestSelling">Best Selling</Label>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Product
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}