"use client";
import Image from "next/image";

const Demopopup = ({ onClose }) => {
  return (
     // Fixed overlay to cover the whole screen, centered but shifted up by 40 units (-mt-40)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 -mt-10">
      
      {/* Card Container (Modal body) */}
      <div className="bg-white dark:bg-[#1a1a1a] w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden flex flex-col">

        {/* Top Section: Image Banner */}
        {/* We use the image as a background for precise sizing and padding control */}
        <div className="relative w-full mt-2  h-48 sm:h-56 md:h-64 bg-white flex items-center justify-center p-2">
          <div 
            className="relative w-full h-full"
            // The image is applied here to respect the inner padding and containment
            style={{ 
              backgroundImage: `url("/demopopup.png")`, 
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          >
            {/* Fallback text if no image is present */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              {/* This span now serves as a dynamic content area placeholder */}
              <span className="text-white/20 text-4xl font-bold rotate-[-10deg]"></span>
            </div>
          </div>
        </div>

        {/* Middle Section: Text Content */}
        <div className="px-8 pt-8 pb-4 text-center">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-3 tracking-tight">
            Subtitle Style Demo Video
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-[15px] leading-relaxed mx-auto max-w-[90%]">
            Compare how your subtitles will look with One Word vs Multiword mode.
          </p>
        </div>

        {/* Bottom Section: Action Button */}
        <div className="px-6 pb-8 flex flex-col gap-6">

          {/* Action Button */}
          <button 
            onClick={onClose}
            className="w-full bg-black hover:bg-gray-900 text-white font-bold text-lg py-4 rounded-full transition-colors duration-200"
          >
            Got it
          </button>
        </div>

      </div>
    </div>
  );
};

export default Demopopup;