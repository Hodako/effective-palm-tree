"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Loader2, Chrome, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(1, { message: "Full name is required." }).optional(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type AuthFormProps = {
  type: "login" | "signup";
};

export const AuthForm = ({ type }: AuthFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: type === "login" ? { email: "", password: "" } : { name: "", email: "", password: "" },
  });

  const { register, handleSubmit, formState: { errors } } = form;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setServerError(null);

    if (type === 'login') {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError("Invalid email or password.");
        toast.error("Login failed!");
      } else {
        // Send login notification email
        fetch('/api/auth/login-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: values.email }),
        }).catch(console.error);

        toast.success("Login successful!");
        router.push("/");
      }
    } else {
      // Signup
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Registration failed.');
        }

        // Auto-login after successful registration
        const signInResult = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });

        if (signInResult?.error) {
          toast.success("Registration successful!", {
            description: "Please log in with your new account.",
          });
          router.push('/login');
        } else {
          toast.success("Registration successful!", {
            description: "Welcome! You're now logged in.",
          });
          router.push("/");
        }

        form.reset();
      } catch (error: any) {
        setServerError(error.message);
        toast.error("Registration failed!");
      }
    }

    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto animate-in fade-in-0 zoom-in-95 shadow-lg">
      <CardHeader className="p-6 pb-4">
        <CardTitle className="text-3xl font-bold text-center text-primary">
          {type === "login" ? "Welcome Back!" : "Join Bangla Premium"}
        </CardTitle>
        <p className="text-center text-muted-foreground text-sm mt-2">
          {type === "login" ? "Sign in to your account to continue." : "Create your account in seconds."}
        </p>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        {serverError && (
          <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
            <p className="text-sm text-destructive text-center">{serverError}</p>
          </div>
        )}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          {type === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" {...register("name")} className="h-10" />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" placeholder="m@example.com" {...register("email")} className="h-10" />
            {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              {type === "login" && (
                <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} {...register("password")} className="h-10 pr-10" />
              <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.password && <p className="text-sm text-destructive mt-1">{errors.password.message}</p>}
          </div>
          <Button type="button" onClick={() => onSubmit(form.getValues())} className="w-full h-11 text-lg font-semibold" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {type === "login" ? "Login" : "Sign Up"}
          </Button>
        </form>
        <div className="relative my-7">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with</span></div>
        </div>
        <Button variant="outline" className="w-full h-11 text-base" onClick={() => signIn("google", { callbackUrl: "/" })} disabled={isLoading}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Google_Favicon_2025.svg" alt="Google" className="mr-2 h-5 w-5" />
          Continue with Google
        </Button>
        {type === "login" ? (
          <p className="text-center text-sm text-muted-foreground mt-5">
            Don&apos;t have an account? <Link href="/signup" className="text-primary hover:underline">Sign Up</Link>
          </p>
        ) : (
          <p className="text-center text-sm text-muted-foreground mt-5">
            Already have an account? <Link href="/login" className="text-primary hover:underline">Login</Link>
          </p>
        )}
      </CardContent>
    </Card>
  );
};