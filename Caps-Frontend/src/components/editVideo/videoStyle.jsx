import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useAppStore from "@/store";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import rgbImage from "../../assets/video/rgb.png";
const VideoStyleComponent = ({
  handleFontClick,
  handleClickd,
  handleColorChange,
}) => {
  const fonts = [
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Bam.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Zap.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Buzz.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/PopAnimate.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Ice.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/wave (1).png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Shine.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Glow.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Slime.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Buzzy.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Clash.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Drag.png",
    // "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/spicy.png",
    // "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/cave.png",
    // "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/port.png"

    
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
        <div className=" text-black">Select caption style</div>

        <div className="flex flex-wrap justify-between gap-3 md:grid-cols-3 grid-cols-2">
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
          className="flex  h-14 w-full rounded-md bg-white  "
          onClick={handleClickd}
        >
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/images/rgbBG.png"
            }
            width={200}
            height={80}
            alt="rgbImage"
            className="w-full "
          />
        </div>
      </div>
      <div className="flex justify-between  grid-cols-3 ">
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
