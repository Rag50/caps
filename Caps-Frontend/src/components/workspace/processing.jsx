import React, { useState, useEffect } from 'react';

const Processing = ({ 
  isLoading = true,
  duration = 80000 // Default: 80 seconds
}) => {
  const [progress, setProgress] = useState(0);

  // Helper function to format seconds into "1m 20s" or "50s"
  const formatTime = (seconds) => {
    if (seconds >= 60) {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      return `${m}m ${s}s`;
    }
    return `${seconds}s`;
  };

  // Initialize ETA based on the passed duration
  const [eta, setEta] = useState(() => formatTime(Math.ceil(duration / 1000)));

  useEffect(() => {
    if (!isLoading) return;

    // Use the 'duration' prop instead of a hardcoded value
    const maxProgress = 99; 
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      
      // Calculate progress based on the dynamic duration
      const calculatedProgress = (elapsed / duration) * 100;
      const newProgress = Math.min(calculatedProgress, maxProgress);
      
      setProgress(Math.floor(newProgress));

      // Calculate remaining time
      const timeToTarget = (duration * maxProgress) / 100;
      const remainingMs = timeToTarget - elapsed;
      const remainingSec = Math.max(Math.ceil(remainingMs / 1000), 0);
      
      if (remainingSec > 0 && newProgress < maxProgress) {
        setEta(formatTime(remainingSec));
      } else {
        setEta(""); 
      }

      if (newProgress >= maxProgress) {
        clearInterval(interval);
      }
    }, 100); 

    return () => clearInterval(interval);
  }, [isLoading, duration]); // Add duration to dependencies

  return (
    <div className="relative w-[140px] h-[44px] bg-white rounded-lg overflow-hidden shadow-sm select-none">
      <div 
        className="absolute top-0 left-0 h-full bg-[#007BFF] opacity-[0.15] transition-all duration-300 ease-out"
        style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
      />

      <div className="relative z-10 flex items-center justify-center h-full w-full px-3 gap-2">
        <svg 
          width="19" 
          height="19" 
          viewBox="15 13 19 19" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0 text-[#007BFF] animate-spin-slow"
        >
          <g clipPath="url(#clip0_icon)">
            <path 
              d="M24.5021 31.0502C26.7697 31.0502 28.9445 30.1494 30.5479 28.546C32.1513 26.9425 33.0521 24.7678 33.0521 22.5002C33.0521 20.2326 32.1513 18.0579 30.5479 16.4544C28.9445 14.851 26.7697 13.9502 24.5021 13.9502C22.2345 13.9502 20.0598 14.851 18.4564 16.4544C16.8529 18.0579 15.9521 20.2326 15.9521 22.5002C15.9521 24.7678 16.8529 26.9425 18.4564 28.546C20.0598 30.1494 22.2345 31.0502 24.5021 31.0502Z" 
              stroke="currentColor" 
              strokeWidth="1.9" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M24.5 17.7861V22.5H28.3" 
              stroke="currentColor" 
              strokeWidth="1.9" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_icon">
              <rect width="19" height="19" fill="white" transform="translate(15 13)"/>
            </clipPath>
          </defs>
        </svg>

        {/* Text */}
        <div className="text-[#007BFF] text-sm leading-none font-medium whitespace-nowrap font-sans">
          <span>{progress}%</span>
          {eta && (
             <span className="opacity-80 font-normal ml-1 text-[11px]">(ETA {eta})</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Processing;