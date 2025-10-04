import React from "react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold mb-4">Access Denied</h1>
      <p className="text-xl text-muted-foreground mb-6">
        You do not have permission to view this page.
      </p>
      <Button asChild>
        <Link href="/">Go to Homepage</Link>
      </Button>
    </div>
  );
}