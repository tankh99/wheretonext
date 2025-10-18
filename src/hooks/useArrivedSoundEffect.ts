"use client";

import {useCallback, useEffect, useRef} from "react";

const ARRIVED_SOUND_PATH = "/sounds/city-found-sound.mp3";

export function useArrivedSoundEffect(volume = 0.5) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Pre-load the audio element
    if (!audioRef.current) {
      audioRef.current = new Audio(ARRIVED_SOUND_PATH);
    }

    const audio = audioRef.current;

    // Update volume if it changes
    audio.volume = volume;

    return () => {
      // Cleanup on unmount
      if (audio) {
        audio.pause();
        audio.src = "";
      }
    };
  }, [volume]);

  const playSound = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(error => {
        console.warn("Arrival sound playback failed:", error);
      });
    }
  }, []);

  return {playSound};
}
