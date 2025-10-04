"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { useCart } from "@/src/context/CartContext";
import { getR2PublicUrl } from "@/src/lib/r2";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  imageKey: string;
  isFeatured?: boolean;
  isBestSelling?: boolean;
  description: string;
}

export const ProductCardNew = (product: ProductCardProps) => {
  const { name, slug, price, originalPrice, imageKey, isFeatured, isBestSelling, description } = product;
  const { addToCart } = useCart();
  const [isExpanded, setIsExpanded] = useState(false);

  const imageUrl = getR2PublicUrl(imageKey);
  const discount = originalPrice && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    addToCart({ id: product.id, name, price, imageKey });
  };

  const toggleDescription = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const truncatedTitle = name.length > 40 ? name.substring(0, 40) + "..." : name;
  const truncatedDescription = description.length > 40 ? description.substring(0, 40) + "..." : description;

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg group border border-border rounded-lg bg-card text-card-foreground">
      <Link href={`/products/${slug}`} className="block">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform group-hover:scale-105 w-full h-full"
          />
          {discount > 0 && (
            <Badge variant="destructive" className="absolute top-2 right-2">
              -{discount}%
            </Badge>
          )}
          {isBestSelling && (
            <Badge className="absolute top-2 left-2 bg-amber-400 text-amber-900 gap-1 pl-1.5">
              <Star className="h-3 w-3 fill-amber-900" />
              Best Seller
            </Badge>
          )}
        </div>
      </Link>
      <CardHeader className="flex-1 p-3 pb-0">
        <CardTitle className="text-sm font-medium leading-tight mb-2 group-hover:text-primary h-8">
          <Link href={`/products/${slug}`}>{truncatedTitle}</Link>
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          {isExpanded ? description : truncatedDescription}
          {description.length > 40 && (
            <button onClick={toggleDescription} className="text-primary hover:underline ml-1 font-semibold">
              {isExpanded ? "Read less" : "Read more"}
            </button>
          )}
        </p>
      </CardHeader>
      <CardContent className="p-3 pt-2">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0 mt-auto">
          <p className="text-sm font-bold text-primary md:text-base">৳{price.toFixed(2)}</p>
          {originalPrice && originalPrice > price && (
            <p className="text-xs text-muted-foreground line-through md:text-sm">৳{originalPrice.toFixed(2)}</p>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0">
        <Button size="sm" className="w-full h-8 text-xs px-2 md:h-9 md:text-sm md:px-3" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};