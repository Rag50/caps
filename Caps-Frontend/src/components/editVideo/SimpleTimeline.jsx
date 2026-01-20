import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useCurrentPlayerFrame } from "../../hooks/useCurrentPlayerFrame";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import ReactDOM from "react-dom";
import { isMobile } from "react-device-detect";
import useAppStore from "@/store";

const AIeditorPopUp = ({
  position,
  onClose,
  AIEmojiHadler,
  Aiemoji,
  toggleEmojis,
  hasEmojis,
}) => {
  const { theme } = useTheme();

  const popupStyle = {
    position: "fixed",
    bottom: isMobile ? "220px" : "auto",
    top: isMobile ? "auto" : `${position.top}px`,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 9999,
    backgroundColor: theme === "dark" ? "#272629" : "#ffffff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    padding: "12px",
    borderRadius: "10px",
    width: "auto",
    minWidth: "280px",
  };

  const options = [
    {
      key: "emoji",
      title: hasEmojis ? "Remove Auto Emojis" : "Add Auto Emojis",
      description: hasEmojis ? "Remove emojis from text" : "Add playful emojis",
      iconSrc:
        theme === "dark"
          ? "https://cdn.capsai.co/emoji.png"
          : "https://cdn.capsai.co/images/Frame 1707480803.png",
      comingSoon: false,
    },
  ];

  return ReactDOM.createPortal(
    <div style={popupStyle}>
      <div className="flex flex-col gap-3 dark:bg-[#272629]">
        <div className="text-sm font-bold">
          How can AI make your subtitles better?
        </div>

        {options.map((item) => {
          const isEmoji = item.key === "emoji";
          const disabled = item.comingSoon || (isEmoji && Aiemoji);
          const ctaLabel = item.comingSoon
            ? "Coming soon"
            : Aiemoji && isEmoji
              ? "Loading..."
              : hasEmojis
                ? "Remove"
                : "Apply";

          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={item.iconSrc}
                  className="w-[36px] h-[36px]"
                  width={36}
                  height={30}
                  alt="Union Icon"
                />
                <div className="flex flex-col">
                  <div className="font-bold text-[13px] text-[#000000] dark:text-white">
                    {item.title}
                  </div>
                  <div className="font-normal text-[#B0B0B0] text-[12px] overflow-hidden dark:text-[#6C6C6D]">
                    {item.description}
                  </div>
                </div>
              </div>

              <button
                disabled={disabled}
                className={`p-1 text-[13px] border border-black text-blue-500 rounded-md font-semibold text-center items-center justify-center w-[80px] h-[30px]
                  ${item.comingSoon
                    ? "bg-[#F0F0F0] text-[#B0B0B0] border-[#F0F0F0] cursor-not-allowed"
                    : hasEmojis
                      ? "text-red-500 border-[#FF6B6B]  dark:bg-[#FF6B6B] dark:border-none"
                      : "bg-[#ffffff] text-black border-[#F0F0F0] dark:bg-black dark:text-white dark:border-none hover:bg-[#F5F5F5]"
                  }
                  ${Aiemoji && isEmoji ? "opacity-70 cursor-default" : ""}
                `}
                onClick={
                  item.comingSoon
                    ? undefined
                    : () => {
                      if (!Aiemoji) {
                        if (hasEmojis && toggleEmojis) {
                          toggleEmojis();
                        } else if (AIEmojiHadler) {
                          AIEmojiHadler();
                        }
                        onClose && onClose();
                      }
                    }
                }
              >
                {ctaLabel}
              </button>
            </div>
          );
        })}
      </div>
    </div>,
    document.body
  );
};

import Slider from "@mui/material/Slider";

const SimpleTimeline = ({
  playerRef,
  durationInFrames,
  fps,
  isMuted,
  setIsMuted,
  videoResolution,
  setVideoResolution,
  isDropdownOpen,
  setIsDropdownOpen,
  AIEmojiHadler,
  Aiemoji,
  toggleEmojis,
  hasEmojis,
  isStyleMode,
  onCloseStyle,
  onColorChange,
  // New props for color picker
  currentStyleName,
  onToggleColorPicker,
  // Layout props
  isLayoutMode,
  onCloseLayout,
  layoutYPosition,
  setLayoutYPosition,
  layoutFontSize,
  setLayoutFontSize,
  onResetLayout,
}) => {
  const [frame, setFrame] = useState(0);
  const progressBarRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);
  const debounceTimerRef = useRef(null);
  const { theme } = useTheme();
  const [progress, setProgress] = useState(0);

  // Layout internal state
  const [layoutTab, setLayoutTab] = useState("position"); // "position" | "size"

  const resolutions = ["9:16", "1:1", "16:9"];

  // Styles that allow custom color picker
  const allowedPickerStyles = ["glow", "ice", "buzz", "simple", "drag", "beast"];
  const showPicker = allowedPickerStyles.includes((currentStyleName || "").toLowerCase());

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectResolution = (resolution) => {
    setVideoResolution(resolution);
    setIsDropdownOpen(false);
  };

  const togglePlay = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pause();
      } else {
        playerRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const updateProgress = (clientX) => {
    if (progressBarRef.current && playerRef.current) {
      const rect = progressBarRef.current.getBoundingClientRect();
      const offsetX = clientX - rect.left;
      const newProgress = Math.min(Math.max(offsetX / rect.width, 0), 1);
      const newFrame = Math.round(newProgress * durationInFrames);
      playerRef.current.seekTo(newFrame);
      setProgress(newProgress * 100);
      setFrame(newFrame);
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateProgress(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      updateProgress(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsTouching(true);
    updateProgress(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (isTouching) {
      updateProgress(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
  };

  useEffect(() => {
    const player = playerRef.current;
    if (player) {
      const handleTimeUpdate = () => {
        const currentFrame = player.getCurrentFrame();
        setFrame(currentFrame);
        setProgress((currentFrame / durationInFrames) * 100);
      };

      // Poll for frame updates if the player API doesn't support event listeners
      const interval = setInterval(handleTimeUpdate, 1000 / fps);
      return () => clearInterval(interval);
    }
  }, [playerRef, durationInFrames, fps]);

  useEffect(() => {
    if (isDragging || isTouching) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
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
  }, [isDragging, isTouching]);

  const formatTime = (f) => {
    const seconds = f / fps;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleAIeditorClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const isMobile = window.innerWidth <= 768; // Adjust breakpoint as needed

    if (isMobile) {
      setPickerPosition({
        top: "auto",
        left: "50%", // Center horizontally
        // bottom: '80px' // Handled in popup style
      });
    } else {
      setPickerPosition({
        top: rect.top - 10,
        left: rect.left + rect.width / 2,
      });
    }
    setShowAIeditorPicker((prev) => !prev);
  };

  const captionColors = useAppStore((state) => state.captionColors);
  const [selectedColor, setSelectedColor] = useState("");

  return (
    <>
      <div className="items-center gap-4 justify-center py-4 relative flex">
        {/* LEFT SIDE: Colors (Style Mode) OR Resolution (Standard) OR Reset (Layout Mode) */}
        <div className="absolute left-0 flex items-center h-full pl-4">
          {isLayoutMode ? (
            <button
              onClick={onResetLayout}
              className="flex items-center gap-1 px-3 py-2 bg-black border border-[#27272A] rounded-lg text-white text-[15px] mt-4"
            >
              <span>
                <RotateCcw size={13} />
              </span>
              Reset
            </button>
          ) : isStyleMode ? (
            <div className="flex gap-2 items-center mt-4">
              {/* Show first 2 colors from store */}
              {captionColors.slice(0, 2).map(({ color }) => (
                <div
                  key={color}
                  className="w-5 h-5 rounded-full cursor-pointer border border-white/20"
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    onColorChange && onColorChange(color);
                  }}
                />
              ))}

              {/* Third slot: RGB Picker IF allowed, else 3rd color */}
              {showPicker ? (
                <div
                  className="w-[1.29rem] h-[1.29rem] mt-0.5 rounded-full cursor-pointer overflow-hidden border border-white/20"
                  onClick={onToggleColorPicker}
                >
                  <Image
                    src={"https://cdn.capsai.co/images/rgbBG.png"}
                    width={22}
                    height={22}
                    alt="Color Picker"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                captionColors.slice(2, 3).map(({ color }) => (
                  <div
                    key={color}
                    className="w-5 h-5 rounded-full cursor-pointer border border-white/20"
                    style={{ backgroundColor: color }}
                    onClick={() => {
                      onColorChange && onColorChange(color);
                    }}
                  />
                ))
              )}
            </div>
          ) : (
            /* Resolution Dropdown - Hidden on mobile, valid on desktop */
            <div className="relative invisible hidden md:block">
              <button
                className="border rounded-[4px] p-2 flex items-center cursor-pointer bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900"
                onClick={toggleDropdown}
              >
                {/* Resolution content... */}
                <div
                  className={`rounded border-2 ${videoResolution === "1:1" || videoResolution === "9:16"
                      ? "border-blue-500"
                      : "border-[#B0B0B0]"
                    }`}
                  style={{
                    width:
                      videoResolution === "1:1" || videoResolution === "9:16"
                        ? "14px"
                        : "20px",
                    height:
                      videoResolution === "1:1"
                        ? "14px"
                        : videoResolution === "9:16"
                          ? "20px"
                          : "14px",
                    marginRight: "8px",
                  }}
                />
                <svg
                  className={`w-4 h-4 transform transition-transform ${isDropdownOpen ? "rotate-180" : "rotate-0"
                    }`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isDropdownOpen && (
                <div className="absolute left-0 z-10 items-center w-full mb-2 bg-white border rounded-lg shadow-lg bottom-full dark:bg-black">
                  {resolutions.map((resolution) => (
                    <div
                      key={resolution}
                      className={`p-2 ${videoResolution === resolution
                          ? "bg-[#F0F0F0] dark:bg-[#272629]"
                          : "bg-white dark:bg-black"
                        } cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800`}
                      onClick={() => selectResolution(resolution)}
                    >
                      <div
                        className={`rounded border-2 ${videoResolution === resolution
                            ? "border-blue-500"
                            : "border-[#B0B0B0] hover:border-gray-300"
                          }`}
                        style={{
                          width:
                            resolution === "1:1" || resolution === "9:16"
                              ? "14px"
                              : "20px",
                          height:
                            resolution === "1:1"
                              ? "14px"
                              : resolution === "9:16"
                                ? "20px"
                                : "14px",
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Time Display with Play/Pause visible on mobile hidden on desktop */}
        <div className="items-center gap-4 md:hidden">
          <span className="text-[16px] font-bold text-white">
            {formatTime(frame)}
          </span>
          <button
            onClick={togglePlay}
            className="p-2 rounded-full transition-colors translate-y-1.5"
          >
            {isPlaying ? <Pause size={26} /> : <Play size={26} />}
          </button>
          <span className="text-[16px] font-bold text-gray-400">
            {formatTime(durationInFrames)}
          </span>
        </div>

        {/* Volume icon on right end for desktop, AI Editor for mobile */}
        <div className="absolute right-0 flex items-center h-full pr-4">
          {isStyleMode || isLayoutMode ? (
            <button
              onClick={isStyleMode ? onCloseStyle : onCloseLayout}
              className="flex items-center gap-1 px-3 py-2 bg-black border border-[#27272A] rounded-lg text-white text-[15px] mt-4"
            >
              <span>
                <ArrowLeft size={14} />
              </span>
              Back
            </button>
          ) : (
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="hidden md:block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          )}
        </div>
      </div>

      <div className="w-full h-auto bg-black sm:bg-white dark:bg-black px-4 py-2">
        {/* Timer visible on desktop hidden on mobile */}
        <div className="items-center gap-4 hidden md:flex w-full">
          {" "}
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-white sm:text-black dark:text-white">
              {formatTime(frame)}
            </span>
            <button
              onClick={togglePlay}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <span className="text-lg font-bold text-gray-600 dark:text-gray-400">
              {formatTime(durationInFrames)}
            </span>
          </div>
          <div className="flex-1 flex justify-end">
            {" "}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
        </div>

        {isLayoutMode ? (
          <div className="flex items-center gap-1 h-[3.5rem]">
            {/* Toggle Switch */}
            <div className="flex bg-[#1D1C20] rounded-xl px-2 py-1.5">
              <button
                className={`px-3 py-1 text-[14px] font-medium rounded-lg transition-colors ${layoutTab === "position"
                    ? "bg-black border border-[#616263] text-white"
                    : "text-[#B0B0B0]"
                  }`}
                onClick={() => setLayoutTab("position")}
              >
                Position
              </button>
              <button
                className={`px-5 py-1 text-[14px] font-medium rounded-lg transition-colors ${layoutTab === "size"
                    ? "bg-black border border-[#616263] text-white"
                    : "text-[#B0B0B0]"
                  }`}
                onClick={() => setLayoutTab("size")}
              >
                Size
              </button>
            </div>

            {/* Slider */}
            <div className="flex-1 px-2 flex items-center">
              <Slider
                value={
                  layoutTab === "position" ? layoutYPosition : layoutFontSize
                }
                min={layoutTab === "position" ? 0 : 20}
                max={layoutTab === "position" ? 100 : 200}
                onChange={(e, val) => {
                  if (layoutTab === "position") {
                    setLayoutYPosition && setLayoutYPosition(val);
                  } else {
                    setLayoutFontSize && setLayoutFontSize(val);
                  }
                }}
                sx={{
                  color: "white",
                  height: 5,
                  "& .MuiSlider-thumb": {
                    width: 18,
                    height: 18,
                    color: "white",
                    border: "2px solid black",
                  },
                  "& .MuiSlider-rail": {
                    opacity: 0.3,
                    backgroundColor: "grey.500",
                  },
                }}
              />
            </div>
          </div>
        ) : (
          !isStyleMode && (
            <div
              ref={progressBarRef}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className="relative h-6 cursor-pointer flex items-center group touch-none"
            >
              {/* Track */}
              <div className="absolute w-full h-1 bg-gray-700 rounded-full" />

              {/* Progress */}
              <div
                className="absolute h-1 sm:bg-black rounded-full"
                style={{ width: `${progress}%` }}
              />

              {/* Thumb */}
              <div
                className="absolute w-4 h-4 bg-white border-gray-500 border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-all duration-75 ease-out group-hover:scale-110"
                style={{ left: `${progress}%` }}
              />
            </div>
          )
        )}

        {showAIeditorPicker && (
          <AIeditorPopUp
            position={pickerPosition}
            onClose={() => setShowAIeditorPicker(false)}
            AIEmojiHadler={AIEmojiHadler}
            Aiemoji={Aiemoji}
            toggleEmojis={toggleEmojis}
            hasEmojis={hasEmojis}
          />
        )}
      </div>
    </>
  );
};

export default SimpleTimeline;
