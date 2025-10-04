import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';
import { deleteFileFromR2 } from '@/src/lib/r2';

const productSchema = z.object({
  name: z.string().min(1, { message: "Product name is required." }),
  slug: z.string().min(1, { message: "Product slug is required." }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, and use hyphens for spaces."),
  description: z.string().min(1, { message: "Product description is required." }),
  price: z.number().min(0.01, { message: "Price must be a positive number." }),
  originalPrice: z.number().optional().nullable(),
  categoryId: z.string().min(1, { message: "Category is required." }),
  imageKey: z.string().min(1, { message: "Product image is required." }),
  isFeatured: z.boolean().default(false),
  isBestSelling: z.boolean().default(false),
});

// GET a single product by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { category: true },
    });

    if (!product) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product }, { status: 200 });
  } catch (error) {
    console.error('Fetch product API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// POST (Create) a new product - This route is now for specific ID operations, so POST should be handled by a separate /api/admin/products route.
// However, since the previous POST was in this file, I'll keep it here for now, but ideally, it should be in /api/admin/products/route.ts
export async function POST(req: Request) {
  const session = await auth();

  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = productSchema.parse(body);

    const existingProduct = await prisma.product.findUnique({
      where: { slug: validatedData.slug },
    });

    if (existingProduct) {
      return NextResponse.json({ message: 'A product with this slug already exists.' }, { status: 409 });
    }

    const newProduct = await prisma.product.create({
      data: {
        name: validatedData.name,
        slug: validatedData.slug,
        description: validatedData.description,
        price: validatedData.price,
        originalPrice: validatedData.originalPrice,
        categoryId: validatedData.categoryId,
        imageKey: validatedData.imageKey,
        isFeatured: validatedData.isFeatured,
        isBestSelling: validatedData.isBestSelling,
      },
    });

    return NextResponse.json({ message: 'Product created successfully', product: newProduct }, { status: 201 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Create product API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}


// PUT (Update) an existing product by ID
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
    const validatedData = productSchema.parse(body);

    const { id } = params;

    // Fetch current product to check for imageKey change
    const currentProduct = await prisma.product.findUnique({
      where: { id },
      select: { imageKey: true, slug: true },
    });

    if (!currentProduct) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    // Check if slug is being changed to an existing one (excluding itself)
    if (validatedData.slug !== currentProduct.slug) {
      const existingProductWithNewSlug = await prisma.product.findUnique({
        where: { slug: validatedData.slug },
      });
      if (existingProductWithNewSlug) {
        return NextResponse.json({ message: 'A product with this slug already exists.' }, { status: 409 });
      }
    }

    // If imageKey has changed, delete the old image from R2
    if (validatedData.imageKey && validatedData.imageKey !== currentProduct.imageKey) {
      try {
        await deleteFileFromR2(currentProduct.imageKey);
        console.log(`Old image ${currentProduct.imageKey} deleted from R2.`);
      } catch (deleteError) {
        console.warn(`Failed to delete old image ${currentProduct.imageKey} from R2:`, deleteError);
        // Continue with product update even if old image deletion fails
      }
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json({ message: 'Product updated successfully', product: updatedProduct }, { status: 200 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Update product API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// DELETE a product by ID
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

    // Fetch product to get imageKey before deleting
    const productToDelete = await prisma.product.findUnique({
      where: { id },
      select: { imageKey: true },
    });

    if (!productToDelete) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    await prisma.product.delete({
      where: { id },
    });

    // Delete image from R2
    try {
      await deleteFileFromR2(productToDelete.imageKey);
      console.log(`Product image ${productToDelete.imageKey} deleted from R2.`);
    } catch (deleteError) {
      console.warn(`Failed to delete image ${productToDelete.imageKey} from R2 during product deletion:`, deleteError);
      // Log warning but don't block deletion if R2 delete fails
    }

    return NextResponse.json({ message: 'Product deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Delete product API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}