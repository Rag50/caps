"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

const PreviewSkeleton = () => {
  const { theme } = useTheme();

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Video container skeleton with aspect ratio */}
      <div
        className="relative w-full max-w-[360px] aspect-[9/16] rounded-lg overflow-hidden"
        style={{
          background:
            theme === "dark"
              ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.3) 118.55%)"
              : "#E5E5E5",
        }}
      >
        {/* Play icon skeleton in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #3C3D41 0.07%, rgba(60, 61, 65, 0.5) 118.55%)"
                  : "#D0D0D0",
            }}
          >
            <div
              className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent ml-1"
              style={{
                borderLeft: `12px solid ${theme === "dark" ? "#555" : "#999"}`,
              }}
            />
          </div>
        </div>

        {/* Bottom caption area skeleton */}
        <div className="absolute bottom-8 left-0 right-0 px-8 space-y-2">
          <div
            className="h-8 w-3/4 mx-auto rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #3C3D41 0.07%, rgba(60, 61, 65, 0.6) 118.55%)"
                  : "#D5D5D5",
            }}
          />
          <div
            className="h-8 w-2/3 mx-auto rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #3C3D41 0.07%, rgba(60, 61, 65, 0.6) 118.55%)"
                  : "#D5D5D5",
            }}
          />
        </div>

        {/* Processing indicator */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center space-x-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                background: theme === "dark" ? "#4A9EFF" : "#2563EB",
                animation: "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
              }}
            />
            <div
              className="text-xs font-medium"
              style={{
                color: theme === "dark" ? "#9CA3AF" : "#6B7280",
              }}
            >
              Processing...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewSkeleton;
