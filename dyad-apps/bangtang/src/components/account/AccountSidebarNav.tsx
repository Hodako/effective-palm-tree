"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { User, Package, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";

const navItems = [
  { href: "/account/profile", title: "Profile", icon: User },
  { href: "/account/orders", title: "My Orders", icon: Package },
];

export const AccountSidebarNav = () => {
  const pathname = usePathname();

  return (
    <div className="bg-card border border-border rounded-lg p-1 md:p-2">
      <nav className="flex flex-row items-center justify-around md:flex-col md:space-y-1 md:items-stretch">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors md:flex-row md:gap-3",
              pathname === item.href && "bg-accent text-accent-foreground font-medium"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium md:text-sm">{item.title}</span>
          </Link>
        ))}
        <Button
          variant="ghost"
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex flex-col items-center gap-1 p-2 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors md:flex-row md:justify-start md:gap-3 md:w-full"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs font-medium md:text-sm">Sign Out</span>
        </Button>
      </nav>
    </div>
  );
};