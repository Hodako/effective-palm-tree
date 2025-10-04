import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

const paymentSettingsSchema = z.object({
  bkashNumber: z.string().min(1, { message: "bKash number is required." }),
  nagadNumber: z.string().min(1, { message: "Nagad number is required." }),
});

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const bkashSetting = await prisma.paymentSetting.findUnique({
      where: { key: 'BKASH_NUMBER' }
    });
    const nagadSetting = await prisma.paymentSetting.findUnique({
      where: { key: 'NAGAD_NUMBER' }
    });

    const settings = {
      bkashNumber: bkashSetting?.value || '',
      nagadNumber: nagadSetting?.value || '',
    };

    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    console.error('Fetch payment settings error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = paymentSettingsSchema.parse(body);

    // Upsert payment settings using key-value pairs
    await prisma.paymentSetting.upsert({
      where: { key: 'BKASH_NUMBER' },
      update: { value: validatedData.bkashNumber },
      create: { key: 'BKASH_NUMBER', value: validatedData.bkashNumber },
    });

    await prisma.paymentSetting.upsert({
      where: { key: 'NAGAD_NUMBER' },
      update: { value: validatedData.nagadNumber },
      create: { key: 'NAGAD_NUMBER', value: validatedData.nagadNumber },
    });

    return NextResponse.json({ message: 'Payment settings saved successfully' }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid input data', errors: error.errors }, { status: 400 });
    }
    console.error('Save payment settings error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}
