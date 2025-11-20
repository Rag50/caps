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

  // console.log("Timeline props:", {
  //   captions,
  //   setCurrentTime,
  //   currentTime,
  //   duration,
  //   pixelsPerSecond,
  //   inputVideo,
  //   isPlaying,
  //   raw,
  //   transcriptions
  // });

  useEffect(() => {
    // console.log("Timeline: captions changed", {
    //   isArray: Array.isArray(captions),
    //   length: Array.isArray(captions) ? captions.length : undefined,
    //   first: Array.isArray(captions) && captions.length > 0 ? captions[0] : undefined,
    // });
  }, [captions]);

  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const isUserScrolling = useRef(false);
  const scrollTimeout = useRef(null);
  const { frames } = useFrames();
  const [containerWidth, setContainerWidth] = useState(0);
  const [centerFrameIndex, setCenterFrameIndex] = useState(null);

  // ... (all the hooks from the previous step remain the same) ...
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const totalFramesWidth = frames?.length
    ? frames.reduce((sum, f) => sum + f.width, 0)
    : duration * pixelsPerSecond;

  useLayoutEffect(() => {
    if (
      !timelineRef.current ||
      !frames?.length ||
      !containerWidth ||
      isUserScrolling.current
    )
      return;

    const activeIndex = frames.findIndex(
      (f) => currentTime >= f.startTime && currentTime < f.endTime
    );
    const index = currentTime >= duration ? frames.length - 1 : activeIndex;
    if (index === -1) return;

    const left = frames.slice(0, index).reduce((sum, f) => sum + f.width, 0);
    const centerOfFrame = left + frames[index].width / 2;
    // With symmetric buffers, the content X under marker equals scrollLeft
    const scrollLeft = centerOfFrame;
    setCenterFrameIndex(index);
    timelineRef.current.scrollTo({ left: scrollLeft, behavior: "auto" });
  }, [currentTime, frames, duration, containerWidth, raw?.length]);

  const handleScroll = () => {
    if (!timelineRef.current || !frames?.length)
      return;

    isUserScrolling.current = true;
    clearTimeout(scrollTimeout.current);

    const scrollLeft = timelineRef.current.scrollLeft;
    // With symmetric left/right buffers of containerWidth/2, the content X under the
    // center marker equals scrollLeft (buffer cancels with marker offset)
    const centerX = scrollLeft;

    let acc = 0;
    for (let i = 0; i < frames.length; i++) {
      const start = acc;
      const end = acc + frames[i].width;
      if (centerX >= start && centerX < end) {
        const frame = frames[i];
        const progress = (centerX - start) / frame.width;
        const time = frame.startTime + progress * (frame.endTime - frame.startTime);
        
        // Only update if the time difference is significant to avoid micro-updates
        if (Math.abs(time - currentTime) > 0.1) {
          setCurrentTime(time);
          setCenterFrameIndex(i);
        }
        break;
      }
      acc += frames[i].width;
    }

    scrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false;
    }, 200); // Reduced timeout for more responsive updates
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden relative w-full h-28 bg-white cursor-grab dark:bg-black"
    >
      <div
        ref={timelineRef}
        // ✨ HIDE SCROLLBAR
        className="flex overflow-x-scroll h-full no-scrollbar"
        onScroll={handleScroll}
      >
        {/* Left buffer */}
        <div style={{ width: `${containerWidth / 2}px`, flexShrink: 0 }} />

        {/* Timeline content */}
        <div style={{ width: `${totalFramesWidth}px`, position: "relative",zIndex:0 }}>
          <CaptionTrack
            captions={captions}
            currentTime={currentTime}
            duration={duration}
            pixelsPerSecond={pixelsPerSecond}
            onCaptionClick={setCurrentTime}
            raw={raw}
            transcriptions={transcriptions}
          />
          <FramePreviews
            videoSrc={inputVideo}
            duration={duration}
            currentTime={currentTime}
            pixelsPerSecond={pixelsPerSecond}
            setCurrentTime={setCurrentTime}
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
    </div>
  );
};

export default Timeline;