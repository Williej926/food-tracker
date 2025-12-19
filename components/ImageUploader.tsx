'use client';

import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface ImageUploaderProps {
  roomId: string;
  onUploadSuccess?: () => void;
}

export default function ImageUploader({
  roomId,
  onUploadSuccess,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (10MB)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      toast.error('Image must be less than 10MB');
      return;
    }

    // Show preview and store file
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
      setSelectedFile(file);
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch(`/api/${roomId}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      toast.success('Photo uploaded successfully!');
      setPreview(null);
      setSelectedFile(null);
      onUploadSuccess?.();
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload photo');
    } finally {
      setUploading(false);
    }
  };

  const handleCancelUpload = () => {
    setPreview(null);
    setSelectedFile(null);
  };

  const handleCameraClick = () => {
    cameraInputRef.current?.click();
  };

  const handleGalleryClick = () => {
    galleryInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    // Reset input
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Preview with confirmation */}
      {preview ? (
        <div className="space-y-4">
          <div className="relative w-full h-96 bg-gray-900 rounded-lg overflow-hidden">
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-contain"
            />
          </div>

          {/* Confirm/Cancel buttons */}
          {!uploading ? (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCancelUpload}
                className="bg-red-600 hover:bg-red-700 text-white text-lg font-semibold py-4 px-6 rounded-xl transition-colors active:scale-95 transform"
              >
                ✕ Cancel
              </button>
              <button
                onClick={handleConfirmUpload}
                className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold py-4 px-6 rounded-xl transition-colors active:scale-95 transform"
              >
                ✓ Upload
              </button>
            </div>
          ) : (
            <div className="text-center text-white">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              <p className="mt-2">Uploading your photo...</p>
            </div>
          )}
        </div>
      ) : (
        /* Upload buttons */
        <div className="space-y-3">
          <button
            onClick={handleCameraClick}
            disabled={uploading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-lg font-semibold py-6 px-6 rounded-xl transition-colors flex items-center justify-center gap-3 active:scale-95 transform"
          >
            <span className="text-3xl">📷</span>
            <span>{uploading ? 'Uploading...' : 'Open Camera'}</span>
          </button>

          <button
            onClick={handleGalleryClick}
            disabled={uploading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white text-lg font-semibold py-6 px-6 rounded-xl transition-colors flex items-center justify-center gap-3 active:scale-95 transform"
          >
            <span className="text-3xl">🖼️</span>
            <span>{uploading ? 'Uploading...' : 'Choose from Gallery'}</span>
          </button>
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleInputChange}
        className="hidden"
      />

      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
