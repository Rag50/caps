import React, { useRef, useLayoutEffect, useEffect, useState } from "react";
import CaptionTrack from "./captiontrack";
import FramePreviews from "./FramePreviews";
import { useFrames } from "./FrameContext";

const Timeline = ({
  captions,
  setCurrentTime,
  currentTime,
  duration,
  pixelsPerSecond,
  inputVideo,
  isPlaying,
  raw,
  transcriptions,
  projectId,
}) => {
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const scrollTimeout = useRef(null);
  const { frames } = useFrames();
  const [containerWidth, setContainerWidth] = useState(0);
  const [centerFrameIndex, setCenterFrameIndex] = useState(null);
  
  // Scrubbing state - prevents feedback loop
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [localTime, setLocalTime] = useState(currentTime);

  // Measure container width
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Sync local time with incoming currentTime ONLY when not scrubbing
  useEffect(() => {
    if (!isScrubbing) {
      setLocalTime(currentTime);
    }
  }, [currentTime, isScrubbing]);

  const totalFramesWidth = frames?.length
    ? frames.reduce((sum, f) => sum + f.width, 0)
    : duration * pixelsPerSecond;

  // Auto-scroll timeline to follow playback (only when NOT scrubbing)
  useLayoutEffect(() => {
    if (
      !timelineRef.current ||
      !frames?.length ||
      !containerWidth ||
      isScrubbing
    )
      return;

    const activeIndex = frames.findIndex(
      (f) => localTime >= f.startTime && localTime < f.endTime
    );
    const index = localTime >= duration ? frames.length - 1 : activeIndex;
    if (index === -1) return;

    const left = frames.slice(0, index).reduce((sum, f) => sum + f.width, 0);
    const centerOfFrame = left + frames[index].width / 2;
    const scrollLeft = centerOfFrame;
    setCenterFrameIndex(index);
    timelineRef.current.scrollTo({ left: scrollLeft, behavior: "auto" });
  }, [localTime, frames, duration, containerWidth, isScrubbing, raw?.length]);

  // Handle user scrubbing via scroll
  const handleScroll = () => {
    if (!timelineRef.current || !frames?.length) return;

    // Enter scrubbing mode
    setIsScrubbing(true);
    clearTimeout(scrollTimeout.current);

    const scrollLeft = timelineRef.current.scrollLeft;
    const centerX = scrollLeft;

    let acc = 0;
    for (let i = 0; i < frames.length; i++) {
      const start = acc;
      const end = acc + frames[i].width;
      if (centerX >= start && centerX < end) {
        const frame = frames[i];
        const progress = (centerX - start) / frame.width;
        const time = frame.startTime + progress * (frame.endTime - frame.startTime);

        // Update local time immediately for smooth scrubbing
        setLocalTime(time);
        setCenterFrameIndex(i);
        
        // Notify parent to seek the video
        setCurrentTime(time);
        break;
      }
      acc += frames[i].width;
    }

    // Exit scrubbing mode after user stops scrolling
    scrollTimeout.current = setTimeout(() => {
      setIsScrubbing(false);
    }, 150);
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden relative w-full h-28 bg-white cursor-grab dark:bg-black"
    >
      <div
        ref={timelineRef}
        className="flex overflow-x-scroll h-full no-scrollbar"
        onScroll={handleScroll}
      >
        {/* Left buffer */}
        <div style={{ width: `${containerWidth / 2}px`, flexShrink: 0 }} />

        {/* Timeline content */}
        <div style={{ width: `${totalFramesWidth}px`, position: "relative", zIndex: 0 }}>
          <CaptionTrack
            captions={captions}
            currentTime={localTime}
            duration={duration}
            pixelsPerSecond={pixelsPerSecond}
            onCaptionClick={(time) => {
              setIsScrubbing(true);
              setLocalTime(time);
              setCurrentTime(time);
              setTimeout(() => setIsScrubbing(false), 150);
            }}
            raw={raw}
            transcriptions={transcriptions}
          />
          <FramePreviews
            videoSrc={inputVideo}
            duration={duration}
            currentTime={localTime}
            pixelsPerSecond={pixelsPerSecond}
            setCurrentTime={(time) => {
              setIsScrubbing(true);
              setLocalTime(time);
              setCurrentTime(time);
              setTimeout(() => setIsScrubbing(false), 150);
            }}
            raw={raw}
            centerFrameIndex={centerFrameIndex}
            projectId={projectId}
          />
        </div>

        {/* Right buffer */}
        <div style={{ width: `${containerWidth / 2}px`, flexShrink: 0 }} />
      </div>

      {/* Center Marker */}
      <div className="absolute top-0 flex flex-col items-center h-[80%] -translate-x-1/2 pointer-events-none z-5 left-1/2">
        <div
          className="bg-black dark:bg-white"
          style={{
            width: "10px",
            height: "7px",
            borderRadius: "50% 50% 50% 0",
            transform: "rotate(-45deg)",
            marginBottom: "-2px",
          }}
        />
        <div className="w-[4px] flex-1 bg-black dark:bg-white" />
      </div>
    </div >
  );
};

export default Timeline;