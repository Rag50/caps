"use client";

import React from "react";
import { useTheme } from "../../context/ThemeContext";

const PositionSlider = ({
  position,
  setPosition,
  fontSize,
  setFontSize,
  isMobile = false,
}) => {
  const { theme } = useTheme();

  if (isMobile) {
    // Mobile: Vertical sliders on the right side
    return (
      <div className="flex flex-col gap-3 w-[120px] flex-shrink-0 max-h-[420px] overflow-y-auto">
        {/* Position Slider (Vertical) */}
        <div className="bg-white dark:bg-[#1D1C20] rounded-lg p-3">
          <label className="block text-xs font-medium mb-2 text-gray-700 dark:text-gray-300">
            Position
          </label>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">Bottom</span>
            <input
              type="range"
              min="0"
              max="420"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              className="w-full h-32 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              style={{
                accentColor: theme === "dark" ? "#96FF02" : "#4A90E2",
                writingMode: "bt-lr",
                WebkitAppearance: "slider-vertical",
              }}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400">Top</span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {Math.round((position / 420) * 100)}%
            </span>
          </div>
        </div>

        {/* Font Size Slider (Vertical) */}
        <div className="bg-white dark:bg-[#1D1C20] rounded-lg p-3">
          <label className="block text-xs font-medium mb-2 text-gray-700 dark:text-gray-300">
            Size
          </label>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">250px</span>
            <input
              type="range"
              min="40"
              max="250"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full h-32 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              style={{
                accentColor: theme === "dark" ? "#96FF02" : "#4A90E2",
                writingMode: "bt-lr",
                WebkitAppearance: "slider-vertical",
              }}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400">40px</span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {fontSize}px
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Desktop: Horizontal sliders above timeline
  return (
    <div className="w-full bg-white dark:bg-[#1D1C20] rounded-lg p-4 mb-3 border-2 border-blue-500">
      <div className="grid grid-cols-2 gap-4">
        {/* X Position Slider */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            X Position: {Math.round((position / 420) * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="420"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            style={{
              accentColor: theme === "dark" ? "#96FF02" : "#4A90E2",
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>Top</span>
            <span>Bottom</span>
          </div>
        </div>

        {/* Font Size Slider */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Font Size: {fontSize}px
          </label>
          <input
            type="range"
            min="40"
            max="250"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            style={{
              accentColor: theme === "dark" ? "#96FF02" : "#4A90E2",
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>40px</span>
            <span>250px</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PositionSlider;