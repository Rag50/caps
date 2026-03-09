"use client"

import React from "react";
import LottieAnimation from "../../common/LottieAnimation";
import { createPortal } from 'react-dom';

// Three textual states we cycle through during loading
const STATES = [
  {
    percent: 52,
    title: "Generating subtitles...",
    subtitle: "Detecting emotions: Excited, Motivational...",
  },
  {
    percent: 75,
    title: "Syncing audio...",
    subtitle: "Syncing subtitles perfectly...",
  },
  {
    percent: 100,
    title: "Finalizing video...",
    subtitle: "Applying optimized settings...",
  },
];

const Loader = ({ isCounting, count }) => {
  const numericCount = typeof count === "number" ? count : 0;

  // Pick a single textual state based on progress
  let stateIndex = 0;
  if (!isCounting) {
    stateIndex = 2; // final state once backend work finishes
  } else if (numericCount >= 70) {
    stateIndex = 1;
  } else {
    stateIndex = 0;
  }

  const state = STATES[stateIndex];
  // Never show a full 100% to keep anticipation
  const cappedStatePercent = Math.min(99, state.percent);
  const displayPercent = isCounting
    ? `${Math.min(99, Math.max(1, Math.round(numericCount)))}%`
    : `${cappedStatePercent}%`;

  return createPortal(
      <div className="flex items-center justify-center">
        <div className="fixed inset-0 bg-black/50 z-[999]" />
        {/* Single centered card with Lottie animation and 3 textual states inside the circle */}
        <div className="absolute inset-0 flex items-center justify-center z-[1000] px-4">
          <div className="w-[340px] h-[340px] mx-auto rounded-3xl bg-white text-center shadow-lg flex items-center justify-center overflow-visible p-8">
            <div className="relative flex items-center justify-center w-full h-full overflow-visible">
              {/* Lottie circular loader */}
              <LottieAnimation
                wh={260}
                vb={160}
                cx={80}
                r={72}
                sw={3.5}
                sd={10}
              />

              {/* Text content overlaid inside the circle with padding */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-12 py-8">
                <p className="mb-1 text-4xl font-semibold text-black">
                  {displayPercent}
                </p>
                <p className="mb-1 text-lg font-semibold text-black mt-1">
                  {state.title}
                </p>
                <p className="mt-1 text-sm text-gray-500">{state.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>,
    document.body
  );
};

export default Loader;
