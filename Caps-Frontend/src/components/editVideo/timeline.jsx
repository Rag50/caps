import React, { useContext, useEffect, useState, useRef } from "react";


function Timeline({ duration, currentTime, pixelsPerSecond }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const scrollPosition =
        (currentTime / duration) * (pixelsPerSecond * duration) -
        containerRef.current.clientWidth / 2;
      containerRef.current.scrollLeft = Math.max(scrollPosition, 0);
    }
  }, [currentTime, duration, pixelsPerSecond]);

  return (
    <div ref={containerRef} className="relative w-full overflow-x-auto">
      <div
        className="relative"
        style={{ width: `${pixelsPerSecond * duration}px`, height: "50px" }}
      >
        <div
          className="absolute top-0 w-1 h-full bg-black"
          style={{ left: "50%", transform: "translateX(-50%)" }}
        />
        {Array.from({ length: Math.ceil(duration) }).map((_, index) => (
          <div
            key={index}
            className="absolute top-0 h-full"
            style={{
              left: `${index * pixelsPerSecond}px`,
              width: `${pixelsPerSecond}px`,
              borderLeft: "1px solid #ddd",
            }}
          >
            <span className="text-xs absolute -bottom-3 left-1/2 transform -translate-x-1/2">
              {index}s
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Timeline;  