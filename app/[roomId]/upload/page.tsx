'use client';

import { use, useState, useEffect } from 'react';
import ImageUploader from '@/components/ImageUploader';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface RecentImage {
  id: string;
  url: string;
  uploadedAt: string;
  reaction: 'like' | 'dislike' | null;
}

export default function UploadPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const [recentImages, setRecentImages] = useState<RecentImage[]>([]);
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const viewUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/${roomId}`;

  const fetchRecentImages = async () => {
    try {
      const response = await fetch(`/api/${roomId}/images`);
      if (!response.ok) return;

      const data = await response.json();
      setRecentImages((data.images || []));
    } catch (error) {
      console.error('Error fetching recent images:', error);
    }
  };

  useEffect(() => {
    fetchRecentImages();
  }, [roomId]);

  const handleUploadSuccess = () => {
    fetchRecentImages();
  };

  const copyViewUrl = async () => {
    try {
      await navigator.clipboard.writeText(viewUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleDelete = async (imageId: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    setDeleting(imageId);
    try {
      const response = await fetch(`/api/${roomId}/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageId }),
      });

      if (!response.ok) throw new Error('Failed to delete');

      toast.success('Photo deleted');
      setRecentImages(prev => prev.filter(img => img.id !== imageId));
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete photo');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 mt-6">
          <h1 className="text-3xl font-bold mb-2">Upload Photos</h1>
          <p className="text-gray-400">Share your food with your partner</p>
        </div>

        {/* Share view URL */}
        <div className="bg-white/10 rounded-xl p-4 mb-8">
          <p className="text-sm text-gray-300 mb-2">Viewing Link:</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={viewUrl}
              readOnly
              className="flex-1 bg-black/30 px-4 py-2 rounded-lg text-sm"
            />
            <button
              onClick={copyViewUrl}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Uploader */}
        <ImageUploader roomId={roomId} onUploadSuccess={handleUploadSuccess} />

        {/* Recent uploads */}
        {recentImages.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">Your Photos ({recentImages.length})</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {recentImages.map((img) => (
                <div
                  key={img.id}
                  className="relative aspect-square bg-gray-700 rounded-lg overflow-hidden group"
                >
                  <Image
                    src={img.url}
                    alt="Uploaded photo"
                    fill
                    className="object-cover"
                    unoptimized
                  />

                  {/* Reaction indicator */}
                  {img.reaction && (
                    <div className="absolute top-2 right-2 text-3xl bg-black/70 rounded-full w-12 h-12 flex items-center justify-center">
                      {img.reaction === 'like' ? '❤️' : '❌'}
                    </div>
                  )}

                  {/* Delete button */}
                  <button
                    onClick={() => handleDelete(img.id)}
                    disabled={deleting === img.id}
                    className="absolute bottom-2 right-2 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                  >
                    {deleting === img.id ? 'Deleting...' : 'Delete'}
                  </button>

                  {/* No reaction overlay */}
                  {!img.reaction && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-sm">Not rated yet</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
