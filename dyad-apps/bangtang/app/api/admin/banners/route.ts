import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

const bannerSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  imageKey: z.string().min(1, "Image is required."),
  link: z.string().optional().nullable(),
  order: z.coerce.number().default(0),
  isActive: z.boolean().default(true),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = bannerSchema.parse(body);
    const newBanner = await prisma.heroBanner.create({ data: validatedData });
    return NextResponse.json({ message: 'Banner created successfully', banner: newBanner }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Create banner API error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}