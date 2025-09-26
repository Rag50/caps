// Updated FramePreviews.js
import React, { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import useTimelineControls from "../../hooks/useTimelineControls";
import { useFrames } from "./FrameContext";

function FramePreviews({
  videoSrc,
  duration,
  currentTime,
  pixelsPerSecond,
  setCurrentTime,
  raw,
  centerFrameIndex,
}) {
  const containerRef = useRef(null);
  const { setFrames, frames } = useFrames();
  const frameHeight = 40;
  const [isLoading, setIsLoading] = useState(true);

  useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    setCurrentTime,
  });

  const measureTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "11px Inter";
    return ctx.measureText(text).width;
  };

  const extractFramesWithSubtitles = async (videoUrl, rawWords) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.src = videoUrl;
    video.preload = "metadata";

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    return new Promise((resolve, reject) => {
      const handleError = (error) => {
        console.error("Error in extractFramesWithSubtitles:", error);
        reject(error);
      };

      video.onerror = handleError;

      video.onloadedmetadata = async () => {
        try {
          const frameData = [];
          
          for (let i = 0; i < rawWords.length; i++) {
            const { start, end, word } = rawWords[i];
            
            // Skip invalid time ranges
            if (!isFinite(start) || !isFinite(end) || start < 0 || end <= start) {
              console.warn(`Skipping invalid time range: ${start} - ${end}`);
              continue;
            }

            const duration = end - start;
            const videoWidth = Math.max(duration * pixelsPerSecond, 40);
            const textWidth = measureTextWidth(word) + 16;
            const width = Math.max(videoWidth, textWidth, 40);

            canvas.width = width;
            canvas.height = frameHeight;

            try {
              // Ensure the time is within video duration and use a more precise seek
              const safeTime = Math.max(0, Math.min(start, video.duration || 0));
              video.currentTime = safeTime;
              
              await new Promise((res, rej) => {
                const timeout = setTimeout(() => {
                  video.removeEventListener("seeked", res);
                  rej(new Error("Seek timed out"));
                }, 1000); // Reduced timeout for better performance

                const handleSeeked = () => {
                  clearTimeout(timeout);
                  video.removeEventListener("seeked", handleSeeked);
                  res();
                };

                video.addEventListener("seeked", handleSeeked, { once: true });
              });

              ctx.clearRect(0, 0, width, frameHeight);
              ctx.drawImage(video, 0, 0, width, frameHeight);

              frameData.push({
                src: canvas.toDataURL("image/jpeg", 0.6),
                width,
                word,
                startTime: start,
                endTime: end,
              });
            } catch (error) {
              console.error(`Error processing frame ${i}:`, error);
              // Continue with next frame even if one fails
              continue;
            }
          }

          resolve(frameData);
        } catch (error) {
          handleError(error);
        }
      };
    });
  };

  useEffect(() => {
    if (videoSrc && raw?.length) {
      setIsLoading(true);
      extractFramesWithSubtitles(videoSrc, raw).then((data) => {
        setFrames(data);
        setIsLoading(false);
      });
    }
  }, [videoSrc, duration, pixelsPerSecond, raw]);

  const totalWidth =
    raw?.length > 0
      ? Math.max(raw[raw.length - 1].end * pixelsPerSecond, raw.length * 60)
      : 1000;

  return (
    <div
      ref={containerRef}
      style={{ height: `${frameHeight}px`, userSelect: "none" }}
    >
      <div
        className="flex dark:bg-black bg-[#F5F5F5]"
        style={{
          width: `${totalWidth}px`,
          height: `${frameHeight}px`,
        }}
      >
        {isLoading
          ? Array(10)
              .fill()
              .map((_, index) => (
                <div
                  key={index}
                  className="mx-1 bg-gray-300 rounded animate-pulse"
                  style={{
                    width: `${pixelsPerSecond}px`,
                    height: `${frameHeight}px`,
                  }}
                />
              ))
          : frames.map((frame, index) => {
              const isActive = index === centerFrameIndex;
              return (
                <div
                  key={index}
                  style={{
                    width: `${frame.width}px`,
                    height: `${frameHeight}px`,
                    position: "relative",
                    borderRight: "1px solid rgba(255,255,255,0.2)",
                    outline: isActive ? "3px solid black" : "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onClick={() => setCurrentTime(frame.startTime)}
                  title={frame.word}
                >
                  <img
                    src={frame.src}
                    alt={`Frame ${index}`}
                    className="object-cover w-full h-full rounded"
                    style={{ imageRendering: "crisp-edges" }}
                  />
                </div>
              );
            })}
      </div>
    </div>
  );
}

FramePreviews.propTypes = {
  videoSrc: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  pixelsPerSecond: PropTypes.number.isRequired,
  setCurrentTime: PropTypes.func.isRequired,
  raw: PropTypes.array.isRequired,
  centerFrameIndex: PropTypes.number,
};

export default FramePreviews;
