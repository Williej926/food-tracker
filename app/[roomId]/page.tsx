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
  const [showHistory, setShowHistory] = useState(false);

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

  // Check if all photos have been seen/rated
  // Sort unreviewed images by upload date (oldest first - order received)
  const unreviewedImages = images
    .filter(img => img.reaction === null)
    .sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime());
  const allPhotosSeen = images.length > 0 && unreviewedImages.length === 0;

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

  // Show history/gallery view
  if (showHistory) {
    return (
      <div className="min-h-screen bg-black text-white p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">All Photos</h1>
            <button
              onClick={() => setShowHistory(false)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
            >
              Back to Swipe
            </button>
          </div>

          {images.length === 0 ? (
            <p className="text-center text-gray-400 mt-12">No photos yet</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[...images]
                .sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime())
                .map((img) => (
                <div key={img.id} className="relative aspect-square bg-gray-800 rounded-lg overflow-hidden">
                  <img
                    src={img.url}
                    alt="Food photo"
                    className="w-full h-full object-cover"
                  />
                  {img.reaction && (
                    <div className="absolute top-2 right-2 text-3xl bg-black/70 rounded-full w-12 h-12 flex items-center justify-center">
                      {img.reaction === 'like' ? '❤️' : '❌'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show "All photos seen" screen
  if (allPhotosSeen) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white p-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">✅</div>
          <h1 className="text-3xl font-bold mb-4">All Photos Seen!</h1>
          <p className="text-gray-400 mb-8">
            You've reviewed all {images.length} photos. Check back later for new uploads!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setShowHistory(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-xl text-lg font-semibold"
            >
              View History
            </button>
            <div className="text-sm text-gray-500">
              <p>❤️ Liked: {images.filter(img => img.reaction === 'like').length}</p>
              <p>❌ Disliked: {images.filter(img => img.reaction === 'dislike').length}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show TikTok swiper for unreviewed photos
  return (
    <div className="relative h-screen w-screen">
      <TikTokSwiper
        images={unreviewedImages}
        roomId={roomId}
        onReaction={handleReaction}
      />
      {/* History button overlay */}
      <button
        onClick={() => setShowHistory(true)}
        className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-lg text-sm backdrop-blur-sm"
      >
        History ({images.length})
      </button>
    </div>
  );
}
