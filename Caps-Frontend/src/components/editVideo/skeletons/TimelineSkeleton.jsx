"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

const TimelineSkeleton = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full h-full flex flex-col justify-between p-4">
      {/* Timeline track skeleton */}
      <div className="flex-1 flex items-center">
        <div className="w-full space-y-3">
          {/* Main timeline bar */}
          <div
            className="h-16 w-full rounded-lg relative overflow-hidden"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.3) 118.55%)"
                  : "#E5E5E5",
            }}
          >
            {/* Animated shimmer effect */}
            <div
              className="absolute inset-0 -translate-x-full animate-shimmer"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)"
                    : "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                animation: "shimmer 2s infinite",
              }}
            />
            
            {/* Waveform-like segments */}
            <div className="absolute inset-0 flex items-center px-2 space-x-1">
              {[...Array(20)].map((_, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${Math.random() * 60 + 20}%`,
                    background:
                      theme === "dark"
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(0,0,0,0.1)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Time markers skeleton */}
          <div className="flex justify-between px-2">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-3 w-12 rounded"
                style={{
                  background:
                    theme === "dark"
                      ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.5) 118.55%)"
                      : "#D5D5D5",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Controls skeleton */}
      <div className="flex items-center justify-between mt-4">
        {/* Left controls */}
        <div className="flex items-center space-x-3">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.4) 118.55%)"
                    : "#D5D5D5",
              }}
            />
          ))}
        </div>

        {/* Center play button skeleton */}
        <div
          className="w-12 h-12 rounded-full"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(270.3deg, #3C3D41 0.07%, rgba(60, 61, 65, 0.4) 118.55%)"
                : "#C5C5C5",
          }}
        />

        {/* Right controls */}
        <div className="flex items-center space-x-3">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.4) 118.55%)"
                    : "#D5D5D5",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineSkeleton;
