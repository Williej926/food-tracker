'use client';

import { motion, PanInfo } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Image from 'next/image';

const SWIPE_THRESHOLD = 100; // px for navigation
const REACTION_THRESHOLD = 120; // px for like/dislike

interface ImageData {
  id: string;
  url: string;
  uploadedAt: string;
  reaction: 'like' | 'dislike' | null;
}

interface TikTokSwiperProps {
  images: ImageData[];
  roomId: string;
  onReaction?: (imageId: string, reaction: 'like' | 'dislike') => void;
}

export default function TikTokSwiper({
  images,
  roomId,
  onReaction,
}: TikTokSwiperProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragDirection, setDragDirection] = useState<'x' | 'y' | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isSaving, setIsSaving] = useState(false);

  if (images.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white text-center p-8">
        <div>
          <p className="text-2xl mb-4">No photos yet</p>
          <p className="text-gray-400">
            Waiting for photos to be uploaded...
          </p>
        </div>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  const saveReaction = async (imageId: string, reaction: 'like' | 'dislike') => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      const response = await fetch(`/api/${roomId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageId, reaction }),
      });

      if (!response.ok) throw new Error('Failed to save reaction');

      toast.success(reaction === 'like' ? '❤️ Liked!' : '❌ Disliked!', {
        duration: 1500,
      });

      onReaction?.(imageId, reaction);

      // Optionally vibrate on mobile
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    } catch (error) {
      console.error('Error saving reaction:', error);
      toast.error('Failed to save reaction');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDrag = (e: any, info: PanInfo) => {
    const { offset } = info;
    setDragOffset(offset);

    // Determine drag direction for visual feedback
    if (Math.abs(offset.x) > Math.abs(offset.y)) {
      setDragDirection('x');
    } else {
      setDragDirection('y');
    }
  };

  const handleDragEnd = async (e: any, info: PanInfo) => {
    const { offset } = info;

    // Determine if swipe was more horizontal or vertical
    const isHorizontal = Math.abs(offset.x) > Math.abs(offset.y);

    if (isHorizontal) {
      // HORIZONTAL SWIPE - Like/Dislike
      if (offset.x > REACTION_THRESHOLD) {
        // Swipe RIGHT = LIKE ❤️
        await saveReaction(currentImage.id, 'like');
      } else if (offset.x < -REACTION_THRESHOLD) {
        // Swipe LEFT = DISLIKE ❌
        await saveReaction(currentImage.id, 'dislike');
      }
    } else {
      // VERTICAL SWIPE - Navigation
      if (offset.y < -SWIPE_THRESHOLD && currentIndex < images.length - 1) {
        // Swipe UP = Next image
        setCurrentIndex(currentIndex + 1);
      } else if (offset.y > SWIPE_THRESHOLD && currentIndex > 0) {
        // Swipe DOWN = Previous image
        setCurrentIndex(currentIndex - 1);
      }
    }

    setDragDirection(null);
    setDragOffset({ x: 0, y: 0 });
  };

  // Calculate icon opacity based on drag distance
  const likeOpacity = dragDirection === 'x' && dragOffset.x > 0
    ? Math.min(dragOffset.x / REACTION_THRESHOLD, 1)
    : 0;

  const dislikeOpacity = dragDirection === 'x' && dragOffset.x < 0
    ? Math.min(Math.abs(dragOffset.x) / REACTION_THRESHOLD, 1)
    : 0;

  return (
    <div className="h-screen w-screen overflow-hidden bg-black relative">
      <motion.div
        drag
        dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
        dragElastic={0.2}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        className="h-full w-full relative flex items-center justify-center"
      >
        <Image
          src={currentImage.url}
          alt="Food photo"
          fill
          className="object-contain"
          priority
          unoptimized
        />
      </motion.div>

      {/* Visual feedback overlays - Like */}
      <motion.div
        className="absolute top-1/2 left-20 -translate-y-1/2 text-8xl pointer-events-none"
        style={{ opacity: likeOpacity }}
        initial={{ scale: 0.5 }}
        animate={{ scale: likeOpacity > 0 ? 1 : 0.5 }}
      >
        ❤️
      </motion.div>

      {/* Visual feedback overlays - Dislike */}
      <motion.div
        className="absolute top-1/2 right-20 -translate-y-1/2 text-8xl pointer-events-none"
        style={{ opacity: dislikeOpacity }}
        initial={{ scale: 0.5 }}
        animate={{ scale: dislikeOpacity > 0 ? 1 : 0.5 }}
      >
        ❌
      </motion.div>

      {/* Counter */}
      <div className="absolute bottom-6 right-6 text-white text-xl bg-black/50 px-4 py-2 rounded-full">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Reaction status */}
      <div className="absolute bottom-6 left-6 text-4xl">
        {currentImage.reaction === 'like' && '❤️'}
        {currentImage.reaction === 'dislike' && '❌'}
      </div>

      {/* Swipe hints */}
      {currentIndex === 0 && (
        <div className="absolute top-8 left-0 right-0 text-center text-white/70 text-sm">
          <p>↕ Swipe up/down to navigate</p>
          <p>↔ Swipe left/right to rate</p>
        </div>
      )}
    </div>
  );
}
