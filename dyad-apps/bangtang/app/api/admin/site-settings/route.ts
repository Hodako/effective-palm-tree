import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET() {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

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

export async function POST(req: Request) {
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Update each setting
    const updates = Object.entries(body).map(async ([key, value]) => {
      return prisma.siteSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      });
    });

    await Promise.all(updates);

    return NextResponse.json({ message: 'Site settings saved successfully' }, { status: 200 });
  } catch (error) {
    console.error('Save site settings error:', error);
    return NextResponse.json({ message: 'Internal server error', error: (error as Error).message }, { status: 500 });
  }
}
