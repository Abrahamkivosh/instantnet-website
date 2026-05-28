import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Dynamic Vector Brand Icon closely matching user image upgraded with True Symmetrical Brand Colors */}
      <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Left Parentheses Broadcast Waves (Accent Orange #E3702D) */}
          <path
            d="M 26 24 C 15 36 15 64 26 76"
            stroke="#E3702D"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 37 35 C 30 42 30 58 37 65"
            stroke="#E3702D"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          
          {/* Right Parentheses Broadcast Waves (Accent Orange #E3702D) */}
          <path
            d="M 74 24 C 85 36 85 64 74 76"
            stroke="#E3702D"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 63 35 C 70 42 70 58 63 65"
            stroke="#E3702D"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Top WiFi Signals above center "i" (Primary Blue #174A8B) */}
          <path
            d="M 40 18 C 45 13 55 13 60 18"
            stroke="#174A8B"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 45 24 C 47.5 21 52.5 21 55 24"
            stroke="#174A8B"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Centered dot of lowercase "i" (Primary Blue #174A8B) */}
          <circle cx="50" cy="31.5" r="5.5" fill="#174A8B" />

          {/* Lowercase "i" Body (Primary Blue #174A8B) */}
          <path
            d="M 50 42 L 50 63 C 50 66 48.5 67.5 45.5 67.5 C 47 67.5 53 67.5 55 67.5 C 52 67.5 51 66 51 63 L 51 45 C 51 43.2 49.3 42 45.5 42 Z"
            fill="#174A8B"
          />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col select-none">
          <span className="text-lg font-black tracking-tight text-[#174A8B] font-sans leading-none uppercase">
            INSTANT<span className="text-[#E3702D]">NET</span>
          </span>
          <div className="h-[2px] bg-[#E3702D] w-full mt-1 rounded-full" />
          <span className="text-[8px] tracking-[0.18em] text-[#174A8B] font-mono uppercase font-black leading-tight mt-0.5">
            INSTANTNET LTD
          </span>
        </div>
      )}
    </div>
  );
}
