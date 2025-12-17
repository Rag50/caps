import React, { useRef, useState, useEffect } from 'react';
import { useCurrentPlayerFrame } from '../../hooks/useCurrentPlayerFrame';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const SimpleTimeline = ({ playerRef, durationInFrames, fps, isMuted, setIsMuted, videoResolution, setVideoResolution, isDropdownOpen, setIsDropdownOpen }) => {
    const frame = useCurrentPlayerFrame(playerRef);
    const progressBarRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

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

    const progress = durationInFrames > 0 ? (frame / durationInFrames) * 100 : 0;

    const formatTime = (f) => {
        const seconds = f / fps;
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="w-full p-4 flex flex-col gap-2 bg-white dark:bg-black rounded-lg shadow-sm border border-gray-100 dark:border-gray-800">
             <div className="flex justify-between items-center">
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
                
                {/* Volume Control on right end */}
                <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
            </div>
            <div
                ref={progressBarRef}
                onMouseDown={handleMouseDown}
                className="relative h-6 cursor-pointer flex items-center group"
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
                    className="absolute w-4 h-4 bg-white border-4 border-black dark:border-gray-500 dark:border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-transform group-hover:scale-110"
                    style={{ left: `${progress}%` }}
                />
            </div>
        </div>
    );
};

export default SimpleTimeline;
