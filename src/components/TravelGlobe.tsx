"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Globe from "./Globe";
import { POPULAR_DESTINATIONS } from "@/utils/globeUtils";
import { useTravelMusic } from "@/hooks/useTravelMusic";
import { useArrivedSoundEffect } from "@/hooks/useArrivedSoundEffect";
import TripItinerary from "./TripItinerary";
import { Button } from "./ui/button";
import MarkdownBlock from "./MarkdownBlock";
import { getSessionUserId } from "../utils/userId";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api"

type Popup = {
  id: number;
  type: 'image' | 'video';
  content: string;
  position: {
    x: number,
    y: number
  }
}

const ACTIVITY_MESSAGES = [
  "Eating...",
  "Walking...",
  "Swimming at the beach...",
  "Partying...",
  "Meeting new people...",
  "Trying local coffee...",
  "Visiting museums...",
  "Taking photos...",
  "Getting lost (in a good way)...",
  "Enjoying the view...",
];

export default function TravelGlobe() {
  // For now, use local state. Later we'll integrate with Convex
  const [avatarLat, setAvatarLat] = useState(41.7151); // Tbilisi, Georgia
  const [avatarLon, setAvatarLon] = useState(44.8271);
  const [targetLat, setTargetLat] = useState<number | undefined>();
  const [targetLon, setTargetLon] = useState<number | undefined>();
  const [currentLocation, setCurrentLocation] = useState("Tbilisi, Georgia");
  const [isMoving, setIsMoving] = useState(false);
  const [hasArrived, setHasArrived] = useState(false);
  const [isLotteryActive, setIsLotteryActive] = useState(false);
  const [lotteryDestination, setLotteryDestination] = useState("");
  const lotteryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [avatarActivity, setAvatarActivity] = useState<string | null>(null);
  const activityIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const stopActivityTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const popups = useRef<{ id: number; type: 'image' | 'video'; content: string }[]>([]);
  const popupTimeoutsRef = useRef<NodeJS.Timeout[]>([]);

  const userId = getSessionUserId();
  const preferences = useQuery(api.preferences.getUserPreferences, { userId })

  // Itinerary generation states
  const [showItinerary, setShowItinerary] = useState(false);
  const [skipItinerary, setSkipItinerary] = useState(false);
  const [pendingDestination, setPendingDestination] = useState<{
    lat: number;
    lon: number;
    name: string;
  } | null>(null);
  const [generatedItinerary, setGeneratedItinerary] = useState<string>("");
  const [itineraryFrom, setItineraryFrom] = useState<string>("");
  const [itineraryTo, setItineraryTo] = useState<string>("");

  // Sidebar tab state
  const [activeTab, setActiveTab] = useState<"destinations" | "itinerary">("destinations");

  // Sound effects
  const playArrivedSound = useArrivedSoundEffect(0.4);

  // Travel music - plays when moving, during lottery, or when planning trip
  useTravelMusic({
    isPlaying: isMoving || isLotteryActive || showItinerary || hasArrived,
    volume: 0.3 // Adjust volume (0.0 to 1.0)
  });

  const handleGlobeClick = (lat: number, lon: number) => {
    if (!isMoving && !showItinerary) {
      // Stop activity bubbles when a new destination is clicked
      if (activityIntervalRef.current) {
        clearInterval(activityIntervalRef.current);
        activityIntervalRef.current = null;
      }
      setAvatarActivity(null);
      // Clear any scheduled popup timeouts
      popupTimeoutsRef.current.forEach((t) => clearTimeout(t));
      popupTimeoutsRef.current = [];
      setHasArrived(false);
      popups.current = [];

      // Check if this matches any known destination
      const destination = POPULAR_DESTINATIONS.find(
        dest => Math.abs(dest.lat - lat) < 0.1 && Math.abs(dest.lon - lon) < 0.1
      );

      const destName = destination
        ? destination.name
        : `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;

      const destinationData = { lat, lon, name: destName };

      if (skipItinerary) {
        startActualTravel("Skipped itinerary", destinationData);
      } else {
        // Show itinerary before traveling
        setPendingDestination(destinationData);
        setShowItinerary(true);
      }
    }
  };

  // Helper function to get travel style emoji
  const getTravelStyleEmoji = (style: string) => {
    const emojiMap: Record<string, string> = {
      solo: "🚶",
      couple: "💑",
      family: "👨‍👩‍👧‍👦",
    };
    return emojiMap[style.toLowerCase()] || "✈️";
  };

  const handleAvatarArrived = useCallback((lat: number, lon: number) => {
    setAvatarLat(lat);
    setAvatarLon(lon);
    setTargetLat(undefined);
    setTargetLon(undefined);
    setIsMoving(false);
    setHasArrived(true);

    // Play sound effect
    playArrivedSound();

    // Start showing popups
    popupTimeoutsRef.current.forEach(clearTimeout);
    popupTimeoutsRef.current = [];
    popups.current = [];

    const newPopups: Popup[] = [
      { id: 1, type: 'image', content: '/in_museum.png', position: { x: 0, y: 0 } },
      { id: 2, type: 'video', content: '/Bucharest_Hour_Influencer_Montage.mp4', position: { x: 0, y: 0 } },
      { id: 3, type: 'image', content: '/in_eating.png', position: { x: 0, y: 0 } },
      { id: 4, type: 'video', content: '/in_eating.mp4', position: { x: 0, y: 0 } },
      { id: 5, type: 'image', content: '/in_park.png', position: { x: 0, y: 0 } },
      { id: 6, type: 'video', content: '/in_cafe.mp4', position: { x: 0, y: 0 } },
    ];

    // Calculate even spacing in a circle around the avatar
    const radius = 80; // Distance from avatar in pixels
    const totalPopups = newPopups.length;
    const angleStep = (2 * Math.PI) / totalPopups; // Divide circle evenly
    const startAngle = -Math.PI / 2; // Start at top (12 o'clock position)

    newPopups.forEach((popup, index) => {
      const angle = startAngle + index * angleStep;
      popup.position = {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      };
    });

    const startDelayMs = 0;
    const betweenBubblesMs = 120; // quick staggered reveal

    newPopups.forEach((popup, index) => {
      const timeout = setTimeout(() => {
        popups.current = [...popups.current, popup];
      }, startDelayMs + index * betweenBubblesMs);
      popupTimeoutsRef.current.push(timeout);
    });

    // Start activity bubbles
    let activityIndex = 0;
    setAvatarActivity(ACTIVITY_MESSAGES[activityIndex]);

    if (activityIntervalRef.current) {
      clearInterval(activityIntervalRef.current);
    }
    if (stopActivityTimeoutRef.current) {
      clearTimeout(stopActivityTimeoutRef.current);
    }

    activityIntervalRef.current = setInterval(() => {
      activityIndex = (activityIndex + 1) % ACTIVITY_MESSAGES.length;
      setAvatarActivity(ACTIVITY_MESSAGES[activityIndex]);
    }, 2500); // Change activity every 2.5 seconds

    // Stop activities after a short period
    stopActivityTimeoutRef.current = setTimeout(() => {
      if (activityIntervalRef.current) {
        clearInterval(activityIntervalRef.current);
        activityIntervalRef.current = null;
      }
      setAvatarActivity(null);
    }, 20000); // Stop after 10 seconds for demo

    // Check if this matches any known destination
    const destination = POPULAR_DESTINATIONS.find(
      (dest: { lat: number; lon: number; }) => Math.abs(dest.lat - lat) < 0.1 && Math.abs(dest.lon - lon) < 0.1
    );

    // Set location name if found, otherwise show coordinates
    if (destination) {
      setCurrentLocation((destination as { name: string }).name);
    } else {
      setCurrentLocation(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
    }
  }, [playArrivedSound]);

  const travelToDestination = (destination: typeof POPULAR_DESTINATIONS[0]) => {
    if (!isMoving && !showItinerary) {
      setHasArrived(false);
      // Clear any scheduled popup timeouts
      popupTimeoutsRef.current.forEach((t) => clearTimeout(t));
      popupTimeoutsRef.current = [];
      popups.current = [];
      // Stop activity bubbles when a new destination is selected
      if (activityIntervalRef.current) {
        clearInterval(activityIntervalRef.current);
        activityIntervalRef.current = null;
      }
      setAvatarActivity(null);

      const destinationData = {
        lat: destination.lat,
        lon: destination.lon,
        name: destination.name
      };

      if (skipItinerary) {
        startActualTravel("Skipped itinerary", destinationData);
      } else {
        // Show itinerary before traveling
        setPendingDestination(destinationData);
        setShowItinerary(true);
      }
    }
  };

  const startActualTravel = (itinerary: string, destination?: { lat: number; lon: number; name: string; }) => {
    const dest = destination || pendingDestination;
    if (dest && !isMoving) {
      // Save the generated itinerary
      setGeneratedItinerary(itinerary);
      setItineraryFrom(currentLocation);
      setItineraryTo(dest.name);

      // Start the travel
      setTargetLat(dest.lat);
      setTargetLon(dest.lon);
      setIsMoving(true);
      setShowItinerary(false);
      setPendingDestination(null);

      // Switch to itinerary tab
      setActiveTab("itinerary");
    }
  };

  const cancelTravel = () => {
    setShowItinerary(false);
    setPendingDestination(null);
  };

  const randomizeDestination = () => {
    if (isMoving || isLotteryActive) return;

    // Stop activity bubbles when randomizing
    if (activityIntervalRef.current) {
      clearInterval(activityIntervalRef.current);
      activityIntervalRef.current = null;
    }
    setAvatarActivity(null);
    setHasArrived(false);
    // Clear any scheduled popup timeouts
    popupTimeoutsRef.current.forEach((t) => clearTimeout(t));
    popupTimeoutsRef.current = [];
    popups.current = [];

    // Clear any existing lottery timeout
    if (lotteryTimeoutRef.current) {
      clearTimeout(lotteryTimeoutRef.current);
    }

    setIsLotteryActive(true);

    // Set final destination as fixed
    const randomIndex = Math.floor(Math.random() * POPULAR_DESTINATIONS.length);
    const finalDestination = POPULAR_DESTINATIONS[0];

    // Lottery wheel animation - cycle through destinations
    let cycles = 0;
    const maxCycles = 15; // Total number of cycles
    let currentIndex = Math.floor(Math.random() * POPULAR_DESTINATIONS.length); // Start from random position

    const cycleNext = () => {
      // Stop condition check first
      if (cycles >= maxCycles) {
        // Final destination reached - pause briefly then show itinerary
        lotteryTimeoutRef.current = setTimeout(() => {
          setIsLotteryActive(false);
          setLotteryDestination("");
          const destinationData = {
            lat: finalDestination.lat,
            lon: finalDestination.lon,
            name: finalDestination.name
          };
          if (skipItinerary) {
            startActualTravel("Skipped itinerary", destinationData);
          } else {
            // Show itinerary instead of immediately traveling
            setPendingDestination(destinationData);
            setShowItinerary(true);
          }
          lotteryTimeoutRef.current = null;
        }, 500);
        return; // Exit the recursion
      }

      // On the last cycle, ensure we land on the final destination
      if (cycles === maxCycles - 1) {
        setLotteryDestination(finalDestination.name);
      } else {
        setLotteryDestination(POPULAR_DESTINATIONS[currentIndex].name);
      }

      currentIndex = (currentIndex + 1) % POPULAR_DESTINATIONS.length;
      cycles++;

      // Gradually slow down the cycling (lottery wheel effect)
      const currentDelay = 50 + (cycles * cycles); // Exponential slowdown
      lotteryTimeoutRef.current = setTimeout(cycleNext, currentDelay);
    };

    cycleNext();
  };

  // Cleanup lottery timeout on unmount
  useEffect(() => {
    const activityInterval = activityIntervalRef.current;
    const stopActivityTimeout = stopActivityTimeoutRef.current;
    const lotteryTimeout = lotteryTimeoutRef.current;
    return () => {
      if (lotteryTimeout) {
        clearTimeout(lotteryTimeout);
      }
      if (activityInterval) {
        clearInterval(activityInterval);
      }
      if (stopActivityTimeout) {
        clearTimeout(stopActivityTimeout);
      }
      // Clear any scheduled popup timeouts
      popupTimeoutsRef.current.forEach((t) => clearTimeout(t));
      popupTimeoutsRef.current = [];
    };
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-[#d9e7ff] via-[#f0f4ff] to-[#e0d9ff]">
      {/* Header */}
      <div className="relative z-10 py-4 px-6">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-4xl font-bold text-foreground">
            #WhereToNext
          </h1>
          <div className="flex items-center gap-4 flex-wrap">
            <p className="text-sm text-foreground/80">
              LOCATION: <span className="p-2 text-primary font-bold tracking-wider">{currentLocation}</span>
            </p>
            {isMoving && (
              <span className="px-3 py-1 bg-accent/20 border border-accent rounded-full text-accent text-xs sm:text-sm font-bold">
                ✈️ TRAVELING...
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-hidden">
        {/* Itinerary overlay - hide sidebar on mobile when itinerary is shown */}
        {showItinerary && (
          <div className="absolute inset-0 bg-black/30 lg:hidden z-30" onClick={cancelTravel} />
        )}
        {/* Globe Container */}
        <div className="flex-1 min-h-[400px] lg:min-h-0 relative">
          <Globe
            avatarLat={avatarLat}
            avatarLon={avatarLon}
            targetLat={targetLat}
            targetLon={targetLon}
            avatarColor="#3f3d56" // Dark slate blue avatar
            onAvatarArrived={handleAvatarArrived}
            onGlobeClick={handleGlobeClick}
            avatarActivity={avatarActivity}
            popups={popups}
          />

          {/* Randomize Button - Bottom Right */}
          <Button
            onClick={randomizeDestination}
            disabled={isMoving || isLotteryActive}
            variant="default"
            size="icon"
            className="absolute bottom-6 right-6 z-20 group h-16 w-16 rounded-full text-3xl"
            title="Randomize Destination"
          >
            <span className="group-hover:rotate-180 transition-transform duration-500">
              🎲
            </span>
          </Button>

          {/* Lottery Wheel Overlay */}
          {isLotteryActive && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-border shadow-2xl">
                <div className="text-center">
                  <div className="text-sm text-foreground/80 font-bold tracking-widest mb-3">
                    RANDOMIZING...
                  </div>
                  <div className="text-3xl font-bold text-foreground tracking-wide min-w-[300px]">
                    {lotteryDestination}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className={`lg:w-96 bg-white/80 backdrop-blur-xl rounded-2xl border border-border shadow-xl overflow-hidden relative flex flex-col ${showItinerary ? 'hidden lg:flex' : ''}`}>

          {/* Circular Video */}
          <div className="mt-4 flex justify-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/animation_travel.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          {/* User Preferences Display */}
          {preferences && (
            <div className="mt-4 p-4 bg-white/50 rounded-lg border border-border/50 space-y-3">
              {/* Travel Style Row */}
              <div className="flex items-center gap-3">
                <h3 className="text-foreground font-bold text-base tracking-wide min-w-fit">
                  ✈️ Travel Style
                </h3>
                <span className="text-foreground/40">•</span>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full">
                  <span className="text-lg">{getTravelStyleEmoji(preferences.travelStyle)}</span>
                  <span className="text-sm font-semibold capitalize">
                    {preferences.travelStyle}
                  </span>
                </div>
              </div>

              {/* Travel Moods Row */}
              {preferences.travelMoods && preferences.travelMoods.length > 0 && (
                <div className="flex items-center gap-3">
                  <h3 className="text-foreground font-bold text-base tracking-wide min-w-fit">
                    🎯 Travel Moods
                  </h3>
                  <span className="text-foreground/40">•</span>
                  <div className="flex flex-wrap gap-2">
                    {preferences.travelMoods.map((mood, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-secondary/50 rounded-full text-sm font-semibold capitalize"
                      >
                        {mood}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex border-b-2 border-border bg-white/30 p-2 gap-2">
            <Button
              onClick={() => setActiveTab("destinations")}
              variant={activeTab === "destinations" ? "secondary" : "ghost"}
              className="flex-1 h-auto py-3 rounded-lg transition-all"
            >
              <span className="text-sm font-bold tracking-wider">
                DESTINATIONS
              </span>
            </Button>
            <Button
              onClick={() => setActiveTab("itinerary")}
              variant={activeTab === "itinerary" ? "secondary" : "ghost"}
              disabled={!generatedItinerary}
              className="flex-1 h-auto py-3 rounded-lg transition-all"
            >
              <span className="text-sm font-bold tracking-wider">
                ITINERARY
              </span>
            </Button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {activeTab === "destinations" ? (
              <>
                <div className="space-y-3">
                  {POPULAR_DESTINATIONS.map((dest) => (
                    <button
                      key={dest.name}
                      onClick={() => travelToDestination(dest)}
                      disabled={isMoving}
                      className="w-full text-left p-4 rounded-lg bg-background hover:bg-secondary border border-border hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between relative z-10 w-full">
                        <div className="flex-1">
                          <div className="text-foreground font-bold text-lg group-hover:text-primary transition-colors duration-300 tracking-wide">
                            {dest.name}
                          </div>
                          <div className="text-xs text-foreground/60 mt-1">
                            {dest.lat.toFixed(2)}° / {dest.lon.toFixed(2)}°
                          </div>
                        </div>
                        <div className="text-2xl group-hover:scale-125 transition-transform duration-300 group-hover:rotate-12">
                          ✈️
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-border">
                  <h3 className="text-sm font-bold text-foreground/80 mb-3 tracking-widest flex items-center gap-2">
                    <span className="text-lg">💡</span> HOW TO PLAY
                  </h3>
                  <ul className="text-xs text-foreground/70 space-y-2">
                    <li className="flex items-start gap-2">
                      <span>▸</span>
                      <span>Click anywhere on the globe to travel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>▸</span>
                      <span>Drag to rotate the globe</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>▸</span>
                      <span>Scroll to zoom in/out</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>▸</span>
                      <span>Choose a destination from the list</span>
                    </li>
                  </ul>
                </div>

              </>
            ) : (
              <>
                {generatedItinerary ? (
                  <div>
                    <div className="mb-4 pb-4 border-b-2 border-border">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        Your Trip Plan
                      </h3>
                      <p className="text-sm text-foreground/80">
                        {itineraryFrom} → {itineraryTo}
                      </p>
                    </div>
                    <MarkdownBlock text={generatedItinerary} />
                  </div>
                ) : (
                  <div className="text-center text-foreground/50 py-12">
                    <div className="text-4xl mb-4">🗺️</div>
                    <p className="text-sm">
                      No itinerary generated yet.
                      <br />
                      Select a destination to begin!
                    </p>
                  </div>
                )}
              </>
            )}


            <div className="mx-4 mt-8 pt-6 border-t-2 border-border">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="skip-itinerary"
                  checked={skipItinerary}
                  onChange={(e) => setSkipItinerary(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="skip-itinerary" className="text-sm text-foreground/80">
                  Skip itinerary and travel instantly
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trip Itinerary Modal */}
      {showItinerary && pendingDestination && (
        <TripItinerary
          from={currentLocation}
          to={pendingDestination.name}
          fromLat={avatarLat}
          fromLon={avatarLon}
          toLat={pendingDestination.lat}
          toLon={pendingDestination.lon}
          onComplete={startActualTravel}
          onClose={cancelTravel}
        />
      )}
    </div>
  );
}

