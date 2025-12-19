'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function HomePage() {
  const [creating, setCreating] = useState(false);
  const [roomData, setRoomData] = useState<{
    uploadUrl: string;
    viewUrl: string;
  } | null>(null);
  const router = useRouter();

  const createRoom = async () => {
    setCreating(true);
    try {
      const response = await fetch('/api/rooms', {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to create room');

      const data = await response.json();
      setRoomData(data);
    } catch (error) {
      console.error('Error creating room:', error);
      toast.error('Failed to create room');
    } finally {
      setCreating(false);
    }
  };

  const copyUrl = async (url: string, type: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(`${type} URL copied!`);
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy URL');
    }
  };

  const goToUpload = () => {
    if (roomData) {
      router.push(roomData.uploadUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {!roomData ? (
          /* Initial state - Create room */
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Food Tracker</h1>
            <p className="text-xl text-gray-300 mb-12">
              Diet accountability through photo sharing
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4">How it works:</h2>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">📸</span>
                  <div>
                    <h3 className="font-semibold">You upload food photos</h3>
                    <p className="text-gray-300">
                      Take pictures of what you eat throughout the day
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">👀</span>
                  <div>
                    <h3 className="font-semibold">Partner reviews</h3>
                    <p className="text-gray-300">
                      They view your photos in a TikTok-style swipe interface
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">❤️</span>
                  <div>
                    <h3 className="font-semibold">Get feedback</h3>
                    <p className="text-gray-300">
                      Swipe right to like, left to dislike - stay accountable!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={createRoom}
              disabled={creating}
              className="bg-white text-purple-900 hover:bg-gray-100 disabled:bg-gray-400 disabled:text-gray-700 text-xl font-bold py-6 px-12 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg"
            >
              {creating ? 'Creating...' : 'Create New Room'}
            </button>
          </div>
        ) : (
          /* Room created - Show URLs */
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-2 text-center">
              Room Created!
            </h2>
            <p className="text-gray-300 text-center mb-8">
              Save these links to access your room
            </p>

            {/* Upload URL */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-yellow-300">
                📤 Your Upload Link (Save this!)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={roomData.uploadUrl}
                  readOnly
                  className="flex-1 bg-black/30 px-4 py-3 rounded-lg text-sm"
                />
                <button
                  onClick={() => copyUrl(roomData.uploadUrl, 'Upload')}
                  className="bg-yellow-600 hover:bg-yellow-700 px-6 py-3 rounded-lg font-medium"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* View URL */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-2 text-green-300">
                👁️ Partner Viewing Link (Share this!)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={roomData.viewUrl}
                  readOnly
                  className="flex-1 bg-black/30 px-4 py-3 rounded-lg text-sm"
                />
                <button
                  onClick={() => copyUrl(roomData.viewUrl, 'View')}
                  className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-medium"
                >
                  Copy
                </button>
              </div>
            </div>

            <button
              onClick={goToUpload}
              className="w-full bg-white text-purple-900 hover:bg-gray-100 text-xl font-bold py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95"
            >
              Start Uploading Photos
            </button>

            <p className="text-xs text-gray-400 text-center mt-6">
              Keep these links saved! There's no way to recover them if lost.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
