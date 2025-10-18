# Fal AI Quick Start Guide

## ⚡ Get Started in 3 Steps

### Step 1: Add Your API Key

Create `.env.local` in the project root (if it doesn't exist):

```bash
# In your terminal:
touch .env.local
```

Add your Fal AI API key:

```env
FAL_KEY=your_api_key_here
```

Get your API key from: https://fal.ai/dashboard

### Step 2: Restart Your Dev Server

```bash
# Stop your current server (Ctrl+C), then:
npm run dev
```

### Step 3: Test It!

Visit: http://localhost:3000/video-test

Try a prompt like:
- "A cinematic view of Paris with the Eiffel Tower at sunset"
- "An aerial view flying over a tropical beach with crystal blue water"
- "A time-lapse of Tokyo's busy streets at night with neon lights"

## 🎯 Integration Examples

### Add to Your Homepage

Edit `src/app/page.tsx`:

```tsx
import TravelGlobe from "../components/TravelGlobe";
import VideoGenerator from "../components/VideoGenerator";

export default function Home() {
  return (
    <div>
      <TravelGlobe />
      
      {/* Add video generator below the globe */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Generate Travel Videos</h2>
        <VideoGenerator />
      </div>
    </div>
  );
}
```

### Create a Dedicated Video Page

The test page is already created at `/video-test`

### Use in Your Own Component

```tsx
import { useFalAI } from '@/hooks/useFalAI';

function MyComponent() {
  const { generateVideo, videoUrl, loading } = useFalAI();
  
  const handleClick = () => {
    generateVideo({
      prompt: "Your video description here"
    });
  };
  
  return (
    <div>
      <button onClick={handleClick}>Generate</button>
      {loading && <p>Generating...</p>}
      {videoUrl && <video src={videoUrl} controls />}
    </div>
  );
}
```

## 📁 Files Created

- ✅ `/src/utils/falAI.ts` - Core Fal AI utilities
- ✅ `/src/hooks/useFalAI.ts` - React hook for easy usage
- ✅ `/src/components/VideoGenerator.tsx` - Pre-built UI component
- ✅ `/src/app/api/fal-ai/generate-video/route.ts` - API endpoint
- ✅ `/src/app/api/fal-ai/video-status/route.ts` - Status check endpoint
- ✅ `/src/app/api/fal-ai/video-result/route.ts` - Result retrieval endpoint
- ✅ `/src/app/video-test/page.tsx` - Test page

## 🔒 Security Best Practices

✅ **Do:**
- Keep API key in `.env.local` (never commit to git)
- Use the provided API routes (server-side)
- Add `.env.local` to `.gitignore`

❌ **Don't:**
- Expose API key in client-side code
- Commit `.env.local` to version control
- Use `NEXT_PUBLIC_FAL_KEY` in production

## 💰 Billing

- Text-to-video is charged per generation
- Check your usage: https://fal.ai/dashboard
- Typical cost: ~$0.05-0.10 per video (check current pricing)
- Consider caching generated videos

## 🎨 Customization

### Change Video Settings

```tsx
generateVideo({
  prompt: "Your prompt",
  duration: 5,           // seconds (default: 3)
  aspectRatio: "16:9",   // or "9:16" for vertical
  seed: 42,              // for reproducible results
  model: "fal-ai/fast-svd/text-to-video" // or other models
});
```

### Style the Component

Edit `/src/components/VideoGenerator.tsx` to match your app's design.

## 🐛 Troubleshooting

**"Failed to generate video"**
- Check your API key is correct
- Restart dev server after adding `.env.local`
- Verify API key has credits: https://fal.ai/dashboard

**"Cannot find module '@fal-ai/client'"**
- Run: `npm install` (package is already in package.json)

**Video generation is slow**
- Normal! Text-to-video takes 30-90 seconds
- Progress logs show in the UI

## 📚 Learn More

- Full guide: `FAL_AI_INTEGRATION.md`
- Fal AI docs: https://fal.ai/docs
- Available models: https://fal.ai/models

## 🚀 Next Steps

1. ✅ Add your API key to `.env.local`
2. ✅ Restart your dev server
3. ✅ Visit `/video-test` to try it
4. 🎨 Customize the UI to match your app
5. 🔗 Integrate into your travel destination pages
6. 🚢 Deploy to production (Vercel auto-handles env vars)

Happy video generating! 🎥

