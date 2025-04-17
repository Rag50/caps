import React, { useState, useEffect, useRef } from "react";

const SubtitleText = ({
  style,
  position,
  setPosition,
  fontsize,
  selectedfontcolor,
  isDraggingSubtitle,
  currentSubtitle,
  videoHeight,
  videoWidth,
  setFontsize,
  setYPosition,
  isPlaying,
  styletempno,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startX, setStartX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [initialFontSize, setInitialFontSize] = useState(fontsize);
  const textRef = useRef(null);
  const contentRef = useRef(null);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const words = currentSubtitle.split(" ");
  const [height,setheight]=useState(200);
  const [width,Setwidth]=useState(200)
  // console.log(style)
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setHighlightIndex((prevIndex) => (prevIndex + 1) % words.length);
      }, 500); // Change the interval time as needed

      return () => clearInterval(interval);
    }
  }, [isPlaying, words.length]);

  const handleStart = (e) => {
    if (e.target.classList.contains("resize-handle")) return;

    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

    setIsDragging(true);
    setStartY(clientY);
    setOffsetY(position);

    e.preventDefault();
  };

  const handleResizeStart = (e, handle) => {
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;
     
    setIsResizing(true);
    setStartX(clientX);
    setStartY(clientY);
    setInitialFontSize(fontsize);

    e.preventDefault();
  };

  const handleMove = (e) => {
    if (!isDragging && !isResizing) return;

    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

    if (isDragging) {
      const deltaY = clientY - startY;
      const newPosition = offsetY + deltaY;
      const maxY = videoHeight - (textRef.current?.offsetHeight || 0);
      const boundedPosition = Math.max(0, Math.min(newPosition, maxY));

      setPosition(boundedPosition);
    }

    if (isResizing) {
      const deltaX = clientX - startX;
      const deltaY = clientY - startY;
      const diagonal = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const direction = deltaY > 0 ? 1 : -1;
      
      // Calculate new font size based on diagonal movement
      // Adjust the division factor (20) to control resize sensitivity
      const newFontSize = Math.max(12, initialFontSize + (diagonal * direction) /10);
      // console.log(newFontSize);
      setFontsize(Math.min(newFontSize, 72)); // Set maximum font size to 72px
    }

    e.preventDefault();
  };

  const handleEnd = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("touchmove", handleMove, { passive: false });
      window.addEventListener("mouseup", handleEnd);
      window.addEventListener("touchend", handleEnd);

      return () => {
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("mouseup", handleEnd);
        window.removeEventListener("touchend", handleEnd);
      };
    }
  }, [isDragging, isResizing]);

  return (
    <div
      ref={textRef}
      style={{
        ...style,
        position: "absolute",
        top: `${position}px`,
        left: "50%",
        transform: "translateX(-50%)",
        maxWidth: `${videoWidth - 40}px`,
        textAlign: "center",
        padding: "0 10px",
        fontSize: `${fontsize}px`,
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        touchAction: "none",
        lineHeight: "1.2",
      }}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
    >
      <div
        ref={contentRef}
        className="relative group border-2 border-transparent hover:border-[#8781FF]"
      >
        <div
          className="whitespace-pre-wrap p-1"
          style={{ ...style, color: selectedfontcolor || style.color , fontSize: `${fontsize}px`}}
        >
        {styletempno === 3 ? (<>{words.map((word, index) => (
            <span
              key={index}
              style={{
                backgroundColor:
                  index === highlightIndex ? "yellow" : "transparent",
                  color: index === highlightIndex ?"black": "white"
              }}
              
            >
              {word}{" "}
            </span>
          ))} </>):(<>{currentSubtitle}</>)}
          {/* {words.map((word, index) => (
            <span
              key={index}
              style={{
                backgroundColor:
                  index === highlightIndex ? "yellow" : "transparent",
                  color: index === highlightIndex ?"black": "white"
              }}
              
            >
              {word}{" "}
            </span>
          ))} */}
          {/* {currentSubtitle} */}
        </div>

        {[
          { position: "top-left", x: -1, y: -1, type: "corner" },
          { position: "top-right", x: 1, y: -1, type: "corner" },
          { position: "bottom-left", x: -1, y: 1, type: "corner" },
          { position: "bottom-right", x: 1, y: 1, type: "corner" },
        ].map((corner) => (
          <div
            key={corner.position}
            className={`resize-handle absolute w-4 h-4 bg-white  border border-[#C5C7CD] rounded-full 
                opacity-0 group-hover:opacity-100 cursor-nwse-resize hover:border-[#8781FF]
                ${corner.position.includes("top") ? "-top-2" : "-bottom-2"} 
                ${corner.position.includes("left") ? "-left-1" : "-right-1"}
                group/handle`}
            onMouseDown={(e) => handleResizeStart(e, corner)}
            onTouchStart={(e) => handleResizeStart(e, corner)}
          />
        ))}

        {[
          { position: "-left-0.5", type: "side" },
          { position: "-right-0.5", type: "side" },
        ].map((side, index) => (
          <div
            key={`bar-${index}`}
            className={`absolute top-1/2 ${side.position} -translate-y-1/2 h-6 w-1 
                bg-white border border-[#C5C7CD] rounded-full opacity-0 group-hover:opacity-100 
                transition-opacity cursor-ew-resize`}
            onMouseDown={(e) => handleResizeStart(e, side)}
            onTouchStart={(e) => handleResizeStart(e, side)}
          />
        ))}
      </div>
    </div>
  );
};

export default SubtitleText;
