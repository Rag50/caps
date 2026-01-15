import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useCurrentPlayerFrame } from '../../hooks/useCurrentPlayerFrame';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import ReactDOM from 'react-dom';
import { isMobile } from 'react-device-detect';

const AIeditorPopUp = ({ position, onClose, AIEmojiHadler, Aiemoji, toggleEmojis, hasEmojis }) => {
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
                  ${
                    item.comingSoon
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

const SimpleTimeline = ({ playerRef, durationInFrames, fps, isMuted, setIsMuted, videoResolution, setVideoResolution, isDropdownOpen, setIsDropdownOpen, AIEmojiHadler, Aiemoji, toggleEmojis, hasEmojis }) => {
    const frame = useCurrentPlayerFrame(playerRef);
    const progressBarRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isTouching, setIsTouching] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
    const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);
    const debounceTimerRef = useRef(null);
    const { theme } = useTheme();

    const resolutions = ["9:16", "1:1", "16:9"];

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const selectResolution = (resolution) => {
        setVideoResolution(resolution);
        setIsDropdownOpen(false);
    };

    // Sync play state with player
    useEffect(() => {
        const player = playerRef.current;
        if (!player) return;

        const onPlay = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);

        player.addEventListener('play', onPlay);
        player.addEventListener('pause', onPause);

        return () => {
            player.removeEventListener('play', onPlay);
            player.removeEventListener('pause', onPause);
        };
    }, [playerRef]);

    const togglePlay = () => {
        if (!playerRef.current) return;
        if (isPlaying) {
            playerRef.current.pause();
        } else {
            playerRef.current.play();
        }
    };

    const handleSeek = (e) => {
        if (!progressBarRef.current || !playerRef.current) return;
        const rect = progressBarRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = x / rect.width;
        const targetFrame = Math.round(percent * durationInFrames);
        playerRef.current.seekTo(targetFrame);
    };

    const handleSeekTouch = (clientX) => {
        if (!progressBarRef.current || !playerRef.current) return;
        const rect = progressBarRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = x / rect.width;
        const targetFrame = Math.round(percent * durationInFrames);
        playerRef.current.seekTo(targetFrame);
    };

    const debouncedSeek = (clientX) => {
        if (debounceTimerRef.current) {
            cancelAnimationFrame(debounceTimerRef.current);
        }
        debounceTimerRef.current = requestAnimationFrame(() => {
            handleSeekTouch(clientX);
        });
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        handleSeek(e);
    };

    const handleMouseMove = (e) => {
        if (isDragging) {
            handleSeek(e);
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Touch event handlers for mobile
    const handleTouchStart = (e) => {
        setIsTouching(true);
        const touch = e.touches[0];
        handleSeekTouch(touch.clientX);
    };

    const handleTouchMove = (e) => {
        if (isTouching) {
            e.preventDefault(); // Prevent scroll while dragging
            const touch = e.touches[0];
            debouncedSeek(touch.clientX);
        }
    };

    const handleTouchEnd = () => {
        setIsTouching(false);
        if (debounceTimerRef.current) {
            cancelAnimationFrame(debounceTimerRef.current);
        }
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    useEffect(() => {
        if (isTouching) {
            window.addEventListener('touchmove', handleTouchMove, { passive: false });
            window.addEventListener('touchend', handleTouchEnd);
        } else {
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
        }
        return () => {
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
            if (debounceTimerRef.current) {
                cancelAnimationFrame(debounceTimerRef.current);
            }
        };
    }, [isTouching]);

    const progress = durationInFrames > 0 ? (frame / durationInFrames) * 100 : 0;

    const formatTime = (f) => {
        const seconds = f / fps;
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const toggleEmojiPicker = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPickerPosition({
            top: rect.top - 150, // Position above the icon using viewport coordinates
            left: rect.left, // Align with the icon
        });
        setShowAIeditorPicker((prev) => !prev);
    };

    return (
        <div className="w-full h-auto bg-white dark:bg-black px-4 py-2">
             <div className="flex justify-between items-center mb-2">
                {/* Resolution Dropdown on left - Hidden but maintaining layout */}
                <div className="relative invisible">
                    <button
                      className="border rounded-[4px] p-2 flex items-center cursor-pointer bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900"
                      onClick={toggleDropdown}
                    >
                      {/* Selected Resolution Box */}
                      <div
                        className={`rounded border-2 ${videoResolution === "1:1" || videoResolution === "9:16"
                          ? "border-blue-500"
                          : "border-[#B0B0B0]"
                          }`}
                        style={{
                          width:
                            videoResolution === "1:1" ||
                              videoResolution === "9:16"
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
                      {/* Dropdown Arrow */}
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
                              aria-label={`${resolution} aspect ratio`}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                </div>
                
                {/* Time Display with Play/Pause in center */}
                <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{formatTime(frame)}</span>
                    <button 
                        onClick={togglePlay}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                    >
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <span className="text-lg font-bold text-gray-600 dark:text-gray-400">{formatTime(durationInFrames)}</span>
                </div>
                
                {/* Volume icon on right end for desktop, AI Editor for mobile */}
                <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="hidden md:block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                
                {/* AI Editor Icon on right end - mobile only */}
                 <Image
                        src={
                          theme === "dark"
                             ? "https://cdn.capsai.co/emoji.png"
                             : "https://cdn.capsai.co/images/Frame 1707480803.png"
                        }
                        className="w-[28px] h-[28px] md:hidden cursor-pointer"
                        width={28}
                        height={28}
                        alt="ai editor"
                        onClick={toggleEmojiPicker}
                  />
            </div>
            <div
                ref={progressBarRef}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                className="relative h-6 cursor-pointer flex items-center group touch-none"
            >
                {/* Track */}
                <div className="absolute w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full" />
                
                {/* Progress */}
                <div 
                    className="absolute h-1 bg-black dark:bg-white rounded-full" 
                    style={{ width: `${progress}%` }} 
                />
                
                {/* Thumb */}
                <div 
                    className="absolute w-4 h-4 bg-white border-4 border-black dark:border-gray-500 dark:border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-all duration-75 ease-out group-hover:scale-110"
                    style={{ left: `${progress}%` }}
                />
            </div>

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
    );
};

export default SimpleTimeline;
