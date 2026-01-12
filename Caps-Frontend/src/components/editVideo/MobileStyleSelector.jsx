import React, { useRef, useEffect } from "react";
import Image from "next/image";

const MobileStyleSelector = ({ fonts, selectedStyle, onSelect }) => {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef(null);

  // Scroll to selected on mount or when changed externally (not by user scroll)
  useEffect(() => {
    if (containerRef.current && itemRefs.current[selectedStyle]) {
      isProgrammaticScroll.current = true;
      const container = containerRef.current;
      const item = itemRefs.current[selectedStyle];

      const containerHalfWidth = container.offsetWidth / 2;
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const scrollLeft = itemCenter - containerHalfWidth;

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });

      // Reset lock after scroll animation
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 600);
    }
  }, [selectedStyle]);

  const handleScroll = () => {
    if (isProgrammaticScroll.current) return;

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    const container = containerRef.current;
    if (!container) return;

    // Use getBoundingClientRect for robust visual positioning
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIndex = selectedStyle;
    let minDistance = Infinity;

    fonts.forEach((_, index) => {
      const item = itemRefs.current[index];
      if (item) {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.left + itemRect.width / 2;
        const dist = Math.abs(containerCenter - itemCenter);

        if (dist < minDistance) {
          minDistance = dist;
          closestIndex = index;
        }
      }
    });

    if (closestIndex !== selectedStyle) {
      onSelect(closestIndex);
    }
  };

  const getItemStyle = (index) => {
    const isSelected = selectedStyle === index;
    const dist = Math.abs(selectedStyle - index);

    if (isSelected) {
      return {
        width: "100px",
        height: "44px",
        borderColor: "white",
        borderWidth: "2px",
      };
    } else if (dist === 1) {
      return {
        width: "82px",
        height: "36px",
        borderColor: "transparent",
        borderWidth: "0px",
      };
    } else {
      return {
        width: "64px",
        height: "30px",
        borderColor: "transparent",
        borderWidth: "0px",
      };
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex w-full overflow-x-auto items-center h-[60px] scrollbar-hidden"
      style={{ paddingLeft: "40%", paddingRight: "40%" }}
    >
      {fonts.map((font, index) => {
        const style = getItemStyle(index);
        return (
          <div
            key={index}
            ref={(el) => (itemRefs.current[index] = el)}
            className="flex-shrink-0 cursor-pointer rounded-[10px] overflow-hidden transition-all duration-300 mx-2"
            style={{
              width: style.width,
              height: style.height,
              border: `${style.borderWidth} solid ${style.borderColor}`,
            }}
            onClick={() => {
              isProgrammaticScroll.current = true;
              onSelect(index);
            }}
          >
            <Image
              src={font}
              alt={`Style ${index}`}
              width={100}
              height={50}
              className="w-full h-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
};

export default MobileStyleSelector;
