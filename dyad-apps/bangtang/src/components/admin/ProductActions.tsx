"use client";

import React from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/src/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/src/components/ui/alert-dialog";
import { Button } from "@/src/components/ui/button";
import { MoreHorizontal, Trash2, Edit, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";
import { deleteProduct, moveProduct } from "@/app/admin/products/actions";

interface ProductActionsProps {
  productId: string;
  isFirst: boolean;
  isLast: boolean;
}

export function ProductActions({ productId, isFirst, isLast }: ProductActionsProps) {
  const handleDelete = async () => {
    const result = await deleteProduct(productId);
    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error("Failed to delete product", { description: result.message });
    }
  };

  const handleMove = async (direction: 'up' | 'down') => {
    const result = await moveProduct(productId, direction);
    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(`Failed to move product`, { description: result.message });
    }
  };

  return (
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild>
            <Link href={`/admin/products/${productId}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleMove('up')} disabled={isFirst}>
            <ArrowUp className="mr-2 h-4 w-4" />
            Move Up
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleMove('down')} disabled={isLast}>
            <ArrowDown className="mr-2 h-4 w-4" />
            Move Down
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <AlertDialogTrigger asChild>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the product and its image from storage.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}