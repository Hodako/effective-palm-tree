"use client";

import React, { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { ShoppingCart, CheckCircle, ShieldCheck } from "lucide-react";
import { ProductCardNew } from "@/src/components/landing/ProductCardNew";
import { useCart } from "@/src/context/CartContext";
import { Prisma } from "@prisma/client";
import { getR2PublicUrl } from "@/src/lib/r2";
import { ProductDetailSkeleton } from "@/src/components/skeletons/ProductDetailSkeleton";

// We need to define a type for the product with its category
type ProductWithCategory = Prisma.ProductGetPayload<{
  include: { category: true }
}>

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { addToCart } = useCart();
  const [product, setProduct] = useState<ProductWithCategory | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<Prisma.ProductGetPayload<{}>[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Since we can't use Prisma directly in a "use client" component for the initial render,
  // we'll fetch the data in a useEffect hook.
  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/products/${params.slug}`);
        if (!res.ok) {
          notFound();
          return;
        }
        const data = await res.json();
        setProduct(data.product);
        setSuggestedProducts(data.suggestedProducts);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [params.slug]);

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return notFound();
  }

  const imageUrl = getR2PublicUrl(product.imageKey);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageKey: product.imageKey,
    });
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover w-full h-full"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            {product.category.name}
          </span>
          <h1 className="font-headline mt-2 text-4xl font-extrabold tracking-tight">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-6 flex items-baseline gap-4">
            <span className="text-4xl font-bold text-foreground">
              ৳{product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-2xl text-muted-foreground line-through">
                ৳{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="mt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
          <div className="mt-6 space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Instant Digital Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              <span>Secure & Encrypted Transaction</span>
            </div>
          </div>
        </div>
      </div>

      {suggestedProducts.length > 0 && (
        <div className="mt-16 md:mt-24">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
            You Might Also Like
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {suggestedProducts.map((p: any) => (
              <ProductCardNew
                key={p.id}
                id={p.id}
                name={p.name}
                slug={p.slug}
                price={p.price}
                originalPrice={p.originalPrice || undefined}
                imageKey={p.imageKey}
                isFeatured={p.isFeatured}
                isBestSelling={p.isBestSelling}
                description={p.description}
              />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}