import React, { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { secondsToPixels } from "../../utils/time";

function FramePreviews({
  videoSrc,
  duration,
  currentTime,
  pixelsPerSecond,
  onSeek,
  captionlength,
}) {
  const containerRef = useRef(null);
  const [frames, setFrames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const frameHeight = 56;

  // Function to extract frames
  const extractFrames = async (videoUrl, frameCount) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.src = videoUrl;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    return new Promise((resolve) => {
      video.onloadedmetadata = async () => {
        const duration = video.duration;
        canvas.width = pixelsPerSecond;
        canvas.height = frameHeight;

        const frameUrls = [];
        for (let i = 0; i < frameCount; i++) {
          const time = (i / frameCount) * duration;
          video.currentTime = time;

          await new Promise((res) =>
            video.addEventListener("seeked", res, { once: true })
          );

          ctx.drawImage(video, 0, 0, pixelsPerSecond, frameHeight);
          frameUrls.push({
            src: canvas.toDataURL("image/jpeg", 0.5),
            timestamp: time,
          });
        }
        resolve(frameUrls);
      };
    });
  };

  useEffect(() => {
    if (videoSrc) {
      setIsLoading(true);
      const frameCount = Math.max(10, captionlength);
      extractFrames(videoSrc, frameCount).then((frameUrls) => {
        setFrames(frameUrls);
        setIsLoading(false);
      });
    }
  }, [videoSrc, duration, pixelsPerSecond, captionlength]);

  const handlePreviewClick = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + containerRef.current.scrollLeft;
    const time = x / pixelsPerSecond;
    if (time >= 0 && time <= duration) {
      onSeek(time);
    }
  };
  const renderLoadingBoxes = () => {
    const boxCount = 15;
    return Array(boxCount)
      .fill()
      .map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-gray-300 rounded m-1"
          style={{
            width: `${pixelsPerSecond - 4}px`,
            height: `${frameHeight - 4}px`,
          }}
        />
      ));
  };
  return (
    <div
      ref={containerRef}
      className="relative overflow-x-auto"
      style={{ height: `${frameHeight}px` }}
      onClick={handlePreviewClick}
    >
      <div
        className="flex"
        style={{
          width: `${Math.max(duration * pixelsPerSecond, 1000)}px`,
          height: `${frameHeight}px`,
          backgroundColor: "#F5F5F5",
        }}
      >
        {isLoading
          ? renderLoadingBoxes()
          : frames.map((frame, index) => (
              <div
                key={index}
                style={{
                  width: `${pixelsPerSecond}px`,
                  height: `${frameHeight}px`,
                  position: "relative",
                  borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <img
                  src={frame.src}
                  alt={`Frame ${index}`}
                  className="w-full h-full object-cover"
                  style={{ imageRendering: "crisp-edges" }}
                />
              </div>
            ))}
      </div>
      <div
        className="absolute top-0 w-0.5 h-full bg-black pointer-events-none"
        style={{ left: `${secondsToPixels(currentTime, pixelsPerSecond)}px` }}
      />
    </div>
  );
}

FramePreviews.propTypes = {
  videoSrc: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  pixelsPerSecond: PropTypes.number.isRequired,
  onSeek: PropTypes.func.isRequired,
  captionlength: PropTypes.number.isRequired,
};

export default FramePreviews;
