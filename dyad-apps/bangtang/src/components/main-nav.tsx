import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

interface MainNavProps extends React.HTMLAttributes<HTMLElement> {
  items?: {
    href: string;
    title: string;
  }[];
}

export function MainNav({ className, items, ...props }: MainNavProps) {
  return (
    <nav
      className={cn("hidden md:flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      {items?.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}