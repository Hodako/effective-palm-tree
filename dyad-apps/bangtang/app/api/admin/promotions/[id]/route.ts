import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

const promotionUpdateSchema = z.object({
  title: z.string().min(1, { message: "Title is required." }).optional(),
  description: z.string().min(1, { message: "Description is required." }).optional(),
  imageKey: z.string().min(1, { message: "Image is required." }).optional(),
  link: z.string().min(1, { message: "Link is required." }).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

// GET a single promotion by ID
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const promotion = await prisma.justForYouCard.findUnique({
      where: { id: params.id },
    });

    if (!promotion) {
      return NextResponse.json({ message: 'Promotion not found' }, { status: 404 });
    }

    return NextResponse.json({ promotion }, { status: 200 });
  } catch (error) {
    console.error('Fetch promotion API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// PATCH (Update) a promotion by ID
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();

  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = promotionUpdateSchema.parse(body);

    const updatedPromotion = await prisma.justForYouCard.update({
      where: { id: params.id },
      data: validatedData,
    });

    return NextResponse.json({ message: 'Promotion updated successfully', promotion: updatedPromotion }, { status: 200 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Update promotion API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

// DELETE a promotion by ID
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();

  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await prisma.justForYouCard.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Promotion deleted successfully' }, { status: 200 });

  } catch (error) {
    console.error('Delete promotion API error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}
