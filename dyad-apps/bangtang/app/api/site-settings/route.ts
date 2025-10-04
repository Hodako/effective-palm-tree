import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const siteSettings = await prisma.siteSetting.findMany();

    // Convert array of settings to object
    const settings: Record<string, string> = {};
    siteSettings.forEach(setting => {
      settings[setting.key] = setting.value;
    });

    return NextResponse.json(settings, { status: 200 });
  } catch (error) {
    console.error('Fetch site settings error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}
