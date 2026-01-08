import React, { useRef, useEffect } from "react";
import Image from "next/image";

const MobileStyleSelector = ({ fonts, selectedStyle, onSelect }) => {
    const containerRef = useRef(null);
    const itemRefs = useRef([]);
    const isScrolling = useRef(false);
    const scrollTimeout = useRef(null);

    // Scroll to selected on mount or when changed externally (not by user scroll)
    useEffect(() => {
        if (!isScrolling.current && containerRef.current && itemRefs.current[selectedStyle]) {
            const container = containerRef.current;
            const item = itemRefs.current[selectedStyle];

            const containerCenter = container.offsetWidth / 2;
            const itemCenter = item.offsetLeft + item.offsetWidth / 2;
            const scrollLeft = itemCenter - containerCenter;

            container.scrollTo({
                left: scrollLeft,
                behavior: "smooth",
            });
        }
    }, [selectedStyle]);

    const handleScroll = () => {
        isScrolling.current = true;
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

        const container = containerRef.current;
        if (!container) return;

        const containerCenter = container.scrollLeft + container.offsetWidth / 2;
        let closestIndex = selectedStyle;
        let minDistance = Infinity;

        fonts.forEach((_, index) => {
            const item = itemRefs.current[index];
            if (item) {
                const itemCenter = item.offsetLeft + item.offsetWidth / 2;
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

        // Reset scrolling flag after scroll stops
        scrollTimeout.current = setTimeout(() => {
            isScrolling.current = false;
        }, 150);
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
            className="flex w-full overflow-x-auto items-center h-[60px] scrollbar-hidden snap-x snap-mandatory"
            style={{ paddingLeft: "40%", paddingRight: "40%" }}
        >
            {fonts.map((font, index) => {
                const style = getItemStyle(index);
                return (
                    <div
                        key={index}
                        ref={(el) => (itemRefs.current[index] = el)}
                        className="flex-shrink-0 cursor-pointer rounded-[10px] overflow-hidden transition-all duration-300 mx-2 snap-center"
                        style={{
                            width: style.width,
                            height: style.height,
                            border: `${style.borderWidth} solid ${style.borderColor}`,
                        }}
                        onClick={() => {
                            isScrolling.current = false; // Ensure auto-scroll happens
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
