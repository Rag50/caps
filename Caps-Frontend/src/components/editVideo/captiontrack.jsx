import React, { useRef, useEffect, useState } from "react";
import {
  formatTimestamp,
  pixelsToSeconds,
  secondsToPixels,
} from "../../utils/time";
import useTimelineControls from "../../hooks/useTimelineControls";
import { useFrames } from "./FrameContext";
import { buildSegments } from "./segmentUtils";

function CaptionTrack({
  currentTime,
  captions,
  duration,
  pixelsPerSecond,
  onCaptionClick,
  setCurrentTime,
  raw,
  transcriptions
}) {

  // console.log("captionTrack props:", {
  //   currentTime,
  //   duration,
  //   captions,
  //   pixelsPerSecond,
  //   onCaptionClick,
  //   setCurrentTime,
  //   raw,
  //   transcriptions
  // });

  useEffect(() => {
    // console.log("CaptionTrack: captions changed", {
    //   isArray: Array.isArray(captions),
    //   length: Array.isArray(captions) ? captions.length : undefined,
    //   first: Array.isArray(captions) && captions.length > 0 ? captions[0] : undefined,
    // });
  }, [captions]);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const { frames } = useFrames();
  

  const timelineControls = useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    setCurrentTime,
  });

  // Let the outer timeline control the centering; avoid internal auto-scroll here

  const measureTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "14px Inter";
    return ctx.measureText(text).width;
  };

  // Build segments consistently using the shared util
  const segments = buildSegments(captions || [], pixelsPerSecond, {
    parseSrtTimeToSeconds: (t) => {
      if (t == null) return 0;
      if (typeof t === "number") return t;
      try {
        const parts = t.split(":");
        if (parts.length !== 3) return Number(t) || 0;
        const [hh, mm, ssMs] = parts;
        const [ss, ms] = (ssMs || "").includes(",") ? ssMs.split(",") : (ssMs || "").split(".");
        const hours = parseInt(hh || 0, 10);
        const minutes = parseInt(mm || 0, 10);
        const seconds = parseInt(ss || 0, 10);
        const millis = parseInt(ms || 0, 10) || 0;
        return hours * 3600 + minutes * 60 + seconds + millis / 1000;
      } catch (e) {
        return Number(t) || 0;
      }
    },
    font: "11px Inter",
    minWidth: 40,
    textPadding: 16,
  });

  // segments now include integer `left` positions and `width` (both px)
  const subtitles = Array.isArray(segments)
    ? segments.map((seg, index) => {
        return {
          ...captions[index],
          left: seg.left,
          width: seg.width,
        };
      })
    : [];



  // console.log("subtitles:", subtitles);

  const totalWidth = Math.max(
    duration * pixelsPerSecond,
    subtitles[subtitles.length - 1]?.left + subtitles[subtitles.length - 1]?.width || 1000
  );
  // console.log("totalWidth:", totalWidth);

  return (
    <div className="w-full " ref={containerRef}>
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
            className="absolute bg-[#F0F0F0] border rounded-md transition-colors dark:bg-[#272629] hover:bg-gray-200 dark:hover:bg-[#323232]"
            style={{
              left: `${item.left}px`,
              width: `${item.width}px`,
              top: `0px`,
              height: '32px',
              zIndex: 1,
              boxSizing: 'border-box',
              margin: 0,
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={() => onCaptionClick && onCaptionClick(
              (Array.isArray(frames) && frames.length > 0
                ? frames?.[index]?.startTime
                : (item.start ?? item.startSeconds)) ?? 0
            )}
          >
            <div className="py-[2px] text-[11px]  text-black truncate text-center dark:text-[#FFFFFFB2]/70">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaptionTrack;
