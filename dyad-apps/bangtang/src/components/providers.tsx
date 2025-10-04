"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/src/components/theme-provider";
import { CartProvider } from "@/src/context/CartContext";
import { Toaster } from "@/src/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        disableTransitionOnChange
      >
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}