"use client";

import React from 'react';

interface ActivityPopupProps {
  content: string;
  type: 'image' | 'video';
  style?: React.CSSProperties;
  onClose?: () => void;
}

const ActivityPopup: React.FC<ActivityPopupProps> = ({ content, type, style, onClose }) => {
  return (
    <div
      style={style}
      className="absolute bg-white rounded-lg shadow-xl p-3 w-48 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out animate-popup-appear"
    >
      <div className="flex flex-col">
        <div className="font-bold text-sm mb-2 text-gray-800">
          {type === 'image' ? '📸 Photo from my trip!' : '🎥 Video from my trip!'}
        </div>
        <div className="bg-gray-200 h-24 flex items-center justify-center rounded-md">
          <span className="text-gray-500 text-xs text-center">{content}</span>
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default ActivityPopup;

