import React from "react";
import { AlignCenter, Type } from 'lucide-react';

const StyleSliders = ({ handleClickd, selectedStyle }) => {
  return (
    <div className="flex flex-col gap-6 p-5 bg-gray-50 dark:bg-gray-900 rounded-xl w-[350px]">
      {/* Font Size */}
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          <Type size={14} />
          FONT SIZE
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="20"
            max="200"
            value={selectedStyle?.fontSize || 100}
            onChange={(e) => handleClickd(e.target.value, "fontsize")}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-black dark:accent-white"
          />
          <span className="w-12 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
            {selectedStyle?.fontSize || 100}px
          </span>
        </div>
      </div>

      {/* Vertical Position */}
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          <AlignCenter size={14} />
          VERTICAL POSITION
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="0"
            max="90"
            value={parseInt(selectedStyle?.position || "20")}
            onChange={(e) => handleClickd(e.target.value, "position")}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-black dark:accent-white"
          />
          <span className="w-12 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
            {parseInt(selectedStyle?.position || "20")}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default StyleSliders;
