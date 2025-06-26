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
}) {
  const containerRef = useRef(null);
  const { setFrames } = useFrames();
  const { frames } = useFrames();
  const frameHeight = 60;
  const [isLoading, setIsLoading] = useState(true);

  const timelineControls = useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    setCurrentTime,
  });

  // Measure word pixel width using canvas
  const measureTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "11px Inter";
    return ctx.measureText(text).width;
  };

  // Extract video frames aligned with subtitle durations
  const extractFramesWithSubtitles = async (videoUrl, rawWords) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.src = videoUrl;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    return new Promise((resolve) => {
      video.onloadedmetadata = async () => {
        const frameData = [];

        for (let i = 0; i < rawWords.length; i++) {
          const { start, end, word } = rawWords[i];
          const duration = end - start;

          const videoWidth = duration * pixelsPerSecond;
          const textWidth = measureTextWidth(word) + 16;
          const width = Math.max(videoWidth, textWidth, 40);

          canvas.width = width;
          canvas.height = frameHeight;

          video.currentTime = start;

          await new Promise((res) =>
            video.addEventListener("seeked", res, { once: true })
          );

          ctx.clearRect(0, 0, width, frameHeight);
          ctx.drawImage(video, 0, 0, width, frameHeight);

          frameData.push({
            src: canvas.toDataURL("image/jpeg", 0.6),
            width,
            word,
          });
        }

        resolve(frameData);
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
      style={{
        height: `${frameHeight}px`,
        userSelect: "none",
      }}
    >
      <div
        className="flex"
        style={{
          width: `${totalWidth}px`,
          height: `${frameHeight}px`,
          backgroundColor: "#F5F5F5",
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
          : frames.map((frame, index) => (
              <div
                key={index}
                style={{
                  width: `${frame.width}px`,
                  height: `${frameHeight}px`,
                  position: "relative",
                  borderRight: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <img
                  src={frame.src}
                  alt={`Frame ${index}`}
                  className="object-cover w-full h-full rounded"
                  style={{ imageRendering: "crisp-edges" }}
                />
                {/* <div
                  className="absolute bottom-1 w-full text-[10px] text-center text-black bg-white bg-opacity-60 px-1"
                  style={{
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                >
                  {frame.word}
                </div> */}
              </div>
            ))}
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
};

export default FramePreviews;
