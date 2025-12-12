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
        <div className="flex flex-col gap-3 border-b border-gray-200 dark:border-gray-700 pb-4">
            {/* Toggle Switch and Indicator Row */}
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-full p-0.5">
                    <button
                        onClick={() => handleClick("position")}
                        className={`py-1.5 px-4 rounded-full text-xs font-medium transition-all ${activeControl === 'position'
                                ? 'bg-white text-black dark:bg-gray-900 dark:text-white shadow-sm'
                                : 'text-gray-600 dark:text-gray-400'
                            }`}
                    >
                        Position
                    </button>
                    <button
                        onClick={() => handleClick("size")}
                        className={`py-1.5 px-4 rounded-full text-xs font-medium transition-all ${activeControl === 'size'
                                ? 'bg-white text-black dark:bg-gray-900 dark:text-white shadow-sm'
                                : 'text-gray-600 dark:text-gray-400'
                            }`}
                    >
                        Size
                    </button>
                </div>
                
                {/* Y Position Indicator (Only show when Position is active) */}
                {activeControl === 'position' && (
                    <div className="ml-auto flex items-center gap-1.5 text-sm">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">Y</span>
                        <span className="text-gray-500 dark:text-gray-400">{Math.round(yPosition)}</span>
                    </div>
                )}
                {/* Size Indicator (Only show when Size is active) */}
                {activeControl === 'size' && (
                    <div className="ml-auto flex items-center gap-1.5 text-sm">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">Px</span>
                        <span className="text-gray-500 dark:text-gray-400">{Math.round(fontSize)}</span>
                    </div>
                )}
            </div>

            {/* Slider Area */}
            <div className="flex items-center gap-3 px-1">
                <span className="text-sm font-medium text-gray-400 dark:text-gray-500 select-none">-</span>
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
                <span className="text-sm font-medium text-gray-400 dark:text-gray-500 select-none">+</span>
            </div>
        </div>
    );
};

export default SidebarControls;