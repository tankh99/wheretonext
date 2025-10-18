"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import TravelGlobe from "../components/TravelGlobe"; 

export default function Home() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  
  const currentAvatar = useQuery(api.avatars.getCurrentAvatar, {
    userId: "user-1"
  });

  useEffect(() => {
    // Wait for the query to finish loading
    if (currentAvatar === undefined) {
      // Still loading from Convex
      return;
    }
    
    if (currentAvatar === null) {
      // No avatar exists - redirect to onboarding
      router.push('/onboarding/avatar');
    } else {
      // Avatar exists - show the app
      setIsChecking(false);
    }
  }, [currentAvatar, router]);

  // Show loading while checking or query is loading
  if (isChecking || currentAvatar === undefined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0508] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#86c0d5] mx-auto mb-4"></div>
          <p className="text-[#86c0d5] font-mono">Loading...</p>
        </div>
      </div>
    );
  }

  return <TravelGlobe />;
}
