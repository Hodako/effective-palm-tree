import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/ui/table";
import { Badge } from "@/src/components/ui/badge";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import { getR2PublicUrl } from "@/src/lib/r2";

export default async function AdminPromotionsPage() {
  const promotions = await prisma.justForYouCard.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Promotions (Just for You)</h1>
        <Button asChild>
          <Link href="/admin/promotions/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Promotion
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Promotion List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {promotions.map((promo) => (
                <TableRow key={promo.id}>
                  <TableCell>
                    <div className="relative h-12 w-24 rounded-md overflow-hidden border">
                      <Image src={getR2PublicUrl(promo.imageKey)} alt={promo.title} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{promo.title}</TableCell>
                  <TableCell>{promo.order}</TableCell>
                  <TableCell>
                    <Badge variant={promo.isActive ? "default" : "secondary"}>
                      {promo.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <Button variant="outline" size="sm" asChild><Link href={`/admin/promotions/${promo.id}/edit`}>Edit</Link></Button>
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