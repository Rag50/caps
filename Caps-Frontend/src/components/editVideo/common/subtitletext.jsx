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
  const [resizeHandle, setResizeHandle] = useState(null);
  const textRef = useRef(null);
  const contentRef = useRef(null);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const words = currentSubtitle ? currentSubtitle.split(" ") : [];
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
    setResizeHandle(handle);

    e.preventDefault();
    e.stopPropagation(); // Prevent dragging while resizing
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
      // Calculate distance from the starting point
      const deltaX = clientX - startX;
      const deltaY = clientY - startY;
      
      // Calculate diagonal distance (moving away = positive, moving towards = negative)
      let distance = 0;
      
      if (resizeHandle?.type === "corner") {
        // For corners, calculate based on the direction of the corner
        const xDirection = resizeHandle.x; // -1 for left, 1 for right
        const yDirection = resizeHandle.y; // -1 for top, 1 for bottom
        
        // Moving in the same direction as corner = increase (positive)
        // Moving opposite = decrease (negative)
        distance = (deltaX * xDirection + deltaY * yDirection) / Math.sqrt(2);
      } else {
        // For side handles, use horizontal distance
        distance = Math.abs(deltaX);
        // Determine if moving away or towards based on which side
        if (resizeHandle?.position?.includes("left")) {
          distance = -deltaX; // Moving left (away) = positive
        } else {
          distance = deltaX; // Moving right (away) = positive
        }
      }
      
      // Moving away = increase size, moving towards = decrease size
      const fontSizeChange = distance / 5;
      const newFontSize = initialFontSize + fontSizeChange;
      
      // Constrain between 12px and 72px with smooth clamping
      const clampedFontSize = Math.max(12, Math.min(newFontSize, 72));
      
      setFontsize(clampedFontSize);
      
      // After resizing, ensure subtitle stays within video bounds
      // Use requestAnimationFrame to wait for DOM update
      requestAnimationFrame(() => {
        if (textRef.current) {
          const currentHeight = textRef.current.offsetHeight;
          const maxY = videoHeight - currentHeight;
          
          // If current position would put subtitle outside bounds, adjust it
          if (position > maxY) {
            setPosition(Math.max(0, maxY));
          }
        }
      });
    }

    e.preventDefault();
  };

  const handleEnd = () => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeHandle(null);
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
        width: `${videoWidth * 0.95}px`,
        maxWidth: `${videoWidth * 0.95}px`,
        textAlign: "center",
        padding: "0",
        fontSize: `${fontsize}px`,
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        touchAction: "none",
        lineHeight: "1.2",
        zIndex: 10,
        pointerEvents: "auto",
      }}
      // className={"border-4 border-green-500"}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
    >
      <div
        ref={contentRef}
        className="relative group border-2 border-transparent hover:border-[#8781FF]"
        style={{ width: "100%", minWidth: "90%" }}
      >
        <div
          className="whitespace-pre-wrap p-1"
          style={{ ...style, color: selectedfontcolor || style.color , fontSize: `${fontsize}px`, width: "100%" }}
        >
        {currentSubtitle && (
          styletempno === 3 ? (
            <>{words.map((word, index) => (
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
            ))} </>
          ) : (
            <>{currentSubtitle}</>
          )
        )}
        </div>

        {[
          { position: "top-left", x: -1, y: -1, type: "corner" },
          { position: "top-right", x: 1, y: -1, type: "corner" },
          { position: "bottom-left", x: -1, y: 1, type: "corner" },
          { position: "bottom-right", x: 1, y: 1, type: "corner" },
        ].map((corner) => (
          <div
            key={corner.position}
            className={`resize-handle absolute w-4 h-4 bg-white border-2 rounded-full 
                opacity-0 group-hover:opacity-100 cursor-ns-resize transition-all
                hover:bg-blue-500 hover:border-blue-600 hover:scale-125
                ${corner.position.includes("top") ? "-top-2" : "-bottom-2"} 
                ${corner.position.includes("left") ? "-left-1" : "-right-1"}
                ${isResizing ? 'opacity-100 bg-blue-500 border-blue-600 scale-125' : 'border-[#C5C7CD]'}`}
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
                bg-white border rounded-full opacity-0 group-hover:opacity-100 
                transition-all cursor-ns-resize hover:bg-blue-500 hover:border-blue-600 hover:w-1.5
                ${isResizing ? 'opacity-100 bg-blue-500 border-blue-600 w-1.5' : 'border-[#C5C7CD]'}`}
            onMouseDown={(e) => handleResizeStart(e, side)}
            onTouchStart={(e) => handleResizeStart(e, side)}
          />
        ))}
      </div>
    </div>
  );
};

export default SubtitleText;
