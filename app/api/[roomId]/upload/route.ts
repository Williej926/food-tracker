import { put } from '@vercel/blob';
import { nanoid } from 'nanoid';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const MAX_FILE_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    // Get file extension
    const ext = file.type.split('/')[1];

    // Upload to Vercel Blob
    const blob = await put(
      `rooms/${roomId}/${Date.now()}_${nanoid()}.${ext}`,
      file,
      {
        access: 'public',
        addRandomSuffix: false,
      }
    );

    return NextResponse.json({
      success: true,
      image: {
        id: blob.pathname,
        url: blob.url,
        uploadedAt: new Date().toISOString(),
        size: file.size,
      },
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    );
  }
}
