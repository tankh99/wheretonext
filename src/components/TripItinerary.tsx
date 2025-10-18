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
    <div className="fixed inset-y-0 right-0 z-50 w-full lg:w-[600px] bg-white/80 backdrop-blur-xl border-l border-border shadow-2xl flex flex-col animate-slide-in-right">
      <div className="relative flex flex-col h-full">
        {/* Header */}
        <div className="relative p-4 sm:p-6 border-b-2 border-border flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                🗺️ Trip Itinerary
              </h2>
              <p className="text-xs sm:text-sm text-foreground/70 mt-1 truncate">
                {from} → {to}
              </p>
            </div>
            
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="flex-shrink-0"
              title="Close"
            >
              <span className="text-2xl text-foreground/70">×</span>
            </Button>
          </div>

          {/* Generating indicator */}
          {isGenerating && (
            <div className="mt-4 flex items-center gap-3 text-sm text-foreground/80">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span>Generating your personalized itinerary...</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar min-h-0">
          {error ? (
            <div className="text-center text-destructive p-8">
              <p className="text-xl mb-2">⚠️</p>
              <p>{error}</p>
            </div>
          ) : itinerary ? (
            <div className="max-w-none">
              <MarkdownBlock text={itinerary} />
              {isGenerating && (
                <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-1" />
              )}
            </div>
          ) : (
            <div className="text-center text-foreground/50 p-8">
              <div className="text-4xl mb-4">✈️</div>
              <p>Preparing your journey...</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="relative p-4 sm:p-6 border-t-2 border-border flex-shrink-0">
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
              className="text-sm sm:text-base"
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

