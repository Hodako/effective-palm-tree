"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { useCart } from "@/src/context/CartContext";
import { X } from "lucide-react";
import { getR2PublicUrl } from "@/src/lib/r2";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container min-h-[calc(100vh-64px)] py-8 md:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Your cart is empty.
          </p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-card border rounded-lg p-4 sm:p-6 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={getR2PublicUrl(item.imageKey)}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <h3 className="font-semibold text-sm leading-tight line-clamp-2">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">Quantity: {item.quantity}</p>
                    <p className="font-semibold text-sm sm:hidden mt-1">৳{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch sm:flex-row sm:items-center sm:self-auto sm:gap-4">
                  <p className="font-semibold text-base hidden sm:block">৳{(item.price * item.quantity).toFixed(2)}</p>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeFromCart(item.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-card border rounded-lg p-6 sticky top-24">
            <h2 className="text-xl md:text-2xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>৳{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base md:text-lg font-bold mt-4">
                <span>Total</span>
                <span>৳{total.toFixed(2)}</span>
              </div>
            </div>
            <Button asChild className="w-full mt-6" size="lg">
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}