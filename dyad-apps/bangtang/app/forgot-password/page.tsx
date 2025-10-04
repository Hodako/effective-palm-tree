"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { requestPasswordReset } from "@/app/auth/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full h-11 text-lg font-semibold" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
      Send Reset Link
    </Button>
  );
}

export default function ForgotPasswordPage() {
  const [state, formAction] = useFormState(requestPasswordReset, { success: false, message: "" });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success("Request sent!", { description: state.message });
      } else {
        toast.error("Request failed", { description: state.message });
      }
    }
  }, [state]);

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 bg-gradient-to-br from-background to-muted/50">
      <Card className="w-full max-w-md mx-auto animate-in fade-in-0 zoom-in-95 shadow-lg">
        <CardHeader className="p-6 pb-4">
          <CardTitle className="text-3xl font-bold text-center text-primary">
            Forgot Password?
          </CardTitle>
          <p className="text-center text-muted-foreground text-sm mt-2">
            Enter your email to receive a password reset link.
          </p>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <form action={formAction} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" className="h-10" required />
            </div>
            <SubmitButton />
          </form>
          <p className="text-center text-sm text-muted-foreground mt-5">
            Remember your password?{" "}
            <Button variant="link" asChild className="p-0 h-auto text-primary hover:text-primary/80">
              <Link href="/login">Login</Link>
            </Button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}