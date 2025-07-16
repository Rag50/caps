"use client"

import React, { useEffect, useRef, useState } from 'react';

const page = () => {
  const circleRef = useRef(null);
  const [duration, setDuration] = useState(2.5);

  useEffect(() => {
    let current = 2.5;
    const interval = setInterval(() => {
      current -= 0.1;
      if (current <= 0.5) {
        current = 0.5;
        clearInterval(interval);
      }
      setDuration(current.toFixed(2));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-screen">
      <svg width="24" height="24" viewBox="0 0 24 24">
        <defs>
          <linearGradient id="grad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="25%" stopColor="#ffa500" />
            <stop offset="50%" stopColor="#ffff00" />
            <stop offset="75%" stopColor="#ff00ff" />
            <stop offset="100%" stopColor="#8000ff" />
          </linearGradient>
        </defs>
        <circle
          ref={circleRef}
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="url(#grad)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
          style={{
            transformOrigin: 'center',
            animation: `spin ${duration}s linear infinite`,
          }}
        />
      </svg>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default page;
