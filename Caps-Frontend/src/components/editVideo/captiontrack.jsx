import React, { useRef, useEffect, useState } from "react";
import {
  formatTimestamp,
  pixelsToSeconds,
  secondsToPixels,
} from "../../utils/time";
import Image from "next/image";
import useTimelineControls from "../../hooks/useTimelineControls";
function CaptionTrack({
  captions,
  currentTime,
  duration,
  pixelsPerSecond = 300,
  onCaptionClick,
  setCurrentTime,
  onSeek,
}) {

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const timelineControls = useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    onSeek,
    setCurrentTime
  });

  const { dragPosition, handleStart } = timelineControls;
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#4B5563";
    ctx.fillStyle = "#9CA3AF";
    ctx.textAlign = "center";
    ctx.font = "10px Inter";

    for (let i = 0; i <= duration; i++) {
      const x = i * pixelsPerSecond;
      const height = i % 5 === 0 ? 15 : 10;

      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();

      if (i % 5 === 0) {
        ctx.fillText(formatTimestamp(i), x, 25);
      }
    }
  }, [duration, pixelsPerSecond]);

  const measureTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "14px Inter";
    return ctx.measureText(text).width;
  };

  // const handleStart = (e) => {
  //   setIsDragging(true);
  //   e.preventDefault();
  // };

  // const handleMove = (e) => {
  //   if (!isDragging || !containerRef.current) return;

  //   const rect = containerRef.current.getBoundingClientRect();
  //   const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  //   const x = clientX - rect.left + containerRef.current.scrollLeft;

  //   const time = Math.max(0, Math.min(x / pixelsPerSecond, duration));

  //   // Throttle the update
  //   if (Math.abs(time - lastTime) > 0.05) { // Only update if the change is significant
  //     setDragPosition(x);
  //     setCurrentTime(time);
  //     onSeek(time);
  //     setLastTime(time);
  //   }
  // };

  // const handleEnd = () => {
  //   setIsDragging(false);
  // };

  // useEffect(() => {
  //   const handleMouseMove = (e) => {
  //     requestAnimationFrame(() => handleMove(e)); // Use requestAnimationFrame for smoother updates
  //   };

  //   if (isDragging) {
  //     window.addEventListener("mousemove", handleMouseMove);
  //     window.addEventListener("mouseup", handleEnd);
  //     window.addEventListener("touchmove", handleMouseMove, { passive: false });
  //     window.addEventListener("touchend", handleEnd);
  //   } else {
  //     window.removeEventListener("mousemove", handleMouseMove);
  //     window.removeEventListener("mouseup", handleEnd);
  //     window.removeEventListener("touchmove", handleMouseMove);
  //     window.removeEventListener("touchend", handleEnd);
  //   }

  //   return () => {
  //     window.removeEventListener("mousemove", handleMouseMove);
  //     window.removeEventListener("mouseup", handleEnd);
  //     window.removeEventListener("touchmove", handleMouseMove);
  //     window.removeEventListener("touchend", handleEnd);
  //   };
  // }, [isDragging]);

  // useEffect(() => {
  //   setDragPosition(secondsToPixels(currentTime, pixelsPerSecond));
  // }, [currentTime, pixelsPerSecond]);

  return (
    <div className="relative w-full overflow-x-hidden p-3" ref={containerRef}>
      <div className="relative w-full" style={{ height: "40px" }}>
        {captions.map((caption) => {
          const textWidth = measureTextWidth(caption.value);
          const captionStart = parseTime(caption.timeStart) * pixelsPerSecond;
          const captionEnd = parseTime(caption.timeEnd) * pixelsPerSecond;

          return (
            <div
              key={caption.id}
              className="absolute bg-[#F0F0F0] border rounded cursor-pointer transition-colors justify-center"
              style={{
                left: `${captionStart}px`,
                width: `${Math.max(
                  captionEnd - captionStart,
                  textWidth + 10
                )}px`,
                top: "8px",
              }}
              onClick={() =>
                onCaptionClick && onCaptionClick(parseTime(caption.timeStart))
              }
            >
              <div className="px-2 py-1 text-[14px] text-black truncate items-center justify-center">
                {caption.value}
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="absolute top-0 w-1 h-full bg-black pointer-events-none"
        style={{ left: `${dragPosition}px` }}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
      />
      <div
        className="absolute top-0 bottom-0 w-4 h-4 left-0 border-t-black"
        style={{ left: `${dragPosition - 6}px` }}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
      >
        <Image
          src="https://capsaistore.blob.core.windows.net/capsaiassets/Polygon 1.svg"
          alt="capsai"
          width={30}
          height={30}
        />
      </div>
    </div>
  );
}

function parseTime(timeString) {
  const [hours, minutes, seconds] = timeString.split(":").map(parseFloat);
  return hours * 3600 + minutes * 60 + seconds;
}

export default CaptionTrack;
