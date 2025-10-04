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

type ProductFormData = z.infer<typeof formSchema>;

export default function EditProductPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;
  const [isLoading, setIsLoading] = useState(true); // Initial loading for fetching product
  const [isSubmitting, setIsSubmitting] = useState(false); // For form submission
  const [categories, setCategories] = useState<Category[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedImageKey, setUploadedImageKey] = useState<string | null>(null);
  const [initialImageKey, setInitialImageKey] = useState<string | null>(null); // To track if image changed

  const form = useForm<ProductFormData>({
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

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = form;
  const watchedImageKey = watch("imageKey");

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch categories
        const categoriesRes = await fetch('/api/categories');
        if (!categoriesRes.ok) throw new Error('Failed to fetch categories');
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData.categories);

        // Fetch product data
        const productRes = await fetch(`/api/admin/products/${id}`);
        if (!productRes.ok) {
          if (productRes.status === 404) {
            toast.error("Product not found.");
            router.push("/admin/products");
            return;
          }
          throw new Error('Failed to fetch product');
        }
        const productData = await productRes.json();
        const product = productData.product;

        // Set form values
        reset({
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          originalPrice: product.originalPrice,
          categoryId: product.categoryId,
          imageKey: product.imageKey,
          isFeatured: product.isFeatured,
          isBestSelling: product.isBestSelling,
        });
        setInitialImageKey(product.imageKey); // Store initial image key
        setUploadedImageKey(product.imageKey); // Set current image key for display
        setPreviewImage(getR2PublicUrl(product.imageKey));

      } catch (error: any) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load product data.", { description: error.message });
        router.push("/admin/products"); // Redirect on error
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

    setIsSubmitting(true); // Use submitting state for image upload too
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'products');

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
      setIsSubmitting(false);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImageKey(null);
    setValue("imageKey", "", { shouldValidate: true });
    setPreviewImage(null);
    toast.info("Image removed from selection.");
  };

  const onSubmit = async (values: ProductFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update product.');
      }

      toast.success("Product updated successfully!");
      router.push("/admin/products");
      router.refresh();
    } catch (error: any) {
      console.error("Product update error:", error);
      toast.error("Failed to update product!", { description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
        <p className="mt-4 text-muted-foreground">Loading product data...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Edit Product</h1>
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
                  disabled={isSubmitting}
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

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Product
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}