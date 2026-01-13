import React, { useRef, useEffect } from "react";
import Image from "next/image";

const MobileStyleSelector = ({ fonts, selectedStyle, onSelect }) => {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef(null);

  // Helper: Calculate the width an item WILL have based on selection
  // 100px (selected), 82px (neighbor), 64px (others)
  const getFutureWidth = (index, selectedIndex) => {
    const dist = Math.abs(selectedIndex - index);
    if (dist === 0) return 100;
    if (dist === 1) return 82;
    return 64;
  };

  useEffect(() => {
    if (
      containerRef.current &&
      itemRefs.current[selectedStyle] &&
      itemRefs.current[0]
    ) {
      isProgrammaticScroll.current = true;
      const container = containerRef.current;

      // We calculate the position relative to the first item (which is stable)
      // This prevents issues where transitions haven't finished yet
      const firstItemLeft = itemRefs.current[0].offsetLeft;

      // Calculate distance from first item to selected item
      // We assume a gap of 16px (mx-2 = 8px left + 8px right)
      let offsetFromStart = 0;
      for (let i = 0; i < selectedStyle; i++) {
        offsetFromStart += getFutureWidth(i, selectedStyle) + 16;
      }

      // Calculate the center of the target item
      const targetItemWidth = getFutureWidth(selectedStyle, selectedStyle);
      const targetCenter =
        firstItemLeft + offsetFromStart + targetItemWidth / 2;

      const containerHalfWidth = container.offsetWidth / 2;
      const scrollLeft = targetCenter - containerHalfWidth;

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });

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
      className="flex w-full overflow-x-auto items-center h-[50px] scrollbar-hidden"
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
