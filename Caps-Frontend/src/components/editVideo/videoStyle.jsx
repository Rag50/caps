import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useAppStore from "@/store";
import { AlignCenter, Type } from 'lucide-react';

import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { useTheme } from "../../context/ThemeContext";
import rgbImage from "../../assets/video/rgb.png";
const VideoStyleComponent = ({
  handleFontClick,
  handleClickd,
  handleColorChange,
  selectedStyle,
}) => {
  const { theme } = useTheme();
//
  
  const fonts = [
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Bamd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Bam.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Zapd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Zap.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Buzzd.png"
      : "https://cdn.capsai.co/fontStyleImages/Buzz.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/PopAnimated.png"
    //   : "https://cdn.capsai.co/fontStyleImages/PopAnimate.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Iced.png"
      : "https://cdn.capsai.co/fontStyleImages/Ice.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Waved.png"
    //   : "https://cdn.capsai.co/fontStyleImages/wave (1).png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Shined.png"
      : "https://cdn.capsai.co/fontStyleImages/shine.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Beastd.png"
      : "https://cdn.capsai.co/fontStyleImages/Beast.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Glowd.png"
      : "https://cdn.capsai.co/fontStyleImages/Glow.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Blastd.png"
      : "https://cdn.capsai.co/fontStyleImages/Blast.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Frostd.png"
      : "https://cdn.capsai.co/fontStyleImages/Frost.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Dakait.png"
      : "https://cdn.capsai.co/fontStyleImages/Dakaitd.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Goodd.png"
      : "https://cdn.capsai.co/fontStyleImages/Good.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Dragd.png"
      : "https://cdn.capsai.co/fontStyleImages/Drag.png",
    theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Acrossd.png"
      : "https://cdn.capsai.co/fontStyleImages/Across.png",
     theme === "dark"
      ? "https://cdn.capsai.co/fontStyleImages/Cyberd.png"
      : "https://cdn.capsai.co/fontStyleImages/Cyber.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Slimed.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Slime.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Buzzyd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Buzzy.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Clashd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Clash.png",
    
    
    
    
    
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Thisd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/This.png",
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Trendd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Trend.png",
   
    // theme === "dark"
    //   ? "https://cdn.capsai.co/fontStyleImages/Aestheticd.png"
    //   : "https://cdn.capsai.co/fontStyleImages/Aesthetic.png",
    
      
      


  ];

  
  const captionColors = useAppStore((state) => state.captionColors);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const [selectedFont, setSelectedFont] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");

  const handleFontSelect = (index) => {
    // console.log("Font selected:", index);
    setSelectedFont(index);
    handleFontClick(index); // Optional: Call the parent function with the selected index
  };

  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex flex-col gap-2">
        <div className="m-4 text-black dark:text-white">Select caption style</div>
        {/* <div 
          className="cursor-pointer mb-2"
          onClick={() => handleFontSelect(12)}
        >
          {theme === "dark" ? (
            <img 
              src="https://cdn.capsai.co/fontStyleImages/Dhurandhard.png" 
              className={`w-full h-[80px] md:h-[80px] object-cover rounded-[10px] ${selectedFont === 12 ? "border-[4px] border-black" : ""}`}
              alt="Dhurandhar style" 
            />
          ) : (
            <img 
              src="https://cdn.capsai.co/fontStyleImages/Dhurandhar.png" 
              className={`w-full h-[80px] md:h-[80px] object-cover rounded-[10px] ${selectedFont === 12 ? "border-[4px] border-black" : ""}`}
              alt="Dhurandhar style" 
            />
          )}
        </div> */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {fonts.map((font, index) => (
            <div key={index}>
              <Image
                src={font}
                alt={`font${index}`}
                width={60}
                height={30}
                className={`${
                  selectedFont === index ? "border-[4px] h-[60px] border-black" : ""
                } w-full h-auto rounded-[10px] cursor-pointer`}
                onClick={() => handleFontSelect(index)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Font Size and Position Controls removed from here */}

      <div className="flex flex-col gap-2">
        <div>Select color</div>
        <div className="flex gap-3 items-center">
          
          {captionColors.slice(0, 4).map(({ color }) => (
            <div
              key={color}
              className={`w-[80px] md:w-[110px] h-[36px] md:h-[50px] rounded-md cursor-pointer ${
                selectedColor === color ? "border-[3px] border-black" : ""
              }`}
              style={{ backgroundColor: color }}
              onClick={() => {
                handleColorChange(color);
                setSelectedColor(color);
              }}
            />
          ))}
          <div
            className="flex bg-white rounded-md h-[36px] md:h-[50px] w-[80px] md:w-[120px] justify-center items-center cursor-pointer"
            onClick={handleClickd}
          >
            <Image
              src={
                "https://cdn.capsai.co/images/rgbBG.png"
              }
              width={200}
              height={80}
              alt="rgbImage"
              className="w-full h-full object-cover rounded-md"
            />
          </div>
        </div>
      </div> 
    </div>
  );
};
export default VideoStyleComponent;
