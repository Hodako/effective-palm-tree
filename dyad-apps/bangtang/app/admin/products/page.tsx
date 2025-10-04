import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Badge } from "@/src/components/ui/badge";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import { getR2PublicUrl } from "@/src/lib/r2";
import { Search } from "@/src/components/admin/Search";
import { ProductActions } from "@/src/components/admin/ProductActions";
import { InitializeOrderButton } from "@/src/components/admin/InitializeOrderButton";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams?: { query?: string };
}) {
  const query = searchParams?.query || "";
  const products = await prisma.product.findMany({
    where: {
      name: {
        contains: query,
        mode: "insensitive",
      },
    },
    include: { category: true },
    orderBy: { order: "asc" },
  });

  // Check if initialization is needed
  const orderValues = products.map(p => p.order);
  const needsInitialization = products.length > 0 && new Set(orderValues).size !== orderValues.length;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button asChild>
          <Link href="/admin/products/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Product
          </Link>
        </Button>
      </div>
      {needsInitialization && <InitializeOrderButton />}
      <Card>
        <CardHeader>
          <CardTitle>Product List</CardTitle>
          <div className="mt-4">
            <Search placeholder="Search products by name..." />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="relative h-12 w-12 rounded-md overflow-hidden border">
                      <Image
                        src={getR2PublicUrl(product.imageKey)}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category.name}</TableCell>
                  <TableCell>৳{product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {product.isFeatured && <Badge>Featured</Badge>}
                      {product.isBestSelling && <Badge variant="secondary">Best Seller</Badge>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <ProductActions
                      productId={product.id}
                      isFirst={index === 0}
                      isLast={index === products.length - 1}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}