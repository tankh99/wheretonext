"use client";

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import MarkdownBlock from "./MarkdownBlock";

interface TripItineraryProps {
  from: string;
  to: string;
  fromLat: number;
  fromLon: number;
  toLat: number;
  toLon: number;
  onComplete: () => void;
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
    if (!isGenerating) {
      onComplete();
    }
  };

  console.log(itinerary)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-b from-black/95 to-[#0a0a0a]/95 
                      rounded-3xl border-4 border-[#86c0d5]/40 shadow-[0_0_80px_rgba(134,192,213,0.5)]
                      overflow-hidden flex flex-col">
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-r from-[#a2171d]/20 via-[#86c0d5]/10 to-[#a2171d]/20 
                        border-b-2 border-[#86c0d5]/30">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#a2171d]" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#86c0d5]" />
          
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#86c0d5] via-white to-[#a2171d] 
                           bg-clip-text text-transparent tracking-wider">
                🗺️ TRIP ITINERARY
              </h2>
              <p className="text-sm text-[#86c0d5]/80 mt-2 font-mono">
                {from} → {to}
              </p>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#a2171d]/20 rounded-lg transition-colors"
              title="Close"
            >
              <span className="text-2xl text-white/70 hover:text-white">×</span>
            </button>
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
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {error ? (
            <div className="text-center text-red-400 p-8">
              <p className="text-xl mb-2">⚠️</p>
              <p>{error}</p>
            </div>
          ) : itinerary ? (
            <div className="prose prose-invert prose-sm sm:prose-base max-w-none
                          prose-headings:text-[#86c0d5] 
                          prose-headings:font-bold
                          prose-h1:text-3xl prose-h1:mb-4 prose-h1:mt-6
                          prose-h2:text-2xl prose-h2:mb-3 prose-h2:mt-5
                          prose-h3:text-xl prose-h3:mb-2 prose-h3:mt-4
                          prose-p:text-white/90 prose-p:leading-relaxed
                          prose-strong:text-white prose-strong:font-bold
                          prose-ul:text-white/90
                          prose-li:my-1
                          prose-a:text-[#86c0d5] prose-a:no-underline hover:prose-a:underline
                          prose-code:text-[#a2171d] prose-code:bg-white/10 prose-code:px-1 prose-code:rounded">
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
        <div className="relative p-6 bg-gradient-to-r from-[#a2171d]/20 via-[#86c0d5]/10 to-[#a2171d]/20 
                        border-t-2 border-[#86c0d5]/30">
          {/* Corner accents */}
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#86c0d5]" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#a2171d]" />
          
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl border-2 border-white/20 text-white
                       hover:bg-white/10 transition-all duration-300
                       font-bold tracking-wide"
            >
              Cancel Trip
            </button>
            <button
              onClick={handleStartTravel}
              disabled={isGenerating}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#a2171d] to-[#86c0d5]
                       border-2 border-white/20 text-white font-bold tracking-wider
                       hover:shadow-[0_0_30px_rgba(134,192,213,0.6)]
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-300 transform hover:scale-105
                       disabled:hover:scale-100
                       flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>Start Journey</span>
                  <span className="text-xl">✈️</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

