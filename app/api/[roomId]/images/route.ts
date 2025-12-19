import { list, head } from '@vercel/blob';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;

    // List all images in this room
    const { blobs } = await list({
      prefix: `rooms/${roomId}/`,
    });

    // Filter out reactions.json file
    const imageBlobs = blobs.filter(
      (blob) => !blob.pathname.endsWith('reactions.json')
    );

    // Fetch reactions
    let reactions: Record<string, 'like' | 'dislike'> = {};
    try {
      const reactionsBlob = blobs.find((b) =>
        b.pathname.endsWith('reactions.json')
      );
      if (reactionsBlob) {
        const response = await fetch(reactionsBlob.url);
        reactions = await response.json();
      }
    } catch (error) {
      // No reactions file yet, that's ok
      console.log('No reactions found:', error);
    }

    // Map images with reactions
    const images = imageBlobs.map((blob) => ({
      id: blob.pathname,
      url: blob.url,
      uploadedAt: blob.uploadedAt,
      size: blob.size,
      reaction: reactions[blob.pathname] || null,
    }));

    // Sort by upload date (newest first)
    images.sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );

    return NextResponse.json({ images });
  } catch (error) {
    console.error('Error fetching images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    );
  }
}
