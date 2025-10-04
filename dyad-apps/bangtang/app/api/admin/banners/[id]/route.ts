import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';
import { deleteFileFromR2 } from '@/src/lib/r2';

const bannerSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  imageKey: z.string().min(1, "Image is required."),
  link: z.string().optional().nullable(),
  order: z.coerce.number().default(0),
  isActive: z.boolean().default(true),
});

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const banner = await prisma.heroBanner.findUnique({ where: { id: params.id } });
    if (!banner) return NextResponse.json({ message: 'Banner not found' }, { status: 404 });
    return NextResponse.json({ banner }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const validatedData = bannerSchema.parse(body);
    const updatedBanner = await prisma.heroBanner.update({
      where: { id: params.id },
      data: validatedData,
    });
    return NextResponse.json({ message: 'Banner updated successfully', banner: updatedBanner }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const bannerToDelete = await prisma.heroBanner.findUnique({ where: { id: params.id } });
    if (!bannerToDelete) return NextResponse.json({ message: 'Banner not found' }, { status: 404 });

    await prisma.heroBanner.delete({ where: { id: params.id } });
    await deleteFileFromR2(bannerToDelete.imageKey).catch(e => console.warn("Failed to delete R2 file", e));

    return NextResponse.json({ message: 'Banner deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}