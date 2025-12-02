import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useAppStore from "@/store";
import across from '../../../public/buzzy.png';
import beast from '../../../public/Beast.png';

import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { useTheme } from "../../context/ThemeContext";
import rgbImage from "../../assets/video/rgb.png";
const VideoStyleComponent = ({
  handleFontClick,
  handleClickd,
  handleColorChange,
}) => {
  const { theme } = useTheme();
//
  
  const fonts = [
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Bamd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Bam.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Zapd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Zap.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Buzzd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Buzz.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/PopAnimated.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/PopAnimate.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Iced.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Ice.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Waved.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/wave (1).png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Shined.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/shine.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Glowd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Glow.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Slimed.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Slime.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Buzzyd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Buzzy.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Clashd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Clash.png",
    theme === "dark"
      ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Dragd.png"
      : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/fontStyleImages/Drag.png",
    // theme === "dark"
    //   ? across 
    //   : across,
    // theme === "dark"
    //   ? beast
    //   : beast
  ];

  
  const captionColors = useAppStore((state) => state.captionColors);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const [selectedFont, setSelectedFont] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");

  const handleFontSelect = (index) => {
    setSelectedFont(index);
    handleFontClick(index); // Optional: Call the parent function with the selected index
  };

  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex flex-col gap-2">
        <div className="text-black dark:text-white">Select caption style</div>

        <div className="flex flex-wrap  justify-between grid-cols-2 gap-3 md:grid-cols-3">
          {fonts.map((font, index) => (
            <div key={index}>
              <Image
                src={font}
                alt={`font${index}`}
                width={100}
                height={100}
                className={`${
                  selectedFont === index ? "border-[4px] border-black" : ""
                } md:w-[161px] w-[100px] md:h-[74px] h-[50px] rounded-[10px]`}
                onClick={() => handleFontSelect(index)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div>Select color</div>
        <div
          className="flex w-full bg-white rounded-md h-14 "
          onClick={handleClickd}
        >
          <Image
            src={
              "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/rgbBG.png"
            }
            width={200}
            height={80}
            alt="rgbImage"
            className="w-full "
          />
        </div>
      </div>
      <div className="flex justify-between grid-cols-3 ">
        {captionColors.slice(0, 4).map(({ color }) => (
          <div
            key={color}
            className={`w-[80px] md:w-[130px] h-[36px] md:h-[50px] rounded-md  ${
              selectedColor === color ? "border-[3px] border-black" : ""
            }`}
            style={{ backgroundColor: color }}
            onClick={() => {
              handleColorChange(color);
              setSelectedColor(color);
            }}
          />
        ))}
      </div>
    </div>
  );
};
export default VideoStyleComponent;
