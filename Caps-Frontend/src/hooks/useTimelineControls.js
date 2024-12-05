import { useState, useEffect, useCallback } from 'react';
import { secondsToPixels } from '../utils/time';

function useTimelineControls(containerRef, { currentTime, duration, pixelsPerSecond, onSeek, setCurrentTime }) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState(0);
  const [lastTime, setLastTime] = useState(0);

  const handleStart = useCallback((e) => {
    setIsDragging(true);
    e.preventDefault();
  }, []);

  const handleMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left + containerRef.current.scrollLeft;

    const time = Math.max(0, Math.min(x / pixelsPerSecond, duration));

    if (Math.abs(time - lastTime) > 0.05) {
      setDragPosition(x);
      setCurrentTime(time);
      onSeek(time);
      setLastTime(time);
    }
  }, [isDragging, containerRef, pixelsPerSecond, duration, lastTime, setCurrentTime, onSeek]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      requestAnimationFrame(() => handleMove(e));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleMouseMove, { passive: false });
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  useEffect(() => {
    setDragPosition(secondsToPixels(currentTime, pixelsPerSecond));
  }, [currentTime, pixelsPerSecond]);

  return {
    isDragging,
    dragPosition,
    handleStart,
    handleMove,
    handleEnd
  };
}

export default useTimelineControls;
