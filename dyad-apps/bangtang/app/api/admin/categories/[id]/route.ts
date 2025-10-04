import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';
import { deleteFileFromR2 } from '@/src/lib/r2';

const categorySchema = z.object({
  name: z.string().min(1, { message: "Category name is required." }),
  slug: z.string().min(1, { message: "Category slug is required." }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, and use hyphens for spaces."),
  imageKey: z.string().optional().nullable(),
});

// GET a single category by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id: params.id },
    });

    if (!category) {
      return NextResponse.json({ message: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json({ category }, { status: 200 });
  } catch (error) {
    console.error('Fetch category API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// PUT (Update) an existing category by ID
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = categorySchema.parse(body);

    const { id } = params;

    // Fetch current category to check for imageKey change
    const currentCategory = await prisma.category.findUnique({
      where: { id },
      select: { imageKey: true, slug: true },
    });

    if (!currentCategory) {
      return NextResponse.json({ message: 'Category not found' }, { status: 404 });
    }

    // Check if slug is being changed to an existing one (excluding itself)
    if (validatedData.slug !== currentCategory.slug) {
      const existingCategoryWithNewSlug = await prisma.category.findUnique({
        where: { slug: validatedData.slug },
      });
      if (existingCategoryWithNewSlug) {
        return NextResponse.json({ message: 'A category with this slug already exists.' }, { status: 409 });
      }
    }

    // If imageKey has changed and old one existed, delete the old image from R2
    if (currentCategory.imageKey && validatedData.imageKey !== currentCategory.imageKey) {
      try {
        await deleteFileFromR2(currentCategory.imageKey);
        console.log(`Old category image ${currentCategory.imageKey} deleted from R2.`);
      } catch (deleteError) {
        console.warn(`Failed to delete old category image ${currentCategory.imageKey} from R2:`, deleteError);
      }
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json({ message: 'Category updated successfully', category: updatedCategory }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Update category API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// DELETE a category by ID
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = params;

    // Fetch category to get imageKey before deleting
    const categoryToDelete = await prisma.category.findUnique({
      where: { id },
      select: { imageKey: true },
    });

    if (!categoryToDelete) {
      return NextResponse.json({ message: 'Category not found' }, { status: 404 });
    }

    // Check if there are any products associated with this category
    const productsInCategories = await prisma.product.count({
      where: { categoryId: id },
    });

    if (productsInCategories > 0) {
      return NextResponse.json({ message: 'Cannot delete category with associated products. Please reassign or delete products first.' }, { status: 400 });
    }

    await prisma.category.delete({
      where: { id },
    });

    // Delete image from R2 if it exists
    if (categoryToDelete.imageKey) {
      try {
        await deleteFileFromR2(categoryToDelete.imageKey);
        console.log(`Category image ${categoryToDelete.imageKey} deleted from R2.`);
      } catch (deleteError) {
        console.warn(`Failed to delete image ${categoryToDelete.imageKey} from R2 during category deletion:`, deleteError);
      }
    }

    return NextResponse.json({ message: 'Category deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Delete category API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}