import React, { useState, useEffect, useRef } from "react";
import CaptionTrack from "./captiontrack";
import FramePreviews from "./FramePreviews";
import {FrameProvider} from "./FrameContext"

const Timeline = ({
  captions,
  setCurrentTime,
  currentTime,
  duration,
  pixelsPerSecond,
  inputVideo,
  isPlaying,
  raw
}) => {
  const timelineRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isManualScroll, setIsManualScroll] = useState(false);
  const scrollAnimationFrame = useRef(null);
  const scrollTimeout = useRef(null);

  // Convert time to pixels based on the pixelsPerSecond ratio
  const timeToPixels = (time) => time * pixelsPerSecond;

  // Convert pixels to time based on the pixelsPerSecond ratio
  const pixelsToTime = (pixels) => pixels / pixelsPerSecond;

  // Auto-scroll the timeline based on the percentage of video played
  useEffect(() => {
    if (timelineRef.current && !isDragging && !isManualScroll) {
      const scrollPercentage = currentTime / duration; // Percentage of video played
      const scrollPosition = scrollPercentage * timelineRef.current.scrollWidth; // Scroll position

      // Cancel any previous animation frame to avoid overlapping updates
      if (scrollAnimationFrame.current) {
        cancelAnimationFrame(scrollAnimationFrame.current);
      }

      // Use requestAnimationFrame for smooth scrolling during playback
      scrollAnimationFrame.current = requestAnimationFrame(() => {
        timelineRef.current.scrollTo({
          left: scrollPosition,
          behavior: isPlaying ? "auto" : "smooth", // Use "auto" for instant scrolling during playback
        });
      });
    }
  }, [currentTime, duration, isDragging, isPlaying, isManualScroll]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (scrollAnimationFrame.current) {
        cancelAnimationFrame(scrollAnimationFrame.current);
      }
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  // Debounced handleScroll function
  const handleScroll = () => {
    if (timelineRef.current && !isDragging) {
      // Clear any existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Set a new timeout to update currentTime after scrolling stops
      scrollTimeout.current = setTimeout(() => {
        const scrollLeft = timelineRef.current.scrollLeft;
        const totalScrollWidth = timelineRef.current.scrollWidth;
        const clientWidth = timelineRef.current.clientWidth;

        // Calculate the scrollable width (excluding placeholders)
        const scrollableWidth = totalScrollWidth - clientWidth;

        // Calculate the new time based on the scroll position
        const scrollRatio = scrollLeft / scrollableWidth;
        const newTime = scrollRatio * duration;

        // Update the current time
        //setCurrentTime(Math.max(0, Math.min(newTime, duration)));
      }, 100); // Adjust the delay (in milliseconds) as needed
    }
  };

  // // Handle mouse down event
  // const handleMouseDown = (e) => {
  //   if (e.button !== 0) return; // Only respond to left mouse button
  //   setIsDragging(true);
  //   setIsManualScroll(true); // Disable auto-scroll
  //   setStartX(e.pageX - timelineRef.current.offsetLeft);
  //   setScrollLeft(timelineRef.current.scrollLeft);
  // };

  // // Handle mouse move event
  // const handleMouseMove = (e) => {
  //   if (!isDragging) return;
  //   e.preventDefault();

  //   // Update scroll position
  //   const x = e.pageX - timelineRef.current.offsetLeft;
  //   const walk = (x - startX) * 2; // Adjust scroll speed
  //   timelineRef.current.scrollLeft = scrollLeft - walk;
  // };

  // // Handle mouse up and leave events
  // const handleMouseUp = () => {
  //   if (!isDragging) return;

  //   // Update currentTime based on final scroll position
  //   const scrollPosition = timelineRef.current.scrollLeft;
  //   const newTime = pixelsToTime(scrollPosition);
  //   setCurrentTime(newTime);

  //   // Reset dragging state
  //   setIsDragging(false);
  //   setIsManualScroll(false); // Re-enable auto-scroll
  // };

  // // Handle touch start event
  // const handleTouchStart = (e) => {
  //   setIsDragging(true);
  //   setIsManualScroll(true); // Disable auto-scroll
  //   setStartX(e.touches[0].pageX - timelineRef.current.offsetLeft);
  //   setScrollLeft(timelineRef.current.scrollLeft);
  // };

  // // Handle touch move event
  // const handleTouchMove = (e) => {
  //   if (!isDragging) return;

  //   // Update scroll position
  //   const x = e.touches[0].pageX - timelineRef.current.offsetLeft;
  //   const walk = (x - startX) * 2; // Adjust scroll speed
  //   timelineRef.current.scrollLeft = scrollLeft - walk;
  // };

  // // Handle touch end event
  // const handleTouchEnd = () => {
  //   if (!isDragging) return;

  //   // Update currentTime based on final scroll position
  //   const scrollPosition = timelineRef.current.scrollLeft;
  //   const newTime = pixelsToTime(scrollPosition);
  //   setCurrentTime(newTime);

  //   // Reset dragging state
  //   setIsDragging(false);
  //   setIsManualScroll(false); // Re-enable auto-scroll
  // };

  return (
    <FrameProvider>
    <div className="relative w-full h-32 overflow-hidden bg-white cursor-grab">
  {/* Timeline Container */}
  <div
    ref={timelineRef}
    className="flex h-full overflow-x-scroll scroll-smooth"
    style={{ width: "100%" }}
    onScroll={handleScroll}
  >
    {/* Placeholder to center frames under marker */}
    <div style={{ width: "50%", flexShrink: 0 }} />

    {/* Captions and Frames */}
    <div style={{ width: `${timeToPixels(duration)}px`, position: "relative" }}>

      <CaptionTrack
            captions={captions}
            currentTime={currentTime}
            duration={duration}
            pixelsPerSecond={pixelsPerSecond}
            onCaptionClick={setCurrentTime}
            raw={raw}
          />
      <FramePreviews
        videoSrc={inputVideo}
        duration={duration}
        currentTime={currentTime}
        pixelsPerSecond={pixelsPerSecond}
        captionlength={captions.length}
        raw={raw}
      />
    </div>

    {/* Placeholder to center frames under marker */}
    <div style={{ width: "50%", flexShrink: 0 }} />
  </div>

  {/* Marker fixed at center */}
  <div className="absolute top-0 z-50 flex flex-col items-center justify-start h-full transform -translate-x-1/2 pointer-events-none left-1/2">
    {/* Marker Head (larger and rounded) */}
    <div
      className="bg-black"
      style={{
        width: "10px",
        height: "10px",
        borderRadius: "50% 50% 50% 0",
        transform: "rotate(-45deg)",
        marginBottom: "-2px",
      }}
    />

    {/* Marker Vertical Line */}
    <div className="w-[4px] flex-1 bg-black" />
  </div>
</div>
</FrameProvider>


  );
};

export default Timeline;
