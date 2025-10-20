"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import OnboardingButton from "../../../components/OnboardingButton";
import { getSessionUserId } from "../../../utils/userId";
import Image from "next/image"
 
export default function AvatarPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null | string>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isChangingAvatar, setIsChangingAvatar] = useState(false);

  const generateUploadUrl = useMutation(api.avatars.generateUploadUrl);
  const updateAvatarImage = useMutation(api.avatars.updateAvatarImage);
  const createAvatarMutation = useMutation(api.avatars.createAvatar);
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate aspect ratio (1:1)
    const img = new window.Image();
    img.onload = () => {
      const aspectRatio = img.width / img.height;
      if (Math.abs(aspectRatio - 1) > 0.1) {
        setError('Please select an image with 1:1 aspect ratio (square)');
        return;
      }
      
      setError(null);
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    };
    img.src = URL.createObjectURL(file);
  };

  const handleAvatarChange = async () => {
    if (previewUrl && selectedFile) {
      setIsChangingAvatar(true);
      
      // Simulate loading time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Replace with cute avatar
      setAvatar("/transparent_cute_avatar.png");
      setPreviewUrl("/transparent_cute_avatar.png");
      setSelectedFile("/transparent_cute_avatar.png");
      setIsChangingAvatar(false);
    }
  }


  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setError(null);

    try {
      // If selectedFile is a string (cute avatar), skip upload and go directly to avatar creation
      if (typeof selectedFile === 'string') {
        const userId = getSessionUserId();
        const avatar = await createAvatarMutation({
          userId: userId,
          name: `User ${userId.slice(0, 8)}`,
          latitude: 0,
          longitude: 0,
          color: "#4A90E2",
        });

        // Update avatar with image URL
        await updateAvatarImage({ 
          userId: userId,
          imageUrl: selectedFile 
        });

        // Navigate to next step
        router.push('/onboarding/travel-style');
        return;
      }

      // Generate upload URL
      const uploadUrl = await generateUploadUrl();
      
      // Upload file to Convex storage
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": selectedFile.type },
        body: selectedFile,
      });
      
      const { storageId } = await result.json();
      
      const userId = getSessionUserId();
      const avatar = await createAvatarMutation({
        userId: userId,
        name: `User ${userId.slice(0, 8)}`,
        latitude: 0,
        longitude: 0,
        color: "#4A90E2",
      });
      // Get the file URL
      const fileUrl = `${process.env.NEXT_PUBLIC_CONVEX_URL}/api/storage/${storageId}`;
      
      // Update avatar with image URL
      await updateAvatarImage({ 
        userId: userId,
        imageUrl: fileUrl 
      });

      // Navigate to next step
      router.push('/onboarding/travel-style');
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleNext = () => {
    if (selectedFile) {
      handleUpload();
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Create Your Avatar
          </h1>
          <p className="text-lg text-gray-600">
            Upload a square image (1:1 aspect ratio) to represent yourself on the globe
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 mb-8">
          <div className="text-center">
            {previewUrl ? (
              <div className="mb-6 relative">
                <Image
                  src={previewUrl}
                  alt="Avatar preview"
                  width={128}
                  height={128}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-[#86c0d5]"
                />
                {isChangingAvatar && (
                  <div className="absolute inset-0 w-32 h-32 rounded-full mx-auto bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  {isChangingAvatar ? 'Processing...' : 'Ready to Avatar You?'}
                </p>
              </div>
            ) : (
              <div className="w-32 h-32 rounded-full mx-auto bg-gray-200 flex items-center justify-center mb-6">
                <span className="text-4xl text-gray-400">👤</span>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-[#86c0d5] text-white rounded-xl font-semibold hover:bg-[#6ba8c4] transition-colors duration-300"
              >
                {selectedFile ? 'Change Image' : 'Select Image'}
              </button>
              
              {previewUrl && selectedFile && (
                <button
                  onClick={handleAvatarChange}
                  disabled={isChangingAvatar}
                  className="px-6 py-3 bg-purple-500 text-white rounded-xl font-semibold hover:bg-purple-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isChangingAvatar ? 'Processing...' : 'Use Cute Avatar'}
                </button>
              )}
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-4">{error}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between">
          <OnboardingButton
            variant="back"
            onClick={handleBack}
          />
          <OnboardingButton
            variant="next"
            onClick={handleNext}
            disabled={!selectedFile || isUploading}
          />
        </div>

        {isUploading && (
          <div className="text-center mt-4">
            <p className="text-[#86c0d5] font-semibold">Uploading...</p>
          </div>
        )}
      </div>
    </div>
  );
}
