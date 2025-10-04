import { NextResponse } from 'next/server';
import { uploadFileToR2 } from '@/src/lib/r2';
import { auth } from '@/auth';

export async function POST(req: Request) {
  const session = await auth();

  // Ensure only authenticated admins can upload
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const folder = formData.get('folder') as string | null;

    if (!file) {
      return NextResponse.json({ message: 'No file uploaded.' }, { status: 400 });
    }

    const imageKey = await uploadFileToR2(file, folder || 'products'); // Default to 'products' folder
    return NextResponse.json({ success: true, imageKey }, { status: 200 });

  } catch (error) {
    console.error('R2 upload API error:', error);
    return NextResponse.json({ message: 'Failed to upload image.', error: (error as Error).message }, { status: 500 });
  }
}