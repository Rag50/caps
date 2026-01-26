"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import {
  ArrowLeft,
  Download,
  Play,
  Pause,
  Edit2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import Image from "next/image";
import Editor from "../../editVideo/editor";

const MagicEditVideo = () => {
  const router = useRouter();
  const { videoData } = useAppContext();
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [viewMode, setViewMode] = useState("preview"); // 'preview' or 'edit'
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progressTime, setProgressTime] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    console.log("MagicEditVideo received videoData:", videoData);
  }, [videoData]);

  // Fallback mock clips if no clips in videoData (for testing/dev)
  const clips = videoData?.clips?.length > 0 ? videoData.clips : [];

  const currentClip = clips[currentClipIndex];

  // Handle video progress
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const vidDuration = videoRef.current.duration;

      setProgressTime(current);

      if (!isNaN(vidDuration) && vidDuration !== Infinity) {
        setDuration(vidDuration);
        const progressPercent = (current / vidDuration) * 100;
        setProgress(progressPercent);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const vidDuration = videoRef.current.duration;
      if (!isNaN(vidDuration) && vidDuration !== Infinity) {
        setDuration(vidDuration);
      }
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const seekTime =
      (e.nativeEvent.offsetX / e.target.offsetWidth) *
      videoRef.current.duration;
    videoRef.current.currentTime = seekTime;
  };

  const enterEditMode = () => {
    setViewMode("edit");
  };

  const handleBack = () => {
    if (viewMode === "edit") {
      setViewMode("preview");
    } else {
      router.back();
    }
  };

  if (!videoData && !clips.length) {
    return (
      <div className="text-white bg-black h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Edit Mode - Reuse existing Editor
  if (viewMode === "edit") {
    const editorData = {
      inputFile: currentClip.url,
      inputFileExport: currentClip.url, // Should be gcs url if needed
      srt: currentClip.srt, // Assuming clip object has this
      textPosition: "Clean layout",
      transcriptions: currentClip.transcription,
      raw: currentClip.raw,
      key: null,
      isOneword: "false",
    };

    return (
      <div className="h-screen w-full bg-black flex flex-col">
        <div className="flex items-center justify-between p-4 bg-black text-white z-50 fixed w-full top-0">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-[#FFFFFF1A] px-4 py-2 rounded-full"
          >
            <ArrowLeft size={16} /> Back
          </button>
        </div>
        <div className="mt-16 h-full">
          <Editor
            inputVideo={editorData.inputFile}
            videourl={editorData.inputFileExport}
            // Pass other logic
            {...editorData}
          />
        </div>
      </div>
    );
  }

  // Preview Mode UI
  return (
    <div className="bg-black h-screen w-full flex flex-col relative text-white">
      {/* Top Bar */}
      <div className="flex justify-between items-center p-4 z-10 absolute top-0 w-full">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 bg-[#FFFFFF33]/20 px-4 py-3 rounded-full text-[16px] hover:bg-[#FFFFFF33] transition"
        >
          <ArrowLeft size={18} /> back
        </button>
        <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-[16px] font-bold hover:bg-gray-200 transition">
          <Download size={16} /> Export
        </button>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div className="relative w-full h-full max-w-[400px] max-h-[700px] flex items-center justify-center">
          {/* Using standard video tag for preview mode */}
          <video
            ref={videoRef}
            src={currentClip.url}
            className="w-full h-full object-contain"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onClick={togglePlay}
          />
          {/* Timer's and subtitle button */}
          <div className="absolute -bottom-6 w-full px-4 flex items-center justify-center">
            {/* Play/Pause Overlay */}
            <div className="flex items-center justify-center gap-1 text-lg font-mono font-bold drop-shadow-md text-white">
              {videoRef.current
                ? videoRef.current.currentTime.toFixed(1)
                : "0.0"}{" "}
              <span
                onClick={togglePlay}
                className="mx-1 text-2xl cursor-pointer select-none"
              >
                {isPlaying ? <Pause /> : <Play />}
              </span>{" "}
              {videoRef.current ? videoRef.current.duration.toFixed(1) : "0.0"}
            </div>

            {/* Edit Floating Action Button - Pinned to the right */}
            <button
              onClick={enterEditMode}
              className="absolute right-4 flex items-center gap-2 bg-[#FFFFFF33] backdrop-blur-md border border-white/20 px-[1.2rem] py-2 rounded-full text-[16px] hover:bg-[#FFFFFF55] transition text-white"
            >
              <Edit2 size={15} /> Edit
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-black flex flex-col gap-4 w-full max-w-md mx-auto relative">
        {/* Progress Bar */}
        <div
          className="w-[90%] mx-auto h-[5px] bg-gray-700 rounded-full cursor-pointer relative group translate-y-3"
          onClick={handleSeek}
        >
          <div
            className="h-full bg-white rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform" />
          </div>
        </div>

        <div className="h-px w-full relative translate-y-[1.2rem] bg-gray-800"></div>
        {/* Clips Carousel */}
        <div className="flex gap-3 p-4 translate-y-1 overflow-x-auto scrollbar-hide">
          {clips.map((clip, index) => (
            <div
              key={clip.id}
              onClick={() => {
                setCurrentClipIndex(index);
                setIsPlaying(false);
              }}
              className={`relative min-w-[80px] h-[78px] rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${index === currentClipIndex
                ? "border-white scale-105"
                : "border-transparent opacity-60 hover:opacity-100"
                }`}
            >
              <div className="w-full h-full bg-gray-800 flex items-center justify-center overflow-hidden">
                {clip.thumbnail ? (
                  <Image
                    src={clip.thumbnail}
                    alt="Thumbnail"
                    width={80}
                    height={78}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <video
                    src={clip.url}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    onLoadedMetadata={(e) => {
                      e.target.currentTime = 0;
                    }}
                  />
                )}
                <p className="absolute text-[14px] bg-black p-0.5 px-2 rounded-full top-0 right-0 tracking-wider">
                  Clips {index}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MagicEditVideo;
