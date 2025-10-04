import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Fetch only public payment settings (bKash and Nagad numbers)
    const bkashSetting = await prisma.paymentSetting.findUnique({
      where: { key: 'BKASH_NUMBER' }
    });
    const nagadSetting = await prisma.paymentSetting.findUnique({
      where: { key: 'NAGAD_NUMBER' }
    });

    const paymentSettings = [
      {
        key: 'BKASH_NUMBER',
        value: bkashSetting?.value || '01712345678'
      },
      {
        key: 'NAGAD_NUMBER',
        value: nagadSetting?.value || '01812345678'
      }
    ];

    return NextResponse.json(paymentSettings);
  } catch (error) {
    console.error('Fetch public payment settings error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
