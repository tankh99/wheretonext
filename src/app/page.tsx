"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import TravelGlobe from "../components/TravelGlobe";
import { getSessionUserId } from "../utils/userId"; 

export default function Home() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  
  const currentAvatar = useQuery(api.avatars.getCurrentAvatar, {
    userId: getSessionUserId()
  });

  useEffect(() => {
    if (currentAvatar === null) {
      router.push('/onboarding/avatar');
    } else {
      setIsChecking(false);
    }
  }, [router, currentAvatar]);

  // Show loading while checking or query is loading
  if (isChecking || currentAvatar === undefined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-[#0a0a0a] to-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#86c0d5] mx-auto mb-4"></div>
          <p className="text-[#86c0d5] font-mono">Loading...</p>
        </div>
      </div>
    );
  }

  return <TravelGlobe />;
}
