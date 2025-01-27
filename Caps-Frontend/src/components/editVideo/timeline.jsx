// import CaptionTrack from "./CaptionTrack";
// import FramePreviews from "./FramePreviews";
// import React, { useState, useEffect, useRef } from "react";

// const Timeline = ({
//   captions,
//   setCurrentTime,
//   currentTime,
//   duration,
//   pixelsPerSecond,
//   inputVideo,
//   isPlaying,
// }) => {
//   const timelineRef = useRef(null);
//   const [isDragging, setIsDragging] = useState(false);

//   // Convert time to pixels based on the pixelsPerSecond ratio
//   const timeToPixels = (time) => time * pixelsPerSecond;

//   // Convert pixels to time based on the pixelsPerSecond ratio
//   const pixelsToTime = (pixels) => pixels / pixelsPerSecond;

//   // Handle mouse down on the timeline to start dragging
//   const handleMouseDown = (e) => {
//     setIsDragging(true);
//     updateCurrentTime(e);
//   };

//   // Handle mouse move to update current time while dragging
//   const handleMouseMove = (e) => {
//     if (isDragging) {
//       updateCurrentTime(e);
//     }
//   };

//   // Handle mouse up to stop dragging
//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };
//   const handlePointerUp = () => {
//     setIsDragging(false);
//   };
//   // Handle mouse/touch down to start dragging
//   const handlePointerDown = (e) => {
//     setIsDragging(true);
//     updateCurrentTime(e);
//   };

//   // Handle mouse/touch move to update current time while dragging
//   const handlePointerMove = (e) => {
//     if (isDragging) {
//       updateCurrentTime(e);
//     }
//   };
//   // Update the current time based on the mouse position
//   const updateCurrentTime = (e) => {
//     const rect = timelineRef.current.getBoundingClientRect();
//     const offsetX = e.clientX - rect.left;
//     const newTime = pixelsToTime(offsetX);
//     setCurrentTime(Math.max(0, Math.min(newTime, duration)));
//   };

//   // Update the timeline position when the current time changes
//   useEffect(() => {
//     if (!isDragging && inputVideo && inputVideo.current) {
//       inputVideo.current.currentTime = currentTime;
//     }
//   }, [currentTime, isDragging, inputVideo]);
//   return (
//     <div
//       className="relative w-full h-29 p-2 bg-transparent cursor-pointer overflow-x-auto "
//       ref={timelineRef}
//       onMouseDown={handleMouseDown}
//       onMouseMove={handleMouseMove}
//       onMouseUp={handleMouseUp}
//       onMouseLeave={handleMouseUp}
//       // onTouchStart={handlePointerDown}
//       // onTouchMove={handlePointerMove}
//       // onTouchEnd={handlePointerUp}
//     >
//       {/* Timeline background */}
//       <div className="absolute inset-0 bg-transparent"></div>

//       {/* Current time indicator */}
//       <CaptionTrack
//         captions={captions}
//         currentTime={currentTime}
//         duration={duration}
//         pixelsPerSecond={pixelsPerSecond}
//         onCaptionClick={setCurrentTime}
//       />
//       <FramePreviews
//         videoSrc={inputVideo}
//         duration={duration}
//         currentTime={currentTime}
//         pixelsPerSecond={pixelsPerSecond}
//         captionlength={captions.length}
//       />
//       <div
//         className="absolute top-0 bottom-0 bg-black"
//         style={{
//           left: `${timeToPixels(currentTime)}px`,
//           width: "4px",
//         }}
//       >
//         <svg
//           width="20"
//           height="16"
//           viewBox="0 0 20 16"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//           className="absolute"
//           style={{
//             top: "-1px",
//             left: "-8px",
//           }}
//         >
//           <path
//             d="M6.53279 13.551C8.3026 15.6306 11.5073 15.6501 13.3024 13.5924L18.6997 7.40526C21.2211 4.51486 19.1683 0 15.3327 0H4.66981C0.859869 0 -1.20212 4.46251 1.26718 7.36393L6.53279 13.551Z"
//             fill="black"
//           />
//         </svg>
//       </div>
//       {/* Time labels */}
//     </div>
//   );
// };

// export default Timeline;


import React, { useState, useEffect, useRef } from "react";
import CaptionTrack from "./CaptionTrack";
import FramePreviews from "./FramePreviews";

const Timeline = ({
  captions,
  setCurrentTime,
  currentTime,
  duration,
  pixelsPerSecond,
  inputVideo,
  isPlaying,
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
    <div
      className="relative w-full h-30 overflow-hidden bg-gray-100 cursor-grab"
      
    >
      {/* Timeline Container */}
      <div
        ref={timelineRef}
        className="flex overflow-x-scroll scroll-smooth"
        style={{ width: "100%", height: "100%" }}
        onScroll={handleScroll}
      >
        {/* Placeholder to center the timeline */}
        <div style={{ width: `50%`, flexShrink: 0 }} />

        {/* Captions and Frames */}
        <div
          style={{ width: `${timeToPixels(duration)}px`, position: "relative" }}
        >
          <CaptionTrack
            captions={captions}
            currentTime={currentTime}
            duration={duration}
            pixelsPerSecond={pixelsPerSecond}
            onCaptionClick={setCurrentTime}
          />
          <FramePreviews
            videoSrc={inputVideo}
            duration={duration}
            currentTime={currentTime}
            pixelsPerSecond={pixelsPerSecond}
            captionlength={captions.length}
          />
        </div>

        {/* Placeholder to center the timeline */}
        <div style={{ width: `50%`, flexShrink: 0 }} />
      </div>

      {/* Marker in the Middle */}
      <div className="absolute top-0 left-1/2 h-full w-0.5 bg-black transform -translate-x-1/2" />
    </div>
  );
};

export default Timeline;