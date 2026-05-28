import React from "react";


interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function NavbarLogo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Dynamic Vector Brand Icon closely matching user image upgraded with True Symmetrical Brand Colors */}
      <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
        <img
          src="/assets/logo.jpeg"
          alt="InstantNet Logo"
          className="w-full h-full object-cover rounded-full border-2 border-brand-orange"
        />
        <div className="absolute inset-0 rounded-full border-2 border-brand-white animate-ping" />
      </div>
      {showText && (
        <div className="flex flex-col select-none">
          <span className="text-lg font-black tracking-tight text-brand-white font-sans leading-none uppercase">
            INSTANT<span className="text-brand-orange">NET</span>
          </span>
          <div className="h-0.5 bg-brand-orange w-full mt-1 rounded-full" />
          <span className="text-[8px] tracking-[0.18em] text-brand-white font-mono uppercase font-black leading-tight mt-0.5">
            INSTANTNET LTD
          </span>
        </div>
      )}
    </div>
  );
}
