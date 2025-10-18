"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import SelectBox from "../../../components/SelectBox";
import OnboardingButton from "../../../components/OnboardingButton";
import AvatarSpeech from "@/components/AvatarSpeech";
import { getSessionUserId } from "../../../utils/userId";

const travelMoods = [
  { id: "nightlife", label: "Nightlife", emoji: "🌃" },
  { id: "tourist-spots", label: "Tourist Spots", emoji: "🏛️" },
  { id: "cafes", label: "Cafes", emoji: "☕" },
  { id: "nature", label: "Nature", emoji: "🌲" },
  { id: "adventure", label: "Adventure", emoji: "🏔️" },
  { id: "relaxation", label: "Relaxation", emoji: "🏖️" },
  { id: "culture", label: "Culture", emoji: "🎭" },
  { id: "food", label: "Food", emoji: "🍽️" },
];

export default function MoodPage() {
  const router = useRouter();
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const savePreferences = useMutation(api.preferences.savePreferences);

  const handleMoodToggle = (moodId: string) => {
    setSelectedMoods(prev => 
      prev.includes(moodId) 
        ? prev.filter(id => id !== moodId)
        : [...prev, moodId]
    );
  };

  const handleContinue = async () => {
    setIsSaving(true);
    try {
      // Get travel style from session storage
      const travelStyle = sessionStorage.getItem('travelStyle') || 'solo';
      
      await savePreferences({
        userId: getSessionUserId(),
        travelStyle: travelStyle,
        travelMoods: selectedMoods,
      });

      // Clear session storage
      sessionStorage.removeItem('travelStyle');
      // Navigate to main app
      router.push('/');
    } catch (error) {
      console.error('Failed to save travel moods:', error);
    } finally {
      setIsSaving(false);
      router.push('/');
    }
  };

  const handleBack = () => {
    router.push('/onboarding/travel-style');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-8">
          <AvatarSpeech text="What is your travel style?"/>
          <p className="text-lg text-gray-600">
            Select all that apply (optional)
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {travelMoods.map((mood) => (
            <SelectBox
              key={mood.id}
              label={mood.label}
              emoji={mood.emoji}
              selected={selectedMoods.includes(mood.id)}
              onClick={() => handleMoodToggle(mood.id)}
              multiSelect={true}
              shakeOnHover={true}
            />
          ))}
        </div>

        <div className="flex justify-between">
          <OnboardingButton
            variant="back"
            onClick={handleBack}
          />
          <OnboardingButton
            variant="continue"
            onClick={handleContinue}
            disabled={isSaving}
          />
        </div>

        {isSaving && (
          <div className="text-center mt-4">
            <p className="text-[#86c0d5] font-semibold">Saving preferences...</p>
          </div>
        )}
      </div>
    </div>
  );
}
