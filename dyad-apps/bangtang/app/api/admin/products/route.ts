import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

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

// GET all products
export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error('Fetch products API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// POST (Create) a new product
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
