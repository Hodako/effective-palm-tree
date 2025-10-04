import React from "react";
import { AccountSidebarNav } from "@/src/components/account/AccountSidebarNav";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-extrabold tracking-tight mb-8 text-center md:text-left">
        My Account
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <AccountSidebarNav />
        </aside>
        <main className="md:col-span-3">{children}</main>
      </div>
    </div>
  );
}