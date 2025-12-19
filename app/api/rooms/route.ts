import { nanoid } from 'nanoid';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Generate obscure room ID (11 characters for ~2.7M combinations)
    const roomId = nanoid(11);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    return NextResponse.json({
      roomId,
      uploadUrl: `${baseUrl}/${roomId}/upload`,
      viewUrl: `${baseUrl}/${roomId}`,
    });
  } catch (error) {
    console.error('Error creating room:', error);
    return NextResponse.json(
      { error: 'Failed to create room' },
      { status: 500 }
    );
  }
}
