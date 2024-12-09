import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useAppStore from "@/store";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";

//images ../../assets/video/fontsImages/1.png
import flexi from "../../assets/video/fontsImages/1.png";
import solar from "../../assets/video/fontsImages/2.png";
import glitz from "../../assets/video/fontsImages/3.png";
import glow from "../../assets/video/fontsImages/4.png";
import frost from "../../assets/video/fontsImages/5.png";
import aqua from "../../assets/video/fontsImages/6.png";
import italic from "../../assets/video/fontsImages/7.png";
import lush from "../../assets/video/fontsImages/8.png";
import drips from "../../assets/video/fontsImages/9.png";
import sunny from "../../assets/video/fontsImages/10.png";
import anime from "../../assets/video/fontsImages/11.png";
import rgal from "../../assets/video/fontsImages/12.png";
import flare from "../../assets/video/fontsImages/17.png";
import chill from "../../assets/video/fontsImages/14.png";
import CREAM from "../../assets/video/fontsImages/15.png";
import Galaxy from "../../assets/video/fontsImages/16.png";
import foldericon from "../../assets/icon/folderImage.png";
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
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Pop.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Ice.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Wave.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Shine.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Glow.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Slime.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Buzzy.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Clash.png",
    "https://capsaistore.blob.core.windows.net/capsaiassets/fontStyleImages/Tilt.png",
    // flare,
    // chill,
    // Galaxy,
    // CREAM,
  ];
  const captionColors = useAppStore((state) => state.captionColors);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const [selectedFont, setSelectedFont] = useState(0);
  const handleFontSelect = (index) => {
    setSelectedFont(index);
    handleFontClick(index); // Optional: Call the parent function with the selected index
  };
  return (
    <div className="flex flex-col gap-4">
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
          <Image src={rgbImage} alt="rgbImage" className="w-full" />
        </div>
      </div>
      <div className="flex justify-between  grid-cols-3 ">
        {captionColors.slice(0, 3).map(({ color }) => (
          <div
            key={color}
            className="w-[105px] md:w-[140px] h-[30 px] md:h-[50px] rounded-md "
            style={{ backgroundColor: color }}
            onClick={() => handleColorChange(color)}
          />
        ))}
      </div>
    </div>
  );
};
export default VideoStyleComponent;
