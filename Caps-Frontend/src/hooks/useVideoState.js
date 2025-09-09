import { useState, useRef, useCallback } from "react";

export function useVideoState() {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1); // Default volume is 1 (100%)
  const videoRef = useRef < HTMLVideoElement > null;
  const [isSeeking, setIsSeeking] = useState(false);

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
        videoRef.current.currentTime = time;
        setIsSeeking(true);
        setCurrentTime(time);
        // Reset seeking state after a small delay
        setTimeout(() => setIsSeeking(false), 100);
      } catch (error) {
        console.error("Error seeking video:", error);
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
  };
}
