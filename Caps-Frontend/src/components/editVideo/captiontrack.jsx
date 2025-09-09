import React, { useRef, useEffect, useState } from "react";
import {
  formatTimestamp,
  pixelsToSeconds,
  secondsToPixels,
} from "../../utils/time";
import useTimelineControls from "../../hooks/useTimelineControls";
import { useFrames } from "./FrameContext";

function CaptionTrack({
  currentTime,
  duration,
  pixelsPerSecond,
  onCaptionClick,
  setCurrentTime,
  raw,
  transcriptions
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const { frames } = useFrames();
  

  const timelineControls = useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    setCurrentTime,
  });

  const [videopresent, setvideopresent] = useState(0);
  useEffect(() => {
    setvideopresent((currentTime / duration) * 100);
  }, [currentTime]);

  useEffect(() => {
    if (containerRef.current) {
      const scrollPosition =
        (videopresent / 100) *
        (containerRef.current.scrollWidth - containerRef.current.clientWidth);
      containerRef.current.scrollLeft = scrollPosition;
    }
  }, [videopresent]);

  const measureTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "14px Inter";
    return ctx.measureText(text).width;
  };

  const subtitles = Array.isArray(raw) && Array.isArray(frames)
  ? raw.map((item, index) => {
      const frame = frames?.[index];
      const width = frame?.width || pixelsPerSecond;
      const left = frames
        .slice(0, index)
        .reduce((sum, f) => sum + (f?.width || pixelsPerSecond), 0);

      return {
        ...item,
        left,
        width,
      };
    })
  : [];

  const totalWidth = Math.max(
    duration * pixelsPerSecond,
    subtitles[subtitles.length - 1]?.left + subtitles[subtitles.length - 1]?.width || 1000
  );

  return (
    <div className="w-full" ref={containerRef}>
      <div
        className="relative"
        style={{
          height: `32px`,
          width: `${totalWidth}px`,
        }}
      >
        {subtitles.map((item, index) => (
          <div
            key={index}
            className="absolute bg-[#F0F0F0] border rounded transition-colors dark:bg-[#272629]"
            style={{
              left: `${item.left}px`,
              width: `${item.width}px`,
              top: `0px`,
              zIndex: 1,
            }}
            onClick={() => onCaptionClick && onCaptionClick(item.start)}
          >
            <div className="py-[2px] text-[11px] text-black truncate text-center dark:text-[#FFFFFFB2]/70">
              {transcriptions[index].value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaptionTrack;
