"use client";

import { useEffect, useRef } from "react";

interface UseTravelMusicProps {
  isPlaying: boolean;
  musicPath?: string;
  volume?: number;
}

/**
 * Custom hook to manage travel music playback
 * Plays music on loop when traveling and stops when arrived
 */
export function useTravelMusic({
  isPlaying,
  musicPath = "/sounds/travel-music.mp3",
  volume = 0.5,
}: UseTravelMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio element
    if (!audioRef.current) {
      audioRef.current = new Audio(musicPath);
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
    }

    const audio = audioRef.current;

    // Play or pause based on isPlaying state
    if (isPlaying) {
      // Reset to start and play
      audio.currentTime = 0;
      const playPromise = audio.play();
      
      // Handle play promise to avoid console errors
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Audio playback failed:", error);
        });
      }
    } else {
      // Fade out effect (optional, for smoother stop)
      audio.pause();
      audio.currentTime = 0;
    }

    // Cleanup on unmount
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [isPlaying, musicPath, volume]);

  // Cleanup audio element on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return {
    setVolume: (newVolume: number) => {
      if (audioRef.current) {
        audioRef.current.volume = Math.max(0, Math.min(1, newVolume));
      }
    },
  };
}

