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
// We will create BannerActions next
// import { BannerActions } from "@/src/components/admin/BannerActions"; 

export default async function AdminBannersPage() {
  const banners = await prisma.heroBanner.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Hero Banners</h1>
        <Button asChild>
          <Link href="/admin/banners/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Banner
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Banner List</CardTitle>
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
              {banners.map((banner) => (
                <TableRow key={banner.id}>
                  <TableCell>
                    <div className="relative h-12 w-24 rounded-md overflow-hidden border">
                      <Image src={getR2PublicUrl(banner.imageKey)} alt={banner.title} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{banner.title}</TableCell>
                  <TableCell>{banner.order}</TableCell>
                  <TableCell>
                    <Badge variant={banner.isActive ? "default" : "secondary"}>
                      {banner.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {/* <BannerActions bannerId={banner.id} /> */}
                     <Button variant="outline" size="sm" asChild><Link href={`/admin/banners/${banner.id}/edit`}>Edit</Link></Button>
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