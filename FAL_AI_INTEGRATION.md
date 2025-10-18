# Fal AI Text-to-Video Integration Guide

This guide explains how to use the Fal AI text-to-video capabilities integrated into your travel app.

## Setup

### 1. Get Your API Key

1. Sign up at [fal.ai](https://fal.ai)
2. Navigate to your [Dashboard](https://fal.ai/dashboard)
3. Go to Account Settings > API Tokens
4. Generate a new API token

### 2. Configure Environment Variables

Create or update `.env.local` in the root of your project:

```env
# Fal AI API Key (Server-side - REQUIRED)
FAL_KEY=your_fal_api_key_here

# Optional: For direct client-side access (not recommended for production)
NEXT_PUBLIC_FAL_KEY=your_fal_api_key_here
```

⚠️ **Security Note**: For production, always use server-side API routes (recommended setup) to keep your API key secure.

### 3. Install Dependencies

The `@fal-ai/client` package has already been installed.

## Architecture

The integration consists of several layers:

```
Components (VideoGenerator.tsx)
    ↓
Hooks (useFalAI.ts)
    ↓
API Routes (Next.js API)
    ↓
Utils (falAI.ts)
    ↓
Fal AI API
```

## Usage

### Option 1: Using the Pre-built Component (Easiest)

Import and use the `VideoGenerator` component:

```tsx
import VideoGenerator from '@/components/VideoGenerator';

export default function MyPage() {
  return (
    <div>
      <h1>AI Video Generator</h1>
      <VideoGenerator />
    </div>
  );
}
```

### Option 2: Using the Hook (Custom UI)

For more control, use the `useFalAI` hook directly:

```tsx
'use client';

import { useFalAI } from '@/hooks/useFalAI';
import { useState } from 'react';

export default function CustomVideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const { generateVideo, loading, videoUrl, error, status } = useFalAI();

  const handleGenerate = async () => {
    await generateVideo({
      prompt,
      duration: 3, // seconds
      aspectRatio: '16:9',
      seed: 12345, // for reproducible results
    });
  };

  return (
    <div>
      <input 
        value={prompt} 
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter video prompt..."
      />
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? 'Generating...' : 'Generate'}
      </button>
      
      {status && <p>Status: {status}</p>}
      {error && <p>Error: {error}</p>}
      {videoUrl && <video src={videoUrl} controls />}
    </div>
  );
}
```

### Option 3: Direct API Calls

You can also call the API routes directly:

```typescript
// Submit video generation request
const response = await fetch('/api/fal-ai/generate-video', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'A beautiful sunset over the ocean',
    duration: 3,
  }),
});

const { requestId } = await response.json();

// Check status
const statusResponse = await fetch(
  `/api/fal-ai/video-status?requestId=${requestId}`
);
const status = await statusResponse.json();

// Get result when completed
const resultResponse = await fetch(
  `/api/fal-ai/video-result?requestId=${requestId}`
);
const result = await resultResponse.json();
console.log(result.video.url);
```

## API Reference

### useFalAI Hook

```typescript
const {
  generateVideo,  // Function to generate video
  loading,        // Boolean: is request in progress
  error,          // String | null: error message
  videoUrl,       // String | null: URL of generated video
  progress,       // String[]: progress logs
  status,         // "idle" | "generating" | "polling" | "completed" | "error"
  reset,          // Function to reset state
} = useFalAI();
```

### TextToVideoInput Type

```typescript
interface TextToVideoInput {
  prompt: string;          // Required: text description of the video
  model?: string;          // Optional: model ID (default: "fal-ai/fast-svd/text-to-video")
  duration?: number;       // Optional: duration in seconds
  aspectRatio?: string;    // Optional: e.g., "16:9", "9:16"
  seed?: number;           // Optional: for reproducible results
}
```

## Available Models

### 1. Text-to-Video (Default)
- Model ID: `fal-ai/fast-svd/text-to-video`
- Best for: General video generation from text prompts
- Speed: Fast (30-60 seconds)

### 2. Avatar Text-to-Video
- Model ID: `argil/avatars/text-to-video`
- Best for: Speaking avatars
- Requires: avatar ID, text, voice ID

Example for avatar video:

```typescript
import { submitAvatarVideo, getAvatarVideoResult } from '@/utils/falAI';

// Submit avatar video
const { requestId } = await submitAvatarVideo({
  avatar: 'avatar-name',
  text: 'Hello, welcome to my video!',
  voice: 'voice-name',
});

// Get result
const result = await getAvatarVideoResult(requestId);
```

## Integration with Travel App

### Example: Generate Travel Destination Videos

```tsx
'use client';

import { useFalAI } from '@/hooks/useFalAI';

export function TravelVideoGenerator({ destination }: { destination: string }) {
  const { generateVideo, loading, videoUrl } = useFalAI();

  const generateTravelVideo = async () => {
    await generateVideo({
      prompt: `A cinematic tour of ${destination}, showing famous landmarks, beautiful scenery, and local culture, high quality, 4k`,
      duration: 5,
      aspectRatio: '16:9',
    });
  };

  return (
    <div>
      <button onClick={generateTravelVideo} disabled={loading}>
        {loading ? 'Creating Video...' : `Generate ${destination} Video`}
      </button>
      {videoUrl && (
        <div>
          <h3>Your {destination} Travel Video</h3>
          <video src={videoUrl} controls autoPlay />
        </div>
      )}
    </div>
  );
}
```

## Tips for Best Results

1. **Be Specific**: More detailed prompts produce better results
   - ❌ "A city"
   - ✅ "A bustling Tokyo street at night with neon signs and people walking"

2. **Include Style Keywords**: cinematographic, 4k, high-quality, professional
   
3. **Describe Movement**: pan left, zoom in, tracking shot, aerial view

4. **Lighting & Atmosphere**: golden hour, sunset, dramatic lighting, soft focus

5. **Use Seeds**: For consistent results across multiple generations

## Troubleshooting

### API Key Issues
- Ensure `FAL_KEY` is set in `.env.local`
- Restart your development server after adding environment variables

### Generation Fails
- Check your API quota at fal.ai dashboard
- Verify your prompt doesn't contain prohibited content
- Try a simpler prompt first to test the integration

### Slow Generation
- Text-to-video typically takes 30-90 seconds
- Complex prompts may take longer
- Check Fal AI status page for service issues

## Cost Considerations

- Check [Fal AI Pricing](https://fal.ai/pricing) for current rates
- Text-to-video generation is billed per request
- Consider implementing rate limiting for production apps
- Cache generated videos to avoid regenerating the same content

## Next Steps

1. Test the integration with the pre-built `VideoGenerator` component
2. Customize the UI to match your travel app's design
3. Integrate video generation into your travel destination pages
4. Add caching to store generated videos
5. Consider adding user authentication and rate limiting

## Support

- [Fal AI Documentation](https://fal.ai/docs)
- [Fal AI Models](https://fal.ai/models)
- [API Reference](https://fal.ai/docs/api-reference)

