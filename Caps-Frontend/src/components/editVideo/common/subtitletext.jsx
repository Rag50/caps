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
}) => {
  //const [position, setPosition] = useState(position);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const textRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartY(e.clientY);
    setOffsetY(position);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const deltaY = e.clientY - startY;
    const newPosition = offsetY + deltaY;

    // Constrain movement within video boundaries
    const maxY = videoHeight - (textRef.current?.offsetHeight || 0);
    const boundedPosition = Math.max(0, Math.min(newPosition, maxY));

    setPosition(boundedPosition);
    e.preventDefault();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch event handlers
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setStartY(touch.clientY);
    setOffsetY(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaY = touch.clientY - startY;
    const newPosition = offsetY + deltaY;

    // Constrain movement within video boundaries
    const maxY = videoHeight - (textRef.current?.offsetHeight || 0);
    const boundedPosition = Math.max(0, Math.min(newPosition, maxY));

    setPosition(boundedPosition);
    e.preventDefault();
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={textRef}
      style={{
        position: "absolute",
        top: `${position}px`,
        left: "50%",
        transform: "translateX(-50%)",
        textAlign: "center",
        padding: "0 10px",
        fontSize: fontsize,
        color: selectedfontcolor || style.color,
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        ...style,
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div
        className="relative group border-2 border-transparent hover:border-[#8781FF]"
        data-hovered="false"
        onTouchStart={(e) =>
          e.currentTarget.setAttribute("data-hovered", "true")
        }
        onTouchEnd={(e) =>
          e.currentTarget.setAttribute("data-hovered", "false")
        }
      >
        {currentSubtitle}

        {/* Decorative Circles */}
        {[
          "-top-2 -left-1",
          "-top-2 -right-1",
          "-bottom-2 -left-1",
          "-bottom-2 -right-1",
        ].map((position, index) => (
          <div
            key={`circle-${index}`}
            className={`absolute ${position} w-4 h-4 bg-white border border-[#C5C7CD] rounded-full opacity-0 group-hover:opacity-100 [data-hovered='true']:opacity-100 transition-opacity`}
          ></div>
        ))}

        {/* Decorative Vertical Bars */}
        {["-left-0.5", "-right-0.5"].map((position, index) => (
          <div
            key={`bar-${index}`}
            className={`absolute top-1/2 ${position} -translate-y-1/2 h-6 w-1 bg-white border border-[#C5C7CD] rounded-full opacity-0 group-hover:opacity-100 [data-hovered='true']:opacity-100 transition-opacity`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default SubtitleText;
