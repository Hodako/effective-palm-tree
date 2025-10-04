import React from "react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { format } from "date-fns";
import { User, CreditCard, Mail, Package, Hash } from "lucide-react";
import { OrderStatusUpdater } from "@/src/components/admin/OrderStatusUpdater";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "default";
      case "PROCESSING":
        return "secondary";
      case "PAYMENT_VERIFIED":
        return "outline";
      case "CANCELLED":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Order #{order.id.slice(-8)}</h1>
          <p className="text-muted-foreground">
            Placed on {format(new Date(order.createdAt), "PPP")}
          </p>
        </div>
        <Badge variant={getStatusVariant(order.status)} className="text-lg px-4 py-2">
          {order.status.replace("_", " ")}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Package className="h-5 w-5" /> Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between items-start p-2 bg-muted/50 rounded-md">
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm text-muted-foreground">Recipient: {item.recipientEmail}</p>
                    </div>
                    <p className="font-medium">৳{(item.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>৳{order.total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-medium">{order.user.name}</p>
              <p className="text-sm text-muted-foreground">{order.user.email}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Method</p>
                <p className="font-medium">{order.paymentMethod}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Transaction No.</p>
                <p className="font-mono text-sm">{order.transactionNumber}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Update Status</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}