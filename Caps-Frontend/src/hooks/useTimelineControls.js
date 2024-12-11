import { useState, useEffect, useCallback,useRef } from 'react';
import { secondsToPixels } from '../utils/time';

// useTimelineControls.js

const useTimelineControls = (containerRef, {
  currentTime,
  duration,
  pixelsPerSecond,
  onSeek,
  setCurrentTime
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState(0);
  const lastTimeRef = useRef(currentTime);

  useEffect(() => {
    if (!isDragging) {
      setDragPosition(secondsToPixels(currentTime, pixelsPerSecond));
    }
  }, [currentTime, pixelsPerSecond, isDragging]);

  const handleStart = (e) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left + containerRef.current.scrollLeft;
    const time = Math.max(0, Math.min(x / pixelsPerSecond, duration));

    // Only update if change is significant
    if (Math.abs(time - lastTimeRef.current) > 0.05) {
      setDragPosition(x);
      setCurrentTime(time);
      onSeek(time);
      lastTimeRef.current = time;
    }
  }, [isDragging, pixelsPerSecond, duration, onSeek, setCurrentTime]);

  const handleEnd = () => {
    setIsDragging(false);
  };

  // Add event listeners
  useEffect(() => {
    const handleMouseMove = (e) => {
      requestAnimationFrame(() => handleMove(e));
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMouseMove, { passive: false });
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleMove]);

  return {
    dragPosition,
    handleStart,
    isDragging
  };
};

export default useTimelineControls;
