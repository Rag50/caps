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
  const videoRef = useRef(null);
  const [frames, setFrames] = useState([]);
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
          frameUrls.push(canvas.toDataURL("image/jpeg", 0.5));
        }
        resolve(frameUrls);
      };
    });
  };

  useEffect(() => {
    if (videoSrc) {
      const frameCount = Math.max(10, captionlength);
      // const frameCount = Math.floor(duration) ; // Adjust frame count
      extractFrames(videoSrc, frameCount).then((frameUrls) => {
        setFrames(
          frameUrls.map((src, index) => ({
            src,
            timestamp: (index / frameCount) * duration,
          }))
        );
      });
    }
  }, [videoSrc, duration, pixelsPerSecond]);

  const handlePreviewClick = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + containerRef.current.scrollLeft;
    const time = x / pixelsPerSecond;
    if (time >= 0 && time <= duration) {
      onSeek(time);
    }
  };
  //console.log("frames", frames.length);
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
          backgroundColor: "#F5F5F5FF",
        }}
      >
        <>
          {frames ? (
            <>
              {" "}
              {frames.map((frame, index) => (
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
                  {/* <span
              className="absolute bottom-1 left-1 text-xs text-white bg-black bg-opacity-50 px-1 rounded"
              style={{ fontSize: "8px" }}
            >
              {Math.round(frame.timestamp)}s
            </span> */}
                </div>
              ))}
            </>
          ) : (
            <div className="text-black justify-items-start">loading</div>
          )}
        </>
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
};

export default FramePreviews;
