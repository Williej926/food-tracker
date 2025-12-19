'use client';

import { use, useState, useEffect } from 'react';
import ImageUploader from '@/components/ImageUploader';
import Image from 'next/image';

interface RecentImage {
  url: string;
  uploadedAt: string;
}

export default function UploadPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const [recentImages, setRecentImages] = useState<RecentImage[]>([]);
  const [copied, setCopied] = useState(false);

  const viewUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/${roomId}`;

  const fetchRecentImages = async () => {
    try {
      const response = await fetch(`/api/${roomId}/images`);
      if (!response.ok) return;

      const data = await response.json();
      setRecentImages((data.images || []).slice(0, 6));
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
            <h2 className="text-xl font-semibold mb-4">Recent Uploads</h2>
            <div className="grid grid-cols-3 gap-3">
              {recentImages.map((img, index) => (
                <div
                  key={index}
                  className="relative aspect-square bg-gray-700 rounded-lg overflow-hidden"
                >
                  <Image
                    src={img.url}
                    alt="Recent upload"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
