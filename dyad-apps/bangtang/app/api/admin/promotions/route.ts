import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

const promotionSchema = z.object({
  title: z.string().min(1, { message: "Title is required." }),
  description: z.string().min(1, { message: "Description is required." }),
  imageKey: z.string().min(1, { message: "Image is required." }),
  link: z.string().min(1, { message: "Link is required." }),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

// GET all promotions
export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const promotions = await prisma.justForYouCard.findMany({
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({ promotions }, { status: 200 });
  } catch (error) {
    console.error('Fetch promotions API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// POST (Create) a new promotion
export async function POST(req: Request) {
  const session = await auth();

  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = promotionSchema.parse(body);

    const newPromotion = await prisma.justForYouCard.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        imageKey: validatedData.imageKey,
        link: validatedData.link,
        order: validatedData.order,
        isActive: validatedData.isActive,
      },
    });

    return NextResponse.json({ message: 'Promotion created successfully', promotion: newPromotion }, { status: 201 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Create promotion API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}
