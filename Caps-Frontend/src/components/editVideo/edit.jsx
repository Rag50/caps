"use client";

import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import Editor from "./editor";

export default function Edit() {
  const { videoData } = useAppContext();
  
  // Debug: Log video data to see what we're receiving
  console.log("VideoData in Edit component:", videoData);
  
  // Handle missing video data with a loading skeleton
  if (!videoData) {
    const skeletonStyle = {
      background:
        "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
      animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    };

    const SkeletonBlock = ({ width, height }) => (
      <div
        className="m-1 bg-gray-300 rounded animate-pulse"
        style={{ width, height, ...skeletonStyle }}
      />
    );

    return (
      <div className="bg-[#F7F7F7] flex flex-col max-h-screen">
        <div className="p-3 bg-white border-b"></div>
        <div className="flex justify-between md:pl-8">
          <div className="flex-col w-[600px] max-h-[650px] border-r border-border px-8 pt-8 bg-white mt-2 rounded-xl">
            <div className="flex">
              {[200, 200, 50].map((size, index) => (
                <SkeletonBlock key={index} width={`${size}px`} height="50px" />
              ))}
            </div>
            <div>
              {Array(10)
                .fill()
                .map((_, index) => (
                  <SkeletonBlock key={index} width="500px" height="50px" />
                ))}
            </div>
          </div>
          <div className="md:w-[900px] w-full flex flex-col my-2 gap-8">
            <div className="items-center justify-center hidden md:flex">
              <div className="flex gap-2">
                {Array(3)
                  .fill()
                  .map((_, index) => (
                    <SkeletonBlock key={index} width="20px" height="20px" />
                  ))}
              </div>
            </div>
            <div className="flex min-h-[467px] items-center justify-center">
              <SkeletonBlock width="220px" height="520px" />
            </div>
            <div className="flex min-h-[467px] items-center justify-center">
              <SkeletonBlock width="420px" height="20px" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render the player component when video data is available
  return (
    <div>
      <Editor
        inputVideo={videoData.inputFile}
        videourl={videoData.inputFileExport}
        textPosition={videoData.textPosition}
        transcriptions={videoData.transcription}
        srt={videoData.srt}
        raw={videoData.raw}
        keyS3={videoData.key}
        isOneword={videoData.isOneword}
      />
    </div>
  );
}
