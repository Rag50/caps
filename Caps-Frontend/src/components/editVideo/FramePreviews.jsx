import React, { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { secondsToPixels } from "../../utils/time";
import useTimelineControls from "../../hooks/useTimelineControls";
function FramePreviews({
  videoSrc,
  duration,
  currentTime,
  pixelsPerSecond,
  onSeek,
  captionlength,
  setCurrentTime,
}) {
  const containerRef = useRef(null);
  const [frames, setFrames] = useState([]);
  const frameHeight = 48;
  const [isLoading, setIsLoading] = useState(true);
  const timelineControls = useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,

    setCurrentTime,
  });

  const { dragPosition, handleStart } = timelineControls;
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
      setIsLoading(true);
      const frameCount = Math.max(15, captionlength);
      extractFrames(videoSrc, frameCount).then((frameUrls) => {
        setIsLoading(false);
        setFrames(
          frameUrls.map((src, index) => ({
            src,
            timestamp: (index / frameCount) * duration,
          }))
        );
      });
    }
  }, [videoSrc, duration, pixelsPerSecond]);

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
  const [videopresent, setvideopresent] = useState(0);
  useEffect(() => {
    setvideopresent((currentTime / duration) * 100);
  }, [currentTime]);
  //console.log(videopresent);

  return (
    <div
      // ref={containerRef}
      className={``}
      style={{ height: `${frameHeight}px`,userSelect: "none"  }}
      // onMouseDown={handleStart}
      //   onTouchStart={handleStart}
    >
      <div
        className="flex"
        style={{
          width: `${Math.max(duration * pixelsPerSecond, 1000)}px`,
          height: `${frameHeight}px`,
          backgroundColor: "#F5F5F5FF",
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
                  className="w-full h-full object-cover rounded"
                  style={{ imageRendering: "crisp-edges" }}
                />
              </div>
            ))}
      </div>
      {/* <div
        className="absolute top-0 w-1 h-full bg-black cursor-pointer"
        style={{ left: `${dragPosition + 5}px` }}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
      /> */}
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
