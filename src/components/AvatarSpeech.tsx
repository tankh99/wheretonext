"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface AvatarSpeechProps {
  text: string;
  className?: string;
}

export default function AvatarSpeech({ text, className = "" }: AvatarSpeechProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingSpeed = 50; // milliseconds per character

    const typeText = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeText, typingSpeed);
      } else {
        setIsTyping(false);
      }
    };

    // Start typing after a short delay
    const startDelay = setTimeout(typeText, 500);
    
    return () => clearTimeout(startDelay);
  }, [text]);

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Speech Bubble */}
      <div className="relative mb-4">
        <div className="bg-white rounded-2xl px-6 py-4 shadow-lg border-2 border-gray-200 max-w-sm">
          <p className="text-gray-800 text-lg font-medium text-center">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-1 h-5 bg-gray-800 ml-1 animate-pulse">
                |
              </span>
            )}
          </p>
        </div>
        {/* Speech bubble tail */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
          <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
        </div>
        {/* Speech bubble tail shadow */}
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
          <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-gray-200"></div>
        </div>
      </div>

      {/* Avatar */}
      <div className="relative">
        <Image
          src="/transparent_cute_avatar.png"
          alt="Cute Avatar"
          width={120}
          height={120}
          className="drop-shadow-lg"
          priority
        />
      </div>
    </div>
  );
}
