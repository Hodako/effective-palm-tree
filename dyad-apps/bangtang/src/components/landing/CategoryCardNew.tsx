import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { ArrowRight } from "lucide-react";
import { getR2PublicUrl } from "@/src/lib/r2";

interface CategoryCardProps {
  name: string;
  slug: string;
  imageKey: string;
}

export const CategoryCardNew = ({ name, slug, imageKey }: CategoryCardProps) => {
  const imageUrl = getR2PublicUrl(imageKey);

  return (
    <Link href={`/categories/${slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-lg group-hover:-translate-y-1 border border-border rounded-lg bg-card">
        <div className="relative h-40 w-full">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover w-full h-full"
          />
        </div>
        <CardHeader className="p-6">
          <CardTitle className="flex items-center justify-between text-lg font-semibold">
            {name}
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </CardTitle>
        </CardHeader>
      </Card>
    </Link>
  );
};