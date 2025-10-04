"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { deleteFileFromR2 } from "@/src/lib/r2";

export async function deleteProduct(id: string) {
  try {
    const productToDelete = await prisma.product.findUnique({
      where: { id },
      select: { imageKey: true },
    });

    if (!productToDelete) {
      return { success: false, message: 'Product not found.' };
    }

    await prisma.product.delete({
      where: { id },
    });

    if (productToDelete.imageKey) {
      try {
        await deleteFileFromR2(productToDelete.imageKey);
      } catch (deleteError) {
        console.warn(`Failed to delete image ${productToDelete.imageKey} from R2 during product deletion:`, deleteError);
      }
    }

    revalidatePath('/admin/products');
    return { success: true, message: 'Product deleted successfully' };
  } catch (error: any) {
    console.error("Delete product error:", error);
    return { success: false, message: error.message || 'An unexpected error occurred.' };
  }
}

export async function moveProduct(id: string, direction: 'up' | 'down') {
  try {
    const productToMove = await prisma.product.findUnique({ where: { id } });
    if (!productToMove) {
      throw new Error('Product not found');
    }

    let otherProduct;
    if (direction === 'up') {
      otherProduct = await prisma.product.findFirst({
        where: { order: { lt: productToMove.order } },
        orderBy: { order: 'desc' },
      });
    } else { // down
      otherProduct = await prisma.product.findFirst({
        where: { order: { gt: productToMove.order } },
        orderBy: { order: 'asc' },
      });
    }

    if (!otherProduct) {
      return { success: true, message: 'Cannot move further.' };
    }

    // Swap order values
    await prisma.$transaction([
      prisma.product.update({ where: { id: productToMove.id }, data: { order: otherProduct.order } }),
      prisma.product.update({ where: { id: otherProduct.id }, data: { order: productToMove.order } }),
    ]);

    revalidatePath('/admin/products');
    return { success: true, message: `Product moved ${direction}.` };
  } catch (error: any) {
    console.error(`Move product ${direction} error:`, error);
    return { success: false, message: error.message || 'An unexpected error occurred.' };
  }
}

export async function reorderProducts() {
  try {
    const products = await prisma.product.findMany({
        orderBy: {
            createdAt: 'asc' // A sensible default order
        }
    });

    const updates = products.map((product, index) => {
        return prisma.product.update({
            where: { id: product.id },
            data: { order: index }
        });
    });

    await prisma.$transaction(updates);
    revalidatePath('/admin/products');
    return { success: true, message: "Product order has been initialized." };
  } catch (error: any) {
    console.error("Reorder products error:", error);
    return { success: false, message: error.message || 'An unexpected error occurred.' };
  }
}