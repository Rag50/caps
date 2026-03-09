"use client";
import Image from "next/image";

const GeneratePopup = ({ onClose, projectType }) => {
  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      {/* Card Container */}
      <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden flex flex-col">

        {/* Top Section: Image Banner */}
        {/* In a real project, replace the src below with your exported MrBeast/Phone illustration */}
        <div className="relative w-full h-48 sm:h-56 md:h-64 flex items-center justify-center overflow-hidden">
          <Image
            src={projectType === "magiclip" ? "/generatePopup-smart-clip.avif" : "/generatePopup.png"}
            alt="Generating Subtitles Preview"
            fill
            className="object-cover opacity-90"
            sizes="(max-width: 768px) 100vw, 448px"
          />
          {/* Fallback text if no image is present */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <span className="text-white/20 text-4xl font-bold rotate-[-10deg]"></span>
          </div>
        </div>

        {/* Middle Section: Text Content */}
        <div className="px-8 pt-8 pb-4 text-center">
          <h2 className="text-2xl font-bold text-black mb-3 tracking-tight">
            {projectType === "magiclip" ? "We’re creating your Smart Clips" : "Generating your subtitles..."}
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed mx-auto max-w-[90%]">
            {projectType === "magiclip"
              ? "Our AI is analyzing your long video, identifying key moments, and generating ready-to-post short clips."
              : "CapsAI is analyzing speech, timing, and visuals for high-quality captions."}
          </p>
        </div>

        {/* Bottom Section: Info Box & Button */}
        <div className="px-6 pb-8 flex flex-col gap-6">

          {/* Info Alert Box */}
          <div className="bg-[#E6F0FF] rounded-2xl p-4 flex items-center justify-center gap-3 text-center">
            <div className="shrink-0">
              {/* Info Icon SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 text-[#0066FF]"
              >
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.03-4.034a.75.75 0 011.44 0l.004.018a.75.75 0 01-1.44.018l-.004-.018zm.25 2.534a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-[#0066FF] text-sm leading-snug">
              <span className="font-bold">This usually takes a few minutes:</span>
              <br />
              {projectType === "magiclip" ? "📩 We'll email you as soon as your clips are ready." : "We'll email you as soon as your subtitled video is ready to download."}
            </p>
          </div>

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

export default GeneratePopup;