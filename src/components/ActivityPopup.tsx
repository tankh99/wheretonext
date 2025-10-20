"use client";

import React, { useState } from 'react';
import Image from "next/image"
interface ActivityPopupProps {
  content: string;
  type: 'image' | 'video';
  style?: React.CSSProperties;
  onClose?: () => void;
}

const ActivityPopup: React.FC<ActivityPopupProps> = ({ content, type, style,  onClose }) => {
  const [error, setError] = useState(false);

  return (
    <div
      style={style}
      className="absolute bg-white rounded-lg shadow-xl p-3 w-48 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out animate-popup-appear"
    >
      <div className="flex flex-col">
        <div className="font-bold text-sm mb-2 text-gray-800">
          {type === 'image' ? '📸 Photo from my trip!' : '🎥 Video from my trip!'}
        </div>
        <div className="bg-gray-200 h-24 flex items-center justify-center rounded-md overflow-hidden">
          {error ? (
            <span className="text-red-500 text-xs">Failed to load</span>
          ) : type === 'image' ? (
            <Image
              src={content}
              width={100}
              height={100}
              alt="Travel memory"
              className="w-full h-full object-cover"
              onError={() => setError(true)}
            />
          ) : (
            <video
              src={content}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              onError={() => setError(true)}
            >
              <source src={content} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs hover:bg-red-600"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default ActivityPopup;

