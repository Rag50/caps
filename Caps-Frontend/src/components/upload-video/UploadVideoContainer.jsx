"use client";
import React, { useState, useEffect } from "react";

import Link from "next/link";
import UploadSimple from "./UploadSimple";

const UploadVideoContainer = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="dark:bg-black">
      <div className="min-h-3 sm:min-h-12 sm:translate-y-2 translate-y-4">
        {showWelcome && (
          <div className="flex items-center justify-center px-3">
            <div className="text-stone-900 dark:bg-[#29292B] dark:text-white font-bold py-3 px-4 rounded-lg shadow-xl">
              🎉 welcome to Caps<span className="text-[#FF371E]">AI</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center w-full">
        <UploadSimple />
      </div>
    </div>
  );
};

export default UploadVideoContainer;
