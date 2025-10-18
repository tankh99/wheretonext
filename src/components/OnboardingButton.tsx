"use client";

interface OnboardingButtonProps {
  variant: "next" | "back" | "continue";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export default function OnboardingButton({ 
  variant, 
  onClick, 
  disabled = false,
  className = ""
}: OnboardingButtonProps) {
  const getButtonText = () => {
    switch (variant) {
      case "next":
        return "Next";
      case "back":
        return "Back";
      case "continue":
        return "Continue";
      default:
        return "Continue";
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
    
    if (variant === "back") {
      return `${baseStyles} bg-gray-500 hover:bg-gray-600 active:bg-gray-700`;
    } else {
      return `${baseStyles} bg-[#86c0d5] hover:bg-[#6ba8c4] active:bg-[#5a9bb8] hover:shadow-[0_0_20px_rgba(134,192,213,0.4)]`;
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${getButtonStyles()} ${className}`}
    >
      {getButtonText()}
    </button>
  );
}
