"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { HeroBanner } from "@prisma/client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Textarea } from "@/src/components/ui/textarea";
import { Checkbox } from "@/src/components/ui/checkbox";
import Link from "next/link";
import { getR2PublicUrl } from "@/src/lib/r2";

const formSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  imageKey: z.string().min(1, "Image is required."),
  link: z.string().optional().nullable(),
  order: z.coerce.number().default(0),
  isActive: z.boolean().default(true),
});

type BannerFormData = z.infer<typeof formSchema>;

interface BannerFormProps {
  initialData?: HeroBanner;
}

export function BannerForm({ initialData }: BannerFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BannerFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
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

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'banners');

    try {
      const response = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Image upload failed.');
      setValue("imageKey", data.imageKey, { shouldValidate: true });
      toast.success("Image uploaded successfully!");
    } catch (error: any) {
      toast.error("Image upload failed!", { description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmit = async (values: BannerFormData) => {
    setIsSubmitting(true);
    try {
      const url = initialData ? `/api/admin/banners/${initialData.id}` : '/api/admin/banners';
      const method = initialData ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to save banner.');

      toast.success(`Banner ${initialData ? 'updated' : 'created'} successfully!`);
      router.push("/admin/banners");
      router.refresh();
    } catch (error: any) {
      toast.error(`Failed to save banner!`, { description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Edit Banner" : "New Banner"}</CardTitle>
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
            <Textarea id="description" {...register("description")} />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Banner Image</Label>
            <Input id="image" type="file" accept="image/*" onChange={handleImageUpload} disabled={isSubmitting} />
            {watchedImageKey && <Image src={getR2PublicUrl(watchedImageKey)} alt="Preview" width={200} height={100} className="mt-2 rounded-md" />}
            {errors.imageKey && <p className="text-sm text-destructive">{errors.imageKey.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="link">Link URL (Optional)</Label>
            <Input id="link" {...register("link")} />
            {errors.link && <p className="text-sm text-destructive">{errors.link.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="order">Display Order</Label>
              <Input id="order" type="number" {...register("order")} />
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Checkbox id="isActive" checked={watch("isActive")} onCheckedChange={(checked) => setValue("isActive", checked as boolean)} />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" asChild><Link href="/admin/banners">Cancel</Link></Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Banner
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}