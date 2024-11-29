import React, { useRef, useEffect } from "react";
import {
  formatTimestamp,
  pixelsToSeconds,
  secondsToPixels,
} from "../../utils/time";

function Timeline({ duration, currentTime, onSeek, pixelsPerSecond = 100 }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const width = Math.max(duration * pixelsPerSecond, 2000);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Debugging
    console.log("Duration:", duration);
    console.log("Pixels per second:", pixelsPerSecond);
    console.log("Canvas width:", width);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw timeline ruler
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

  const handleTimelineClick = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + containerRef.current.scrollLeft;
    const time = pixelsToSeconds(x, pixelsPerSecond);
    if (time >= 0 && time <= duration) {
      onSeek(time);
    }
  };

  return (
    <div
      className="relative w-full overflow-x-hidden bg-gray"
      ref={containerRef}
    >
      <div
        className="relative"
        style={{ width: `${width}px` }}
        ref={containerRef}
      >
        <canvas
          ref={canvasRef}
          width={width}
          height={30}
          className="block w-full"
          onClick={handleTimelineClick}
        />
        <div
          className="absolute top-0 w-0.5 h-full bg-black  pointer-events-none"
          style={{ left: `${secondsToPixels(currentTime, pixelsPerSecond)}px` }}
        />
      </div>
    </div>
  );
}

export default Timeline;
