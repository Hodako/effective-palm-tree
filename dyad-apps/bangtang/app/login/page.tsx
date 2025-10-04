import React from "react";
import { AuthForm } from "@/src/components/auth/auth-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 bg-gradient-to-br from-background to-muted/50">
      <AuthForm type="login" />
    </div>
  );
}