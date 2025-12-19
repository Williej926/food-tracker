import { put, list } from '@vercel/blob';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;
    const body = await request.json();
    const { imageId, reaction } = body;

    if (!imageId || !reaction) {
      return NextResponse.json(
        { error: 'Missing imageId or reaction' },
        { status: 400 }
      );
    }

    if (reaction !== 'like' && reaction !== 'dislike') {
      return NextResponse.json(
        { error: 'Reaction must be "like" or "dislike"' },
        { status: 400 }
      );
    }

    // Fetch existing reactions
    let reactions: Record<string, 'like' | 'dislike'> = {};
    const reactionsPath = `rooms/${roomId}/reactions.json`;

    try {
      const { blobs } = await list({ prefix: reactionsPath });
      if (blobs.length > 0) {
        const response = await fetch(blobs[0].url);
        reactions = await response.json();
      }
    } catch (error) {
      // No reactions file yet, start fresh
      console.log('No existing reactions, creating new file');
    }

    // Update reactions
    reactions[imageId] = reaction;

    // Save back to blob storage
    await put(reactionsPath, JSON.stringify(reactions, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    });

    return NextResponse.json({
      success: true,
      imageId,
      reaction,
    });
  } catch (error) {
    console.error('Error saving reaction:', error);
    return NextResponse.json(
      { error: 'Failed to save reaction' },
      { status: 500 }
    );
  }
}
