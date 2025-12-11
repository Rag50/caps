import React, { useState } from "react";
import CustomSlider from './CustomSlider';
import { useTheme } from "../../context/ThemeContext";

const SidebarControls = ({
    yPosition,
    setYPosition,
    fontSize,
    setFontSize,
    handleClickd,
}) => {
    const { theme } = useTheme();
    const [activeControl, setActiveControl] = useState("position"); // "position" | "size"

    const handleClick = (control) => {
        setActiveControl(control);
    };

    return (
        <div className="flex flex-col gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
            {/* Toggle Switch */}
            <div className="flex items-center gap-2">
                <button
                    onClick={() => handleClick("position")}
                    className={`py-1 px-3 rounded-full text-xs font-semibold transition-colors ${activeControl === 'position'
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                        }`}
                >
                    Position
                </button>
                <button
                    onClick={() => handleClick("size")}
                    className={`py-1 px-3 rounded-full text-xs font-semibold transition-colors ${activeControl === 'size'
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                        }`}
                >
                    Size
                </button>
                {/* Y Position Indicator (Only show when Position is active) */}
                {activeControl === 'position' && (
                    <div className="ml-auto flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-bold">Y</span>
                        <span>{Math.round(yPosition)}%</span>
                    </div>
                )}
                {/* Size Indicator (Only show when Size is active) */}
                {activeControl === 'size' && (
                    <div className="ml-auto flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-bold">Px</span>
                        <span>{Math.round(fontSize)}</span>
                    </div>
                )}
            </div>

            {/* Slider Area */}
            <div className="flex items-center gap-4 px-1">
                <span className="text-xs font-bold text-gray-400 select-none">-</span>
                <div className="flex-1">
                    <CustomSlider
                        value={activeControl === 'position' ? yPosition : fontSize}
                        min={activeControl === 'position' ? 0 : 40}
                        max={activeControl === 'position' ? 100 : 250}
                        onChange={(val) => {
                            if (activeControl === 'position') {
                                setYPosition(val);
                                if (handleClickd) {
                                    handleClickd(val, "position");
                                }
                            } else {
                                setFontSize(val);
                                if (handleClickd) {
                                    handleClickd(val, "fontsize");
                                }
                            }
                        }}
                    />
                </div>
                <span className="text-xs font-bold text-gray-400 select-none">+</span>
            </div>
        </div>
    );
};

export default SidebarControls;