// SubtitleText.jsx
import React, { useState, useEffect, useRef } from "react";

const SubtitleText = ({
  style = {},
  position,
  setPosition,
  fontsize,
  selectedfontcolor,
  isDraggingSubtitle,
  currentSubtitle,
  videoHeight,
  videoWidth,
  setFontsize,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startX, setStartX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [startSize, setStartSize] = useState(0);
  const [activeHandle, setActiveHandle] = useState(null);
  const [containerWidth, setContainerWidth] = useState(Math.min(300, videoWidth * 0.8));
  const [textLines, setTextLines] = useState([]);
  const textRef = useRef(null);
  const contentRef = useRef(null);

  // Function to wrap text into lines based on container width
  const wrapText = () => {
    if (!contentRef.current || !currentSubtitle) return;

    const tempElement = document.createElement('span');
    tempElement.style.fontSize = `${fontsize}px`;
    tempElement.style.visibility = 'hidden';
    tempElement.style.whiteSpace = 'nowrap';
    document.body.appendChild(tempElement);

    const lines = [];
    const words = currentSubtitle.split(' ');
    const maxWidth = containerWidth - 20; // Account for padding
    let currentLine = '';

    words.forEach((word, wordIndex) => {
      // Test if adding this word exceeds the width
      tempElement.textContent = currentLine + (currentLine ? ' ' : '') + word;
      
      if (tempElement.offsetWidth <= maxWidth) {
        // Word fits in current line
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        // Word doesn't fit, check if we need to wrap characters
        if (currentLine) {
          // Push current line if it exists
          lines.push(currentLine);
          currentLine = '';
        }

        // Handle long words that need character wrapping
        if (word.length > 0) {
          let currentWordPart = '';
          
          // Split word into characters and build parts that fit
          for (let i = 0; i < word.length; i++) {
            tempElement.textContent = currentWordPart + word[i];
            
            if (tempElement.offsetWidth <= maxWidth) {
              // Character fits in current part
              currentWordPart += word[i];
            } else {
              // Character doesn't fit, push current part and start new line
              if (currentWordPart) {
                lines.push(currentWordPart);
                currentWordPart = '';
              }
              currentWordPart = word[i];
            }
          }
          
          // Add any remaining characters
          if (currentWordPart) {
            currentLine = currentWordPart;
          }
        }
      }
    });

    // Add the last line if it exists
    if (currentLine) {
      lines.push(currentLine);
    }

    document.body.removeChild(tempElement);
    setTextLines(lines);
  };

  // Update text wrapping when width, font size, or subtitle changes
  useEffect(() => {
    wrapText();
  }, [containerWidth, fontsize, currentSubtitle]);

  const handleMouseDown = (e) => {
    if (e.target.classList.contains("resize-handle")) return;
    setIsDragging(true);
    setStartY(e.clientY);
    setOffsetY(position);
    e.preventDefault();
  };

  const handleResizeStart = (e, handle) => {
    setIsResizing(true);
    setStartX(e.clientX);
    setStartY(e.clientY);
    setStartSize(containerWidth);
    setActiveHandle(handle);
    e.preventDefault();
  };

  const handleResizeMove = (e) => {
    if (!isResizing || !activeHandle) return;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    if (activeHandle.type === 'corner') {
      // Handle corner resizing for font size
      const diagonal = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const scaleFactor = 0.15;
      let sizeDelta = 0;
      
      if (activeHandle.position.includes("top")) {
        if (activeHandle.position.includes("left")) {
          sizeDelta = (deltaX < 0 && deltaY < 0) ? diagonal * scaleFactor : 
                     (deltaX > 0 && deltaY > 0) ? -diagonal * scaleFactor : 0;
        } else {
          sizeDelta = (deltaX > 0 && deltaY < 0) ? diagonal * scaleFactor : 
                     (deltaX < 0 && deltaY > 0) ? -diagonal * scaleFactor : 0;
        }
      } else {
        if (activeHandle.position.includes("left")) {
          sizeDelta = (deltaX < 0 && deltaY > 0) ? diagonal * scaleFactor : 
                     (deltaX > 0 && deltaY < 0) ? -diagonal * scaleFactor : 0;
        } else {
          sizeDelta = (deltaX > 0 && deltaY > 0) ? diagonal * scaleFactor : 
                     (deltaX < 0 && deltaY < 0) ? -diagonal * scaleFactor : 0;
        }
      }
      const newFontSize = Math.max(12, Math.min(72, fontsize + sizeDelta));
      setFontsize(newFontSize);
    } else if (activeHandle.type === 'side') {
      let widthDelta = 0;
      
      if (activeHandle.position.includes("left")) {
        widthDelta = -deltaX * 2;
      } else {
        widthDelta = deltaX * 2;
      }
      
      const minWidth = Math.min(200, videoWidth * 0.2);
      const maxWidth = videoWidth - 40;
      
      const newWidth = Math.max(minWidth, Math.min(maxWidth, startSize + widthDelta));
      setContainerWidth(newWidth);
    }

    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaY = e.clientY - startY;
    const newPosition = offsetY + deltaY;
    const maxY = videoHeight - (textRef.current?.offsetHeight || 0);
    const boundedPosition = Math.max(0, Math.min(newPosition, maxY));
    setPosition(boundedPosition);
    e.preventDefault();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setActiveHandle(null);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener("mousemove", isResizing ? handleResizeMove : handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousemove", handleResizeMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, activeHandle]);

  return (
    <div
      ref={textRef}
      style={{
        ...style,
        position: "absolute",
        top: `${position}px`,
        left: "50%",
        transform: "translateX(-50%)",
        width: `${containerWidth}px`,
        maxWidth: `${videoWidth - 40}px`,
        textAlign: "center",
        padding: "0 10px",
        fontSize: `${fontsize}px`,
        color: selectedfontcolor || style.color,
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        lineHeight: "1.2", // Add line height for better readability
      }}
      onMouseDown={handleMouseDown}
    >
      <div 
        ref={contentRef}
        className="relative group border-2 border-transparent hover:border-[#8781FF]"
      >
        {/* Render text lines */}
        {textLines.map((line, index) => (
          <div key={index} className="whitespace-pre-wrap">
            {line}
          </div>
        ))}

        {/* Resize handles */}
        {[
          { position: "top-left", x: -1, y: -1, type: "corner" },
          { position: "top-right", x: 1, y: -1, type: "corner" },
          { position: "bottom-left", x: -1, y: 1, type: "corner" },
          { position: "bottom-right", x: 1, y: 1, type: "corner" },
        ].map((corner) => (
          <div
            key={corner.position}
            className={`resize-handle absolute w-4 h-4 bg-white border border-[#C5C7CD] rounded-full 
              opacity-0 group-hover:opacity-100 cursor-nwse-resize hover:border-[#8781FF]
              ${corner.position.includes("top") ? "-top-2" : "-bottom-2"} 
              ${corner.position.includes("left") ? "-left-1" : "-right-1"}
              group/handle`}
            onMouseDown={(e) => handleResizeStart(e, corner)}
          />
        ))}

        {/* Side handles */}
        {[
          { position: "-left-0.5", type: "side" },
          { position: "-right-0.5", type: "side" }
        ].map((side, index) => (
          <div
            key={`bar-${index}`}
            className={`absolute top-1/2 ${side.position} -translate-y-1/2 h-6 w-1 
              bg-white border border-[#C5C7CD] rounded-full opacity-0 group-hover:opacity-100 
              transition-opacity cursor-ew-resize`}
            onMouseDown={(e) => handleResizeStart(e, side)}
          />
        ))}
      </div>
    </div>
  );
};

export default SubtitleText;
