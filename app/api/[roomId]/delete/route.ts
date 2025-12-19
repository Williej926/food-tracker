import { del, list } from '@vercel/blob';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;
    const body = await request.json();
    const { imageId } = body;

    if (!imageId) {
      return NextResponse.json(
        { error: 'Missing imageId' },
        { status: 400 }
      );
    }

    // Delete the image from Vercel Blob
    await del(imageId);

    // Also remove the reaction for this image from reactions.json
    try {
      const reactionsPath = `rooms/${roomId}/reactions.json`;
      const { blobs } = await list({ prefix: reactionsPath });

      if (blobs.length > 0) {
        const response = await fetch(blobs[0].url);
        const reactions = await response.json();

        // Remove this image's reaction
        delete reactions[imageId];

        // Re-upload the updated reactions
        const { put } = await import('@vercel/blob');
        await put(reactionsPath, JSON.stringify(reactions, null, 2), {
          access: 'public',
          contentType: 'application/json',
          addRandomSuffix: false,
        });
      }
    } catch (error) {
      console.log('No reactions to clean up:', error);
    }

    return NextResponse.json({
      success: true,
      deletedImageId: imageId,
    });
  } catch (error) {
    console.error('Error deleting image:', error);
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    );
  }
}
