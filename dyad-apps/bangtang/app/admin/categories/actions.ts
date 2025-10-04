"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { deleteFileFromR2 } from "@/src/lib/r2";

export async function deleteCategory(id: string) {
  try {
    // Check if there are any products associated with this category
    const productsInCategory = await prisma.product.count({
      where: { categoryId: id },
    });

    if (productsInCategory > 0) {
      return { success: false, message: 'Cannot delete category with associated products. Please reassign or delete products first.' };
    }

    // Fetch category to get imageKey before deleting
    const categoryToDelete = await prisma.category.findUnique({
      where: { id },
      select: { imageKey: true },
    });

    if (!categoryToDelete) {
      return { success: false, message: 'Category not found.' };
    }

    // Delete from DB
    await prisma.category.delete({
      where: { id },
    });

    // Delete image from R2 if it exists
    if (categoryToDelete.imageKey) {
      try {
        await deleteFileFromR2(categoryToDelete.imageKey);
      } catch (deleteError) {
        console.warn(`Failed to delete image ${categoryToDelete.imageKey} from R2 during category deletion:`, deleteError);
      }
    }

    revalidatePath('/admin/categories');
    return { success: true, message: 'Category deleted successfully' };
  } catch (error: any) {
    console.error("Delete category error:", error);
    return { success: false, message: error.message || 'An unexpected error occurred.' };
  }
}