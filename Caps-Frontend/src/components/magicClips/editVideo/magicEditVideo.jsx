"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { ArrowLeft, Download, Play, Pause, MoreVertical } from "lucide-react";
import Image from "next/image";
import Editor from "../../editVideo/editor";
import AppSideBar from "@/components/appsidebar";
import {user} from "@/context/AppContext";
import AppNavBar from "@/components/appnavbar";

const MagicEditVideo = () => {
  const router = useRouter();
  const { videoData } = useAppContext();
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [viewMode, setViewMode] = useState("preview"); // 'preview' or 'edit'
  const [isPlaying, setIsPlaying] = useState(false);

  // --- timeline state's ---
  const [progress, setProgress] = useState(0);
  const [progressTime, setProgressTime] = useState(0); // For timer display
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const videoRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    console.log("MagicEditVideo received videoData:", videoData);
  }, [videoData]);

  const clips = videoData?.clips?.length > 0 ? videoData.clips : [];
  const currentClip = clips[currentClipIndex];

  // Drag logic
  const updateProgress = useCallback(
    (clientX) => {
      if (progressBarRef.current && videoRef.current && duration > 0) {
        const rect = progressBarRef.current.getBoundingClientRect();
        const offsetX = clientX - rect.left;

        // Calculate percentage (0 to 1)
        const newProgressRatio = Math.min(Math.max(offsetX / rect.width, 0), 1);

        // Calculate new time
        const newTime = newProgressRatio * duration;

        // Apply to video immediately
        videoRef.current.currentTime = newTime;

        // Update UI state
        setProgress(newProgressRatio * 100);
        setProgressTime(newTime);
      }
    },
    [duration],
  );

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateProgress(e.clientX);
  };

  const handleTouchStart = (e) => {
    setIsTouching(true);
    updateProgress(e.touches[0].clientX);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (isDragging) {
        e.preventDefault();
        updateProgress(e.clientX);
      }
    },
    [isDragging, updateProgress],
  );

  const handleTouchMove = useCallback(
    (e) => {
      if (isTouching) {
        e.preventDefault();
        updateProgress(e.touches[0].clientX);
      }
    },
    [isTouching, updateProgress],
  );

  const handleMouseUp = () => setIsDragging(false);
  const handleTouchEnd = () => setIsTouching(false);

  // Attach global event listeners when dragging starts
  useEffect(() => {
    if (isDragging || isTouching) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleTouchEnd);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, isTouching, handleMouseMove, handleTouchMove]);

  // Video events
  const handleTimeUpdate = () => {
    // Only update state from video playback if user is NOT dragging
    if (videoRef.current && !isDragging && !isTouching) {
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

  const enterEditMode = () => setViewMode("edit");

  const handleBack = () => {
    if (viewMode === "edit") {
      setViewMode("preview");
    } else {
      router.back();
    }
  };

  const formatTime = (timeInSeconds) => {
    if (!timeInSeconds) return "0.0";
    return timeInSeconds.toFixed(1);
  };

  if (!videoData && !clips.length) {
    return (
      <div className="text-white bg-black h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Edit mode view
  if (viewMode === "edit") {
    const editorData = {
      inputFile: currentClip.url,
      inputFileExport: currentClip.url,
      srt: currentClip.srt,
      textPosition: "Clean layout",
      transcriptions: currentClip.transcription,
      raw: currentClip.raw,
      key: null,
      isOneword: "false",
    };

    return (
      <div className="h-screen w-full bg-black sm:bg-white flex flex-col">
        <div className="flex items-center justify-between p-4 bg-black sm:bg-white z-50  w-full top-0">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-[#FFFFFF1A] sm:bg-gray-200 px-4 py-2 rounded-full"
          >
            <ArrowLeft size={16} /> Back
          </button>
        </div>
        <div className="mt-16 sm:mt-0 sm:-translate-y-0.5 h-full">
          <Editor
            inputVideo={editorData.inputFile}
            videourl={editorData.inputFileExport}
            {...editorData}
          />
        </div>
      </div>
    );
  }

  // Video preview mode
  return (
    <>
      <div className="flex h-screen w-full bg-black sm:bg-gray-200 overflow-hidden">
        <div className="hidden md:block flex-shrink-0 relative z-50">
          <AppSideBar />
        </div>
        <div className="bg-black sm:bg-gray-200 h-screen overflow-hidden w-full flex flex-col relative ">
          {/* Navbar */}
          <div className="hidden sm:block">
          <AppNavBar/>
          </div>
          {/* Top Bar */}
          <div className="flex justify-between items-center p-4 z-50 absolute top-0 w-full sm:hidden">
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
          <div className="flex-1 flex items-center justify-center sm:hidden">
            <div className="fixed h-full w-full max-h-[calc(100vh-90px)] bg-black overflow-hidden">
              <video
                ref={videoRef}
                src={currentClip.url}
                className="absolute inset-0 w-full h-full object-cover p-4"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onClick={togglePlay}
              />

              {/* Timer Overlay */}
              <div className="absolute bottom-5 z-50 w-full px-4 flex items-center justify-center">
                <div className="flex items-center justify-center -translate-y-2 gap-1 text-lg font-mono font-bold drop-shadow-md text-white">
                  {/* Using state 'progressTime' for smooth updates */}
                  {formatTime(progressTime)}{" "}
                  <span
                    onClick={togglePlay}
                    className="mx-1 text-2xl cursor-pointer select-none"
                  >
                    {isPlaying ? <Pause /> : <Play />}
                  </span>{" "}
                  {formatTime(duration)}
                </div>

                <button
                  onClick={enterEditMode}
                  className="absolute bottom-0 right-4 flex items-center gap-2 bg-[#FFFFFF33]/10 backdrop-blur-md border border-white/20 px-[0.6rem] py-2 rounded-lg text-[14px] hover:bg-[#FFFFFF55] transition text-white"
                >
                  Add subtitle
                </button>
              </div>
            </div>
          </div>

          {/* Desktop view */}
          <div className="hidden sm:flex flex-1 flex-col bg-[#F7F7F7] p-8 w-full h-full text-black">
            {/* Back Button */}
            <div className="mb-6 -translate-y-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-lg text-sm font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition text-gray-700"
              >
                <ArrowLeft size={16} /> back
              </button>
            </div>

            {/* Clips Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 -translate-y-4">
              {clips.map((clip, index) => (
                <div
                  key={clip.id || index}
                  className="flex flex-col gap-3 group cursor-pointer"
                >
                  {/* Thumbnail Container */}
                  <div
                    onClick={() => {
                      // Optional: Switch to mobile/player view or handle selection
                      setCurrentClipIndex(index);
                    }}
                    className="relative aspect-[9/16] w-full rounded-xl overflow-hidden bg-gray-200 shadow-sm border border-transparent group-hover:border-gray-300 transition-all"
                  >
                        <p className="absolute text-[11px] text-gray-200 bg-[#ffffff]/20 px-2 rounded-full top-1 right-1 tracking-wider">
                      Clip {index}
                    </p>
                    {clip.thumbnail ? (
                      <Image
                        src={clip.thumbnail}
                        alt="Thumbnail"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <video
                        src={clip.url}
                        className="w-full h-full object-cover"
                        muted
                        playsInline
                        onClick={enterEditMode}
                      />
                    )}
                  </div>

                  {/* Info Row */}
                  <div className="flex justify-between items-start px-1">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-semibold text-[15px] text-[#1A1A1A] line-clamp-1 leading-tight">
                        {clip.reason}
                      </h3>
                      <span className="text-[13px] text-gray-400 font-medium">
                        07.08.2024
                      </span>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="bg-transparent flex flex-col gap-3 w-full max-w-md mx-auto relative sm:hidden">
            {/* Progress bar */}
            <div className="w-[90%] mx-auto relative group translate-y-5">
              <div
                ref={progressBarRef}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                className="relative h-6 cursor-pointer flex items-center group touch-none"
              >
                {/* Track */}
                <div className="absolute w-full h-1 bg-gray-700 rounded-full" />

                {/* Progress Fill */}
                <div
                  className="absolute h-1 bg-white sm:bg-white rounded-full"
                  style={{ width: `${progress}%` }}
                />

                {/* Draggable Thumb */}
                <div
                  className="absolute w-4 h-4 bg-white border-gray-500 border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-all duration-75 ease-out group-hover:scale-110"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>

            <div className="h-px w-full relative translate-y-[1.2rem] bg-gray-800"></div>

            {/* Clips Carousel */}
            <div className="flex gap-3 p-4 translate-y-2 overflow-x-auto scrollbar-hide">
              {clips.map((clip, index) => (
                <div
                  key={clip.id || index}
                  onClick={() => {
                    setCurrentClipIndex(index);
                    setIsPlaying(false);
                    setProgress(0);
                    setProgressTime(0);
                  }}
                  className={`relative min-w-[70px] h-[68px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    index === currentClipIndex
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
                      />
                    )}
                    <p className="absolute text-[10px] bg-black/60 text-white sm:text-gray-600 p-0.5 px-1.5 rounded-full top-0.5 right-0.5 tracking-wider">
                      Clips {index}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MagicEditVideo;
