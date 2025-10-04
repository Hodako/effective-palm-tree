"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { useCart } from "@/src/context/CartContext";

export const CartIcon = () => {
  const { cartItems } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const itemCount = mounted ? cartItems.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <Button variant="ghost" size="icon" asChild className="w-8 h-8 sm:w-9 sm:h-9">
      <Link href="/cart" className="relative">
        <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
        {itemCount > 0 && (
          <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
            {itemCount}
          </Badge>
        )}
        <span className="sr-only">Shopping Cart</span>
      </Link>
    </Button>
  );
};