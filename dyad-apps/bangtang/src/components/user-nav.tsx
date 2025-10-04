"use client";

import React from "react";
import { UserCircle, LogOut } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";

export const UserNav = () => {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <Button variant="ghost" size="icon" className="animate-pulse w-8 h-8 sm:w-9 sm:h-9">
        <UserCircle className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
        <span className="sr-only">Loading user...</span>
      </Button>
    );
  }

  if (!session?.user) {
    return (
      <Button variant="ghost" size="icon" asChild className="w-8 h-8 sm:w-9 sm:h-9">
        <Link href="/login">
          <UserCircle className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="sr-only">Login</span>
        </Link>
      </Button>
    );
  }

  return (
    <div suppressHydrationWarning>
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={session.user.image || ""} alt={session.user.name || "User"} />
            <AvatarFallback>{session.user.name?.charAt(0) || session.user.email?.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{session.user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {session.user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/account">
            <UserCircle className="mr-2 h-4 w-4" />
            <span>Account</span>
          </Link>
        </DropdownMenuItem>
        {session.user.role === "admin" && (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <span className="mr-2 h-4 w-4">⚙️</span>
              <span>Admin Dashboard</span>
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => signOut()}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
  );
};