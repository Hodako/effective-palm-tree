import React from "react";
import { AuthForm } from "@/src/components/auth/auth-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12">
      <AuthForm type="signup" />
    </div>
  );
}