import React from 'react';

interface GoNanoLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const GoNanoLogo: React.FC<GoNanoLogoProps> = ({ className = "h-12 w-auto", iconOnly = false }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Molecular Icon */}
      <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="molecule-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        {/* Simplified 8-node molecular cluster */}
        <circle cx="30" cy="30" r="10" fill="url(#molecule-grad)" />
        <circle cx="50" cy="20" r="10" fill="url(#molecule-grad)" />
        <circle cx="70" cy="30" r="10" fill="url(#molecule-grad)" />
        <circle cx="30" cy="50" r="10" fill="url(#molecule-grad)" />
        <circle cx="50" cy="50" r="12" fill="url(#molecule-grad)" />
        <circle cx="70" cy="50" r="10" fill="url(#molecule-grad)" />
        <circle cx="40" cy="75" r="10" fill="url(#molecule-grad)" />
        <circle cx="60" cy="75" r="10" fill="url(#molecule-grad)" />
        
        {/* Connecting bonds */}
        <path d="M30 30L50 20M50 20L70 30M30 30L30 50M30 50L50 50M50 50L70 50M70 50L70 30M30 50L40 75M50 50L40 75M50 50L60 75M70 50L60 75" stroke="white" strokeWidth="2" strokeOpacity="0.2" />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col justify-center">
          <span className="text-[8px] font-bold tracking-[0.2em] text-gray-400 font-sans leading-none mb-1 uppercase">Powered by</span>
          <span className="text-2xl font-black tracking-tighter text-[#818CF8] font-sans leading-none mb-1">gonano</span>
          <span className="text-[7px] font-medium tracking-[0.3em] text-white font-sans leading-none uppercase">The Future of Protection</span>
        </div>
      )}
    </div>
  );
};
