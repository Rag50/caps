import { useState, useRef, useCallback } from "react";

export function useVideoState() {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1); // Default volume is 1 (100%)
  const videoRef = useRef < HTMLVideoElement > null;
  const [isSeeking, setIsSeeking] = useState(false);
  const [isInternalUpdate, setIsInternalUpdate] = useState(false);
  const lastUpdateTime = useRef(0);

  const play = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  },[]);

  const pause = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      console.log("Pausing...");
      setIsPlaying(false);
    }
  }, []);

  const seek = useCallback((time) => {
    if (videoRef.current && isFinite(time) && time >= 0) {
      try {
        // Only seek if the time difference is significant to avoid micro-seeks
        if (Math.abs(time - lastUpdateTime.current) > 0.1) {
          setIsInternalUpdate(true);
          videoRef.current.currentTime = time;
          setIsSeeking(true);
          setCurrentTime(time);
          lastUpdateTime.current = time;
          
          // Reset seeking state after a short delay
          setTimeout(() => {
            setIsSeeking(false);
            setIsInternalUpdate(false);
          }, 200);
        }
      } catch (error) {
        console.error("Error seeking video:", error);
        setIsSeeking(false);
        setIsInternalUpdate(false);
      }
    }
  }, []);

  const changeVolume = useCallback((value) => {
    if (videoRef.current) {
      const clampedValue = Math.min(Math.max(value, 0), 1); // Ensure volume is between 0 and 1
      videoRef.current.volume = clampedValue;
      setVolume(clampedValue);
    }
  }, []);

  const updateTime = useCallback((time) => {
    // Only update if not an internal update and time difference is significant
    if (!isInternalUpdate && Math.abs(time - lastUpdateTime.current) > 0.05) {
      setCurrentTime(time);
      lastUpdateTime.current = time;
    }
  }, [isInternalUpdate]);

  return {
    videoRef,
    currentTime,
    setCurrentTime,
    duration,
    setDuration,
    isPlaying,
    setIsPlaying,
    volume,
    setVolume,
    play,
    pause,
    seek,
    changeVolume,
    isSeeking,
    togglePlay,
    updateTime,
    isInternalUpdate,
  };
}
