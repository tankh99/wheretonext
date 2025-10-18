"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import SelectBox from "../../../components/SelectBox";
import OnboardingButton from "../../../components/OnboardingButton";
import AvatarSpeech from "../../../components/AvatarSpeech";
import { getSessionUserId } from "../../../utils/userId";

const travelStyles = [
  { id: "solo", label: "Solo", emoji: "🧳" },
  { id: "couple", label: "Couple", emoji: "💑" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧‍👦" },
];

export default function TravelStylePage() {
  const router = useRouter();
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const savePreferences = useMutation(api.preferences.savePreferences);

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyle(styleId);
  };

  const handleNext = async () => {
    if (!selectedStyle) return;

    setIsSaving(true);
    try {
      // Store travel style in session storage for the next step
      sessionStorage.setItem('travelStyle', selectedStyle);
      
      await savePreferences({
        userId: getSessionUserId(),
        travelStyle: selectedStyle,
        travelMoods: [], // Will be filled in the next step
      });

      router.push('/onboarding/mood');
    } catch (error) {
      console.error('Failed to save travel style:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleBack = () => {
    router.push('/onboarding/avatar');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <AvatarSpeech text="How do you travel?" className="mb-6" />
          <p className="text-lg text-gray-600">
            Select your preferred travel style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {travelStyles.map((style) => (
            <SelectBox
              key={style.id}
              label={style.label}
              emoji={style.emoji}
              selected={selectedStyle === style.id}
              onClick={() => handleStyleSelect(style.id)}
            />
          ))}
        </div>

        <div className="flex justify-between">
          <OnboardingButton
            variant="back"
            onClick={handleBack}
          />
          <OnboardingButton
            variant="next"
            onClick={handleNext}
            disabled={!selectedStyle || isSaving}
          />
        </div>

        {isSaving && (
          <div className="text-center mt-4">
            <p className="text-[#86c0d5] font-semibold">Saving...</p>
          </div>
        )}
      </div>
    </div>
  );
}
