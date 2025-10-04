import React from "react";
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  Settings,
  LayoutGrid,
  Image as ImageIcon,
  Heart,
  Send,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

const AdminSidebar = async () => {
  const session = await auth();

  return (
    <aside className="w-64 flex-shrink-0 bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="flex items-center gap-2 p-4 border-b border-sidebar-accent">
        <Avatar className="h-8 w-8">
          <AvatarImage src={session?.user?.image || ""} />
          <AvatarFallback>
            {session?.user?.name?.charAt(0) || "A"}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-semibold text-sm">{session?.user?.name}</span>
          <span className="text-xs text-muted-foreground">
            {session?.user?.email}
          </span>
        </div>
      </div>
      <nav className="flex-1 p-2 space-y-1">
        <Link href="/admin" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Home className="h-4 w-4" /><span>Dashboard</span>
        </Link>
        <Link href="/admin/orders" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <ShoppingCart className="h-4 w-4" /><span>Orders</span>
        </Link>
        <Link href="/admin/products" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Package className="h-4 w-4" /><span>Products</span>
        </Link>
        <Link href="/admin/categories" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <LayoutGrid className="h-4 w-4" /><span>Categories</span>
        </Link>
        <Link href="/admin/customers" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Users className="h-4 w-4" /><span>Customers</span>
        </Link>
        <Link href="/admin/banners" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <ImageIcon className="h-4 w-4" /><span>Banners</span>
        </Link>
        <Link href="/admin/promotions" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Heart className="h-4 w-4" /><span>Promotions</span>
        </Link>
        <Link href="/admin/broadcast" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Send className="h-4 w-4" /><span>Broadcast</span>
        </Link>
      </nav>
      <div className="mt-auto p-2 border-t border-sidebar-accent space-y-1">
        <Link href="/admin/payment-settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <CreditCard className="h-4 w-4" /><span>Payment Settings</span>
        </Link>
        <Link href="/admin/settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Settings className="h-4 w-4" /><span>Site Settings</span>
        </Link>
      </div>
    </aside>
  );
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    redirect("/access-denied");
  }

  return (
    <div className="flex min-h-screen bg-muted/40">
      <AdminSidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
