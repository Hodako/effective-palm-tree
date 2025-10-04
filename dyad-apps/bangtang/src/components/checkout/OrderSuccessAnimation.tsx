"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';

export const OrderSuccessAnimation = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/');
    }, 4000); // Redirect to home after 4 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-card rounded-lg shadow-lg animate-in fade-in-50">
      <div className="relative w-32 h-32 flex items-center justify-center overflow-hidden">
        <Send className="text-primary h-24 w-24 animate-fly" />
      </div>
      <h2 className="text-2xl font-bold mt-6">Purchase Complete!</h2>
      <p className="text-muted-foreground mt-2">
        Your order has been placed successfully.
      </p>
      <p className="text-muted-foreground mt-1">
        You will be redirected to the homepage shortly.
      </p>
    </div>
  );
};