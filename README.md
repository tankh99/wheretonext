# 🌍 Travel App - Where To Next!

Where to go? An interactive 3D globe application for exploring travel destinations with AI-powered trip itineraries.

## Features

- **Interactive 3D Globe**: Click anywhere on the globe to explore destinations
- **AI Trip Itineraries**: Generate personalized travel itineraries using OpenAI before your avatar travels
- **Animated Avatar Movement**: Watch your avatar travel along great circle paths
- **Random Destination**: Lottery-style destination randomizer
- **Travel Music**: Background music that plays while traveling
- **Popular Destinations**: Quick access to famous cities around the world

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory and add your OpenAI API key:

```bash
OPENAI_API_KEY=sk-your-api-key-here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

### 3. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. (Optional) Starting Convex

If using Convex for backend features:

```bash
npx convex dev
```

## New Feature: AI Trip Itineraries

When you select a destination (either by clicking the globe or choosing from the sidebar), the app will:

1. **Generate a personalized itinerary** using OpenAI's GPT-4
2. **Stream the itinerary in real-time** as it's being generated
3. Display the itinerary in beautiful **markdown format** including:
   - Best time to visit
   - Top attractions
   - Local cuisine recommendations
   - Transportation tips
   - Cultural etiquette
   - Budget estimates
4. **Start the avatar journey** once you click "Start Journey"

The itinerary generation happens automatically before each trip, providing a cinematic "planning phase" experience.

## Technologies Used

- **Next.js 15** - React framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **OpenAI API** - AI-powered trip itineraries
- **shadcn/ui** - Component system (Button)
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-itinerary/  # OpenAI API route
│   └── page.tsx                  # Main page
├── components/
│   ├── ui/
│   │   └── button.tsx           # Central Button component (shadcn)
│   ├── Globe.tsx                # 3D Globe component
│   ├── TravelGlobe.tsx          # Main travel interface
│   ├── TripItinerary.tsx        # Itinerary modal with streaming
│   └── MarkdownBlock.tsx        # Markdown renderer
├── hooks/
│   ├── useAvatarMovement.ts     # Avatar animation
│   └── useTravelMusic.ts        # Background music
├── lib/
│   └── utils.ts                 # Utility functions (cn)
└── utils/
    └── globeUtils.ts            # Globe calculations
```

## Component System

The app uses a centralized component system with **shadcn/ui**:

- **Button Component**: All buttons across the app use a single Button component with variants
  - See [BUTTON_COMPONENT.md](./BUTTON_COMPONENT.md) for detailed documentation
  - Variants: `default`, `outline`, `ghost`, `secondary`, `danger`, `glow`, `link`
  - Sizes: `default`, `sm`, `lg`, `xl`, `icon`, `iconLg`
  - Fully themed to match the Cyberglobe Explorer aesthetic
