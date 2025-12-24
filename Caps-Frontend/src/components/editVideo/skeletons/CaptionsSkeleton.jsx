"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

const CaptionsSkeleton = () => {
  const { theme } = useTheme();

  return (
    <div className="max-h-full mt-2 overflow-y-auto rounded-t-xl scrollbar-hidden">
      {/* Skeleton for control sliders */}
      <div className="px-4 py-3 space-y-4">
        <div className="flex items-center justify-between">
          <div
            className="h-4 w-24 rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.5) 118.55%)"
                  : "#E5E5E5",
            }}
          />
          <div
            className="h-8 w-32 rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.5) 118.55%)"
                  : "#E5E5E5",
            }}
          />
        </div>
        <div className="flex items-center justify-between">
          <div
            className="h-4 w-24 rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.5) 118.55%)"
                  : "#E5E5E5",
            }}
          />
          <div
            className="h-8 w-32 rounded"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.5) 118.55%)"
                  : "#E5E5E5",
            }}
          />
        </div>
      </div>

      {/* Skeleton for caption items */}
      <div className="px-2 py-2 space-y-3">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="p-3 rounded-lg"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.3) 118.55%)"
                  : "#F5F5F5",
            }}
          >
            <div className="space-y-2">
              {/* Time skeleton */}
              <div
                className="h-3 w-20 rounded"
                style={{
                  background:
                    theme === "dark"
                      ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.6) 118.55%)"
                      : "#E0E0E0",
                }}
              />
              {/* Text skeleton */}
              <div
                className="h-5 w-full rounded"
                style={{
                  background:
                    theme === "dark"
                      ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.6) 118.55%)"
                      : "#E0E0E0",
                }}
              />
              {/* Second line for some items */}
              {index % 2 === 0 && (
                <div
                  className="h-5 w-3/4 rounded"
                  style={{
                    background:
                      theme === "dark"
                        ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.6) 118.55%)"
                        : "#E0E0E0",
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaptionsSkeleton;
