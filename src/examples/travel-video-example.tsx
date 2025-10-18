/**
 * Example: Travel Destination Video Generator
 * 
 * This example shows how to integrate Fal AI video generation
 * with your travel app's destination pages.
 */

'use client';

import { useFalAI } from '@/hooks/useFalAI';
import { useState } from 'react';

interface TravelVideoGeneratorProps {
  destination: string;
  description?: string;
}

export function TravelVideoGenerator({ 
  destination, 
  description 
}: TravelVideoGeneratorProps) {
  const { generateVideo, loading, videoUrl, error, status, reset } = useFalAI();
  const [customPrompt, setCustomPrompt] = useState('');

  const defaultPrompt = `A cinematic travel video showcasing ${destination}, featuring iconic landmarks, beautiful scenery, local culture, and atmosphere. High quality, 4K, professional cinematography, ${description || ''}`;

  const handleGenerateDefault = async () => {
    await generateVideo({
      prompt: defaultPrompt,
      duration: 5,
      aspectRatio: '16:9',
    });
  };

  const handleGenerateCustom = async () => {
    if (!customPrompt.trim()) return;
    
    await generateVideo({
      prompt: customPrompt,
      duration: 5,
      aspectRatio: '16:9',
    });
  };

  return (
    <div className="space-y-6 p-6 bg-white rounded-lg shadow-lg">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Generate {destination} Video
        </h3>
        <p className="text-gray-600">
          Create an AI-generated video tour of this destination
        </p>
      </div>

      {/* Quick Generate */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Quick Generate</h4>
        <button
          onClick={handleGenerateDefault}
          disabled={loading}
          className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Generating Video...' : `Generate ${destination} Tour Video`}
        </button>
      </div>

      {/* Custom Prompt */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Or customize your prompt</h4>
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder={`e.g., "A sunset view of ${destination} with dramatic golden hour lighting..."`}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          disabled={loading}
        />
        <button
          onClick={handleGenerateCustom}
          disabled={loading || !customPrompt.trim()}
          className="mt-2 w-full py-2 px-4 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Generate with Custom Prompt
        </button>
      </div>

      {/* Status */}
      {status !== 'idle' && status !== 'completed' && (
        <div className="flex items-center justify-center space-x-2 p-4 bg-blue-50 rounded-md">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
          <span className="text-sm text-blue-700 font-medium">
            {status === 'generating' && 'Submitting request...'}
            {status === 'polling' && 'Generating your video... (this may take 30-60 seconds)'}
          </span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">{error}</p>
          <button
            onClick={reset}
            className="mt-2 text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Video Result */}
      {videoUrl && (
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden bg-black">
            <video
              src={videoUrl}
              controls
              autoPlay
              loop
              className="w-full"
              poster="/placeholder-video.jpg"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          
          <div className="flex space-x-2">
            <a
              href={videoUrl}
              download={`${destination}-tour.mp4`}
              className="flex-1 py-2 px-4 bg-green-600 text-white text-center rounded-md font-medium hover:bg-green-700 transition-colors"
            >
              Download Video
            </a>
            <button
              onClick={reset}
              className="py-2 px-4 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors"
            >
              Generate New
            </button>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="text-xs text-gray-500 space-y-1">
        <p>💡 <strong>Tip:</strong> Videos typically take 30-60 seconds to generate</p>
        <p>🎬 <strong>Tip:</strong> Be specific about lighting, time of day, and style for best results</p>
      </div>
    </div>
  );
}

/**
 * Example usage in a destination page:
 * 
 * import { TravelVideoGenerator } from '@/examples/travel-video-example';
 * 
 * export default function ParisPage() {
 *   return (
 *     <div>
 *       <h1>Paris, France</h1>
 *       <p>The City of Light...</p>
 *       
 *       <TravelVideoGenerator 
 *         destination="Paris"
 *         description="featuring the Eiffel Tower, Louvre Museum, and charming cafes"
 *       />
 *     </div>
 *   );
 * }
 */

