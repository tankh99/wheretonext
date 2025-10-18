'use client';

import { useState } from "react";
import { useFalAI } from "@/hooks/useFalAI";

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState("");
  const { generateVideo, loading, error, videoUrl, progress, status, reset } = useFalAI();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    await generateVideo({
      prompt,
      // Optional: customize these parameters
      // model: "fal-ai/fast-svd/text-to-video",
      // duration: 3, // seconds
      // aspectRatio: "16:9",
      // seed: 12345,
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">AI Video Generator</h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
              Enter your video prompt
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., A beautiful sunset over the ocean with waves crashing on the beach..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
              disabled={loading}
            />
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                loading || !prompt.trim()
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {loading ? "Generating..." : "Generate Video"}
            </button>

            {(videoUrl || error) && (
              <button
                onClick={reset}
                className="px-4 py-2 border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Status Display */}
        {status !== "idle" && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <div className="flex items-center space-x-2">
              <div className="text-sm font-medium text-gray-700">
                Status: <span className="text-blue-600">{status}</span>
              </div>
              {loading && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              )}
            </div>
          </div>
        )}

        {/* Progress Logs */}
        {progress.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Progress:</h3>
            <div className="bg-gray-50 rounded-md p-3 max-h-40 overflow-y-auto">
              {progress.map((log, index) => (
                <div key={index} className="text-xs text-gray-600 mb-1">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <h3 className="text-sm font-medium text-red-800 mb-1">Error</h3>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Video Display */}
        {videoUrl && (
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Generated Video</h3>
            <div className="bg-black rounded-lg overflow-hidden">
              <video
                src={videoUrl}
                controls
                autoPlay
                loop
                className="w-full"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="mt-2 flex space-x-2">
              <a
                href={videoUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Download Video
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Usage Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm font-medium text-blue-900 mb-2">💡 Tips for better results:</h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Be specific and descriptive in your prompts</li>
          <li>Include details about lighting, movement, and atmosphere</li>
          <li>Video generation may take 30-60 seconds</li>
          <li>Try different seeds for variations of the same prompt</li>
        </ul>
      </div>
    </div>
  );
}

