"use client";

import { useState, useEffect, useRef } from "react";
import MarkdownBlock from "./MarkdownBlock";
import { Button } from "./ui/button";

interface TripItineraryProps {
  from: string;
  to: string;
  fromLat: number;
  fromLon: number;
  toLat: number;
  toLon: number;
  onComplete: (itinerary: string) => void;
  onClose: () => void;
}

export default function TripItinerary({
  from,
  to,
  fromLat,
  fromLon,
  toLat,
  toLon,
  onComplete,
  onClose,
}: TripItineraryProps) {
  const [itinerary, setItinerary] = useState("");
  const [isGenerating, setIsGenerating] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const generateItinerary = async () => {
      try {
        abortControllerRef.current = new AbortController();
        
        const response = await fetch("/api/generate-itinerary", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from,
            to,
            fromLat,
            fromLon,
            toLat,
            toLon,
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to generate itinerary");
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        if (!reader) {
          throw new Error("No response body");
        }

        let accumulatedText = "";

        while (true) {
          const { done, value } = await reader.read();
          
          if (done) {
            setIsGenerating(false);
            break;
          }

          const chunk = decoder.decode(value, { stream: true });
          accumulatedText += chunk;
          setItinerary(accumulatedText);
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          // Request was cancelled
          return;
        }
        console.error("Error generating itinerary:", err);
        setError("Failed to generate itinerary. Please try again.");
        setIsGenerating(false);
      }
    };

    generateItinerary();

    return () => {
      // Cleanup: abort the request if component unmounts
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [from, to, fromLat, fromLon, toLat, toLon]);

  const handleStartTravel = () => {
    if (!isGenerating && itinerary.trim()) {
      onComplete(itinerary);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full lg:w-[600px] 
                    bg-gradient-to-b from-black/98 to-[#0a0a0a]/98 
                    border-l-4 border-[#86c0d5]/40 shadow-[-20px_0_80px_rgba(134,192,213,0.3)]
                    flex flex-col
                    animate-slide-in-right">
      <div className="relative flex flex-col h-full">
        {/* Header */}
        <div className="relative p-4 sm:p-6 bg-gradient-to-r from-[#a2171d]/20 via-[#86c0d5]/10 to-[#a2171d]/20 
                        border-b-2 border-[#86c0d5]/30 flex-shrink-0">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#a2171d]" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#86c0d5]" />
          
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#86c0d5] via-white to-[#a2171d] 
                           bg-clip-text text-transparent tracking-wider">
                🗺️ TRIP ITINERARY
              </h2>
              <p className="text-xs sm:text-sm text-[#86c0d5]/80 mt-1 font-mono truncate">
                {from} → {to}
              </p>
            </div>
            
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="flex-shrink-0 hover:bg-[#a2171d]/20"
              title="Close"
            >
              <span className="text-2xl text-white/70">×</span>
            </Button>
          </div>

          {/* Generating indicator */}
          {isGenerating && (
            <div className="mt-4 flex items-center gap-3 text-sm text-[#86c0d5]">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#86c0d5] rounded-full animate-bounce" 
                     style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-[#86c0d5] rounded-full animate-bounce" 
                     style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-[#86c0d5] rounded-full animate-bounce" 
                     style={{ animationDelay: "300ms" }} />
              </div>
              <span className="font-mono">Generating your personalized itinerary...</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar min-h-0">
          {error ? (
            <div className="text-center text-red-400 p-8">
              <p className="text-xl mb-2">⚠️</p>
              <p>{error}</p>
            </div>
          ) : itinerary ? (
            <div className="max-w-none">
              <MarkdownBlock text={itinerary} />
              {isGenerating && (
                <span className="inline-block w-2 h-4 bg-[#86c0d5] animate-pulse ml-1" />
              )}
            </div>
          ) : (
            <div className="text-center text-white/50 p-8">
              <div className="text-4xl mb-4">✈️</div>
              <p className="font-mono">Preparing your journey...</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="relative p-4 sm:p-6 bg-gradient-to-r from-[#a2171d]/20 via-[#86c0d5]/10 to-[#a2171d]/20 
                        border-t-2 border-[#86c0d5]/30 flex-shrink-0">
          {/* Corner accents */}
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#86c0d5]" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#a2171d]" />
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-end">
            <Button
              onClick={onClose}
              variant="outline"
              className="text-sm sm:text-base"
            >
              Cancel
            </Button>
            <Button
              onClick={handleStartTravel}
              disabled={isGenerating || !itinerary.trim()}
              variant="default"
              size="lg"
              className="text-sm sm:text-base disabled:hover:scale-100"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>Start Journey</span>
                  <span className="text-lg sm:text-xl">✈️</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

