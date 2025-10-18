"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import TravelGlobe from "../components/TravelGlobe"; 

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  
  const hasCompletedOnboarding = useQuery(api.preferences.hasCompletedOnboarding, {
    userId: "user-1" // For now, using a static user ID
  });

  useEffect(() => {
    if (!isLoading && hasCompletedOnboarding === false) {
      router.push('/onboarding/avatar');
    } else if (hasCompletedOnboarding === true) {
      setIsLoading(false);
    }
    // console.log(hasCompletedOnboarding)
  }, [hasCompletedOnboarding, router]);

  if (isLoading || hasCompletedOnboarding === undefined) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#86c0d5] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <TravelGlobe />
  );
}
