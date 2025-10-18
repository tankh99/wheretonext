"use client";

import {useState, useRef, useEffect} from "react";
import Globe from "./Globe";
import {POPULAR_DESTINATIONS} from "@/utils/globeUtils";
import {useTravelMusic} from "@/hooks/useTravelMusic";
import TripItinerary from "./TripItinerary";
import { Button } from "./ui/button";
import MarkdownBlock from "./MarkdownBlock";

export default function TravelGlobe() {
  // For now, use local state. Later we'll integrate with Convex
  const [avatarLat, setAvatarLat] = useState(41.7151); // Tbilisi, Georgia
  const [avatarLon, setAvatarLon] = useState(44.8271);
  const [targetLat, setTargetLat] = useState<number | undefined>();
  const [targetLon, setTargetLon] = useState<number | undefined>();
  const [currentLocation, setCurrentLocation] = useState("Tbilisi, Georgia");
  const [isMoving, setIsMoving] = useState(false);
  const [isLotteryActive, setIsLotteryActive] = useState(false);
  const [lotteryDestination, setLotteryDestination] = useState("");
  const lotteryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Itinerary generation states
  const [showItinerary, setShowItinerary] = useState(false);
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

  // Travel music - plays when moving, during lottery, or when planning trip
  useTravelMusic({ 
    isPlaying: isMoving || isLotteryActive || showItinerary,
    volume: 0.3 // Adjust volume (0.0 to 1.0)
  });

  const handleGlobeClick = (lat: number, lon: number) => {
    if (!isMoving && !showItinerary) {
      // Check if this matches any known destination
      const destination = POPULAR_DESTINATIONS.find(
        dest => Math.abs(dest.lat - lat) < 0.1 && Math.abs(dest.lon - lon) < 0.1
      );
      
      const destName = destination 
        ? destination.name 
        : `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
      
      // Show itinerary before traveling
      setPendingDestination({ lat, lon, name: destName });
      setShowItinerary(true);
    }
  };

  const handleAvatarArrived = (lat: number, lon: number) => {
    setAvatarLat(lat);
    setAvatarLon(lon);
    setTargetLat(undefined);
    setTargetLon(undefined);
    setIsMoving(false);
    
    // Check if this matches any known destination
    const destination = POPULAR_DESTINATIONS.find(
      dest => Math.abs(dest.lat - lat) < 0.1 && Math.abs(dest.lon - lon) < 0.1
    );
    
    // Set location name if found, otherwise show coordinates
    if (destination) {
      setCurrentLocation(destination.name);
    } else {
      setCurrentLocation(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
    }
  };

  const travelToDestination = (destination: typeof POPULAR_DESTINATIONS[0]) => {
    if (!isMoving && !showItinerary) {
      // Show itinerary before traveling
      setPendingDestination({ 
        lat: destination.lat, 
        lon: destination.lon, 
        name: destination.name 
      });
      setShowItinerary(true);
    }
  };

  const startActualTravel = (itinerary: string) => {
    if (pendingDestination && !isMoving) {
      // Save the generated itinerary
      setGeneratedItinerary(itinerary);
      setItineraryFrom(currentLocation);
      setItineraryTo(pendingDestination.name);
      
      // Start the travel
      setTargetLat(pendingDestination.lat);
      setTargetLon(pendingDestination.lon);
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
    
    // Clear any existing lottery timeout
    if (lotteryTimeoutRef.current) {
      clearTimeout(lotteryTimeoutRef.current);
    }
    
    setIsLotteryActive(true);
    
    // Pick a random destination
    const randomIndex = Math.floor(Math.random() * POPULAR_DESTINATIONS.length);
    const finalDestination = POPULAR_DESTINATIONS[randomIndex];
    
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
          // Show itinerary instead of immediately traveling
          setPendingDestination({ 
            lat: finalDestination.lat, 
            lon: finalDestination.lon, 
            name: finalDestination.name 
          });
          setShowItinerary(true);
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
    return () => {
      if (lotteryTimeoutRef.current) {
        clearTimeout(lotteryTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col relative overflow-hidden">
      {/* Animated Background with Cinematic Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0508]">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#a2171d]/20 via-transparent to-[#86c0d5]/20 animate-pulse" 
             style={{animationDuration: '4s'}} />
        {/* Futuristic grid overlay */}
        <div className="absolute inset-0 opacity-10" 
             style={{
               backgroundImage: 'linear-gradient(#86c0d5 1px, transparent 1px), linear-gradient(90deg, #86c0d5 1px, transparent 1px)',
               backgroundSize: '50px 50px'
             }} />
      </div>

      {/* Header with Futuristic Design */}
      <div className="relative z-10 py-4 px-6 bg-gradient-to-r from-black/60 via-[#a2171d]/10 to-black/60 
                      backdrop-blur-md border-b-2 border-[#86c0d5]/30 shadow-[0_0_30px_rgba(134,192,213,0.3)]">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-3xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-[#86c0d5] via-white to-[#a2171d] 
                         bg-clip-text text-transparent animate-pulse" style={{animationDuration: '3s'}}>
            🌍 wheretonext?
          </h1>
          <div className="flex items-center gap-4 flex-wrap ">
            <p className="text-sm sm:text-base text-[#86c0d5]/90 font-mono">
              LOCATION: <span className="p-2 text-white font-bold tracking-wider 
                              shadow-[0_0_10px_rgba(134,192,213,0.8)]">{currentLocation}</span>
            </p>
            {isMoving && (
              <span className="px-3 py-1 bg-[#a2171d]/20 border border-[#a2171d] rounded-full 
                             text-[#a2171d] text-xs sm:text-sm font-bold animate-pulse 
                             shadow-[0_0_20px_rgba(162,23,29,0.6)]">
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
          <div className="absolute inset-0 bg-black/50 lg:hidden z-30" onClick={cancelTravel} />
        )}
        {/* Globe Container with Glow Effect */}
        <div className="flex-1 min-h-[400px] lg:min-h-0 relative">
          <div className="absolute inset-0 rounded-2xl shadow-[0_0_60px_rgba(134,192,213,0.3)] 
                         border-2 border-[#86c0d5]/20" />
          <Globe
            avatarLat={avatarLat}
            avatarLon={avatarLon}
            targetLat={targetLat}
            targetLon={targetLon}
            avatarColor="#a2171d"
            onAvatarArrived={handleAvatarArrived}
            onGlobeClick={handleGlobeClick}
          />
          
          {/* Randomize Button - Bottom Right */}
          <Button
            onClick={randomizeDestination}
            disabled={isMoving || isLotteryActive}
            variant="glow"
            size="iconLg"
            className="absolute bottom-6 right-6 z-20 group"
            title="Randomize Destination"
          >
            <span className="text-3xl group-hover:rotate-180 transition-transform duration-500">
              🎲
            </span>
          </Button>

          {/* Lottery Wheel Overlay */}
          {isLotteryActive && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="bg-black/90 backdrop-blur-xl rounded-3xl p-8 
                            border-4 border-[#86c0d5]
                            shadow-[0_0_80px_rgba(134,192,213,0.8),inset_0_0_40px_rgba(162,23,29,0.4)]
                            animate-pulse">
                <div className="text-center">
                  <div className="text-sm text-[#86c0d5] font-bold tracking-widest mb-3">
                    🎰 RANDOMIZING...
                  </div>
                  <div className="text-3xl font-bold text-white tracking-wide
                                bg-gradient-to-r from-[#86c0d5] to-[#a2171d] 
                                bg-clip-text text-transparent
                                min-w-[300px]">
                    {lotteryDestination}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Futuristic Sidebar - hide on mobile when itinerary is shown */}
        <div className={`lg:w-96 bg-gradient-to-b from-black/70 to-[#0a0a0a]/90 backdrop-blur-xl 
                       rounded-2xl border-2 border-[#86c0d5]/30 
                       shadow-[0_0_40px_rgba(134,192,213,0.2),inset_0_0_30px_rgba(162,23,29,0.1)] 
                       overflow-hidden relative flex flex-col
                       ${showItinerary ? 'hidden lg:flex' : ''}`}>
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#a2171d] rounded-tl-2xl z-10" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#86c0d5] rounded-tr-2xl z-10" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#86c0d5] rounded-bl-2xl z-10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#a2171d] rounded-br-2xl z-10" />
          
          {/* Tab Navigation */}
          <div className="flex border-b-2 border-[#86c0d5]/30 bg-black/30 p-2 gap-2">
            <Button
              onClick={() => setActiveTab("destinations")}
              variant="ghost"
              className={`flex-1 h-auto py-3 rounded-lg transition-all ${
                activeTab === "destinations"
                  ? "bg-gradient-to-r from-[#86c0d5]/20 to-[#a2171d]/20 border-2 border-[#86c0d5]/50 shadow-[0_0_20px_rgba(134,192,213,0.4)]"
                  : "border-2 border-transparent hover:border-[#86c0d5]/30"
              }`}
            >
              <span className={`text-sm font-bold tracking-wider ${
                activeTab === "destinations" ? "text-[#86c0d5]" : "text-white/70"
              }`}>
                🗺️ DESTINATIONS
              </span>
            </Button>
            <Button
              onClick={() => setActiveTab("itinerary")}
              variant="ghost"
              disabled={!generatedItinerary}
              className={`flex-1 h-auto py-3 rounded-lg transition-all ${
                activeTab === "itinerary"
                  ? "bg-gradient-to-r from-[#a2171d]/20 to-[#86c0d5]/20 border-2 border-[#a2171d]/50 shadow-[0_0_20px_rgba(162,23,29,0.4)]"
                  : "border-2 border-transparent hover:border-[#86c0d5]/30"
              }`}
            >
              <span className={`text-sm font-bold tracking-wider ${
                activeTab === "itinerary" ? "text-[#a2171d]" : "text-white/70"
              }`}>
                ✈️ ITINERARY
              </span>
            </Button>
          </div>
          
          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            {activeTab === "destinations" ? (
              <>
                <div className="space-y-3">
                  {POPULAR_DESTINATIONS.map((dest, index) => (
                    <Button
                      key={dest.name}
                      onClick={() => travelToDestination(dest)}
                      disabled={isMoving}
                      variant="ghost"
                      className="w-full h-auto text-left p-4 rounded-xl bg-gradient-to-r from-[#86c0d5]/5 to-[#a2171d]/5 
                               hover:from-[#86c0d5]/15 hover:to-[#a2171d]/15 hover:bg-transparent
                               border-2 border-[#86c0d5]/20 hover:border-[#a2171d]/60
                               shadow-[0_0_15px_rgba(134,192,213,0.1)]
                               hover:shadow-[0_0_25px_rgba(162,23,29,0.4)]
                               hover:scale-[1.02] group relative overflow-hidden"
                      style={{
                        animationDelay: `${index * 0.1}s`
                      }}
                    >
                      {/* Animated background on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#a2171d]/0 via-[#a2171d]/10 to-[#a2171d]/0 
                                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                      
                      <div className="flex items-center justify-between relative z-10 w-full">
                        <div className="flex-1">
                          <div className="text-white font-bold text-lg group-hover:text-[#86c0d5] 
                                        transition-colors duration-300 tracking-wide">
                            {dest.name}
                          </div>
                          <div className="text-xs text-[#86c0d5]/70 mt-1 font-mono">
                            {dest.lat.toFixed(2)}° / {dest.lon.toFixed(2)}°
                          </div>
                        </div>
                        <div className="text-2xl group-hover:scale-125 transition-transform duration-300 
                                      group-hover:rotate-12">
                          ✈️
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-[#86c0d5]/20">
                  <h3 className="text-sm font-bold text-[#86c0d5] mb-3 tracking-widest flex items-center gap-2">
                    <span className="text-lg">💡</span> MISSION BRIEFING
                  </h3>
                  <ul className="text-xs text-white/70 space-y-2 font-mono">
                    <li className="flex items-start gap-2">
                      <span className="text-[#a2171d]">▸</span> 
                      <span>Click anywhere on the globe to travel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#86c0d5]">▸</span> 
                      <span>Drag to rotate the globe</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#a2171d]">▸</span> 
                      <span>Scroll to zoom in/out</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#86c0d5]">▸</span> 
                      <span>Choose a destination from the list</span>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                {generatedItinerary ? (
                  <div>
                    <div className="mb-4 pb-4 border-b-2 border-[#86c0d5]/30">
                      <h3 className="text-xl font-bold text-[#86c0d5] mb-2">
                        Your Trip Plan
                      </h3>
                      <p className="text-sm text-white/80 font-mono">
                        {itineraryFrom} → {itineraryTo}
                      </p>
                    </div>
                    <MarkdownBlock text={generatedItinerary} />
                  </div>
                ) : (
                  <div className="text-center text-white/50 py-12">
                    <div className="text-4xl mb-4">🗺️</div>
                    <p className="font-mono text-sm">
                      No itinerary generated yet.
                      <br />
                      Select a destination to begin!
                    </p>
                  </div>
                )}
              </>
            )}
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

