import React, { useRef, useEffect } from "react";
import {
  formatTimestamp,
  pixelsToSeconds,
  secondsToPixels,
} from "../../utils/time";
function CaptionTrack({
  captions,
  currentTime,
  duration,
  pixelsPerSecond = 100,
  onCaptionClick,
}) {
  const width = Math.max(duration * pixelsPerSecond, 1000);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  const frameInterval = 1; // Generate a frame every second
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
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

  //console.log(captions)
  return (
    <div className="relative w-full overflow-x-hidden" ref={containerRef}>
      <div className="relative w-full " style={{ height: "60px" }}>
        {captions.map((caption) => (
          <div
            key={caption.id}
            className="absolute h-12 bg-[#F0F0F0] border rounded cursor-pointer transition-colors justify-center"
            style={{
              left: `${parseTime(caption.timeStart) * pixelsPerSecond}px`,
              width: `${
                (parseTime(caption.timeEnd) - parseTime(caption.timeStart)) *
                pixelsPerSecond
              }px`,
              top: "8px",
            }}
           // onClick={() => onCaptionClick(parseTime(caption.timeStart))}
          >
            <div className="px-2 py-1 text-xs text-black truncate items-center ">
              {caption.value}
            </div>
          </div>
        ))}
      </div>
      <div
        className="absolute top-0 w-0.5 h-full bg-black    pointer-events-none"
        style={{ left: `${secondsToPixels(currentTime, pixelsPerSecond)}px` }}
      />
    </div>
  );
}

function parseTime(timeString) {
  const [hours, minutes, seconds] = timeString.split(":").map(parseFloat);
  return hours * 3600 + minutes * 60 + seconds;
}

export default CaptionTrack;
