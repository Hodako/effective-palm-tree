"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { Menu, LogIn } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/src/components/ui/sheet";
import { Logo } from "./logo";

interface MobileNavProps {
  items?: {
    href: string;
    title: string;
  }[];
  logoImageKey?: string | null;
}

export function MobileNav({ items, logoImageKey }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <div className="p-4 border-b border-border">
          <Logo logoImageKey={logoImageKey} />
        </div>
        <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6 pr-2">
          <nav className="flex flex-col space-y-3">
            {items?.map(
              (item) =>
                item.href && (
                  <MobileLink
                    key={item.href}
                    href={item.href}
                    onOpenChange={setOpen}
                    className="text-lg font-medium text-foreground hover:text-primary"
                  >
                    {item.title}
                  </MobileLink>
                )
            )}
          </nav>
        </div>
        <div className="mt-auto border-t border-border p-4">
          <Button asChild className="w-full">
            <Link href="/login" onClick={() => setOpen(false)}>
              <LogIn className="mr-2 h-4 w-4" />
              Login / Signup
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

interface MobileLinkProps extends LinkProps {
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
  ...props
}: MobileLinkProps) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onClick={() => {
        router.push(href.toString());
        onOpenChange?.(false);
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </Link>
  );
}