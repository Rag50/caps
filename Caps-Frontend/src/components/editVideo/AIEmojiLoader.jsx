import React, { useState, useEffect } from "react";
import LottieAnimation from "../common/LottieAnimation";

// Three textual states we cycle through during AI emoji processing
const EMOJI_STATES = [
  {
    title: "Getting emojis...",
    subtitle: "Analyzing text for perfect emoji matches...",
  },
  {
    title: "Putting emojis...",
    subtitle: "Placing emojis in your captions...",
  },
  {
    title: "Generating captions...",
    subtitle: "Finalizing your enhanced subtitles...",
  },
];

const AIEmojiLoader = () => {
  const [stateIndex, setStateIndex] = useState(0);

  // Rotate through states every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStateIndex((prev) => (prev + 1) % EMOJI_STATES.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentState = EMOJI_STATES[stateIndex];

  return (
    <div className="w-[340px] h-[340px] rounded-3xl bg-white dark:bg-[#1D1C20] text-center shadow-lg flex items-center justify-center overflow-visible p-8">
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
          <p className="mb-1 text-lg font-semibold text-black dark:text-white mt-1">
            {currentState.title}
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{currentState.subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default AIEmojiLoader;
