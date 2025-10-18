"use client";

interface SelectBoxProps {
  label: string;
  emoji: string;
  selected: boolean;
  onClick: () => void;
  multiSelect?: boolean;
  shakeOnHover?: boolean;
}

export default function SelectBox({ 
  label, 
  emoji, 
  selected, 
  onClick, 
  multiSelect = false,
  shakeOnHover = false 
}: SelectBoxProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full p-6 rounded-xl border-2 transition-all duration-300
        ${selected 
          ? 'bg-[#86c0d5]/20 border-[#86c0d5] shadow-[0_0_20px_rgba(134,192,213,0.4)]' 
          : 'bg-white border-gray-200 hover:border-[#86c0d5] hover:shadow-[0_0_15px_rgba(134,192,213,0.3)]'
        }
        hover:scale-105 active:scale-95
        ${shakeOnHover ? 'hover:animate-shake' : ''}
        group
      `}
    >
      <div className="flex flex-col items-center space-y-3">
        <div className={`
          text-4xl transition-transform duration-300
          ${shakeOnHover ? 'group-hover:animate-bounce' : ''}
        `}>
          {emoji}
        </div>
        <span className={`
          text-lg font-semibold transition-colors duration-300
          ${selected ? 'text-[#86c0d5]' : 'text-gray-700 group-hover:text-[#86c0d5]'}
        `}>
          {label}
        </span>
        {multiSelect && selected && (
          <div className="text-[#86c0d5] text-sm font-bold">
            ✓ Selected
          </div>
        )}
      </div>
    </button>
  );
}
