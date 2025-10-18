"use client";

import {useState} from "react";
import Globe from "./Globe";
import {POPULAR_DESTINATIONS} from "@/utils/globeUtils";

export default function TravelGlobe() {
  // For now, use local state. Later we'll integrate with Convex
  const [avatarLat, setAvatarLat] = useState(40.7128); // New York
  const [avatarLon, setAvatarLon] = useState(-74.006);
  const [targetLat, setTargetLat] = useState<number | undefined>();
  const [targetLon, setTargetLon] = useState<number | undefined>();
  const [currentLocation, setCurrentLocation] = useState("New York, USA");
  const [isMoving, setIsMoving] = useState(false);

  const handleGlobeClick = (lat: number, lon: number) => {
    if (!isMoving) {
      setTargetLat(lat);
      setTargetLon(lon);
      setIsMoving(true);
    }
  };

  const handleAvatarArrived = (lat: number, lon: number) => {
    setAvatarLat(lat);
    setAvatarLon(lon);
    setTargetLat(undefined);
    setTargetLon(undefined);
    setIsMoving(false);
    setCurrentLocation(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
  };

  const travelToDestination = (destination: typeof POPULAR_DESTINATIONS[0]) => {
    if (!isMoving) {
      setTargetLat(destination.lat);
      setTargetLon(destination.lon);
      setIsMoving(true);
      setCurrentLocation(destination.name);
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="p-4 sm:p-6 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          🌍 Virtual Travel Experience
        </h1>
        <p className="text-sm text-white/70">
          Current Location: <span className="text-blue-300 font-semibold">{currentLocation}</span>
          {isMoving && <span className="ml-2 text-yellow-300 animate-pulse">✈️ Traveling...</span>}
        </p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-hidden">
        {/* Globe Container */}
        <div className="flex-1 min-h-[400px] lg:min-h-0">
          <Globe
            avatarLat={avatarLat}
            avatarLon={avatarLon}
            targetLat={targetLat}
            targetLon={targetLon}
            avatarColor="#4A90E2"
            onAvatarArrived={handleAvatarArrived}
            onGlobeClick={handleGlobeClick}
          />
        </div>

        {/* Sidebar */}
        <div className="lg:w-80 bg-black/30 backdrop-blur-sm rounded-lg p-4 border border-white/10 overflow-y-auto">
          <h2 className="text-xl font-semibold text-white mb-4">
            Popular Destinations
          </h2>
          <div className="space-y-2">
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                key={dest.name}
                onClick={() => travelToDestination(dest)}
                disabled={isMoving}
                className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 
                         border border-white/10 hover:border-blue-400/50 
                         transition-all duration-200 disabled:opacity-50 
                         disabled:cursor-not-allowed group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium group-hover:text-blue-300 
                                  transition-colors">
                      {dest.name}
                    </div>
                    <div className="text-xs text-white/50 mt-1">
                      {dest.lat.toFixed(2)}°, {dest.lon.toFixed(2)}°
                    </div>
                  </div>
                  <div className="text-lg group-hover:scale-110 transition-transform">
                    ✈️
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <h3 className="text-sm font-semibold text-white/70 mb-2">
              💡 Tips
            </h3>
            <ul className="text-xs text-white/60 space-y-2">
              <li>• Click anywhere on the globe to travel</li>
              <li>• Drag to rotate the globe</li>
              <li>• Scroll to zoom in/out</li>
              <li>• Choose a destination from the list</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

