'use client';

import { useEffect, useState } from 'react';
import { use } from 'react';
import TikTokSwiper from '@/components/TikTokSwiper';

interface ImageData {
  id: string;
  url: string;
  uploadedAt: string;
  reaction: 'like' | 'dislike' | null;
}

export default function ViewerPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    try {
      const response = await fetch(`/api/${roomId}/images`);
      if (!response.ok) throw new Error('Failed to fetch images');

      const data = await response.json();
      setImages(data.images || []);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();

    // Poll for new images every 5 seconds
    const interval = setInterval(fetchImages, 5000);
    return () => clearInterval(interval);
  }, [roomId]);

  const handleReaction = (imageId: string, reaction: 'like' | 'dislike') => {
    // Update local state optimistically
    setImages((prev) =>
      prev.map((img) =>
        img.id === imageId ? { ...img, reaction } : img
      )
    );
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
          <p className="text-xl">Loading photos...</p>
        </div>
      </div>
    );
  }

  return (
    <TikTokSwiper
      images={images}
      roomId={roomId}
      onReaction={handleReaction}
    />
  );
}
