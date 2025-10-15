import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";
import ReactDOM from "react-dom";
import GradientBorderBox from "../ui/GradientBorderBox";
import { isMobile } from "react-device-detect";
const AIeditorPopUp = ({ position, onClose, AIEmojiHadler, Aiemoji }) => {
  const { theme } = useTheme();

  const popupStyle = {
    position: "absolute",
    top: `${position.top}px`,
    left: `${isMobile ? "50%" : 390}px`,
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#272629" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    padding: "12px",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw",
  };

  return ReactDOM.createPortal(
    <div style={popupStyle}>
      <div className="flex flex-col gap-3 dark:bg-[#272629]">
        <div className="text-sm font-bold">
          How can AI make your subtitles better?
        </div>
        {[
          {
            title: "Add Auto Emojis",
            description: "Add playful emojis",
            cta: "coming soon",
            iconSrc: theme === "dark" ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/emoji.png"
             : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Frame 1707480803.png",
          },
          {
            title: "Add Sound Effects",
            description: "Sync with sound effects",
            cta: "coming soon",
            iconSrc: theme === "dark" ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/music.png"
             : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Frame 1707480803 (1).png",
          },
        ].map((item, index) => (
          <div key={index} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Image
                src={item.iconSrc}
                className="w-[36px] h-[36px]"
                width={36}
                height={30}
                alt="Union Icon"
              />
              <div className="flex flex-col">
                <div className="font-bold text-[13px] text-[#000000] dark:text-white">
                  {item.title}
                </div>
                <div className="font-normal text-[#B0B0B0] text-[12px] overflow-hidden dark:text-[#6C6C6D]">
                  {item.description}
                </div>
              </div>
            </div>
            <button
              className={`${
                item.cta === "coming soon"
                  ? "bg-[#F0F0F0] text-[#B0B0B0]"
                  : "bg-[#ffffff] text-black"
              } p-1 text-[13px] border border-[#F0F0F0] rounded-md text-center dark:bg-black dark:border-none items-center justify-center w-[100px] h-[30px]`}
              onClick={item.cta === "coming soon" ? null : AIEmojiHadler}
            >
              {item.cta === "coming soon"
                ? "Coming soon"
                : `${Aiemoji ? "Applied" : "Add Emoji"}`}
            </button>
          </div>
        ))}
      </div>
    </div>,
    document.body // Render in body to avoid DOM hierarchy issues
  );
};

const TopOptionsBar = ({
  addOptions,
  videoOptionSession,
  handleOptionClick,
  isBottomSheetOpen,
  AIEmojiHadler,
  Aiemoji,
}) => {
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);
  const { theme } = useTheme();

  // Add useEffect to watch isBottomSheetOpen changes
  useEffect(() => {
    // Close AIeditorPopUp when bottom sheet opens or closes
    setShowAIeditorPicker(false);
  }, [isBottomSheetOpen]);

  const toggleEmojiPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY + 10, // Add some margin below the button
      left: rect.left + window.scrollX - 350, // Adjust alignment
    });
    setShowAIeditorPicker(!showAIeditorPicker);
  };
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex w-full justify-center items-center gap-1 bg-[#F0F0F0] dark:bg-[#1D1C20] rounded-[6px] ">
        {addOptions?.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(item)}
            className={`w-full h-10 flex justify-center items-center rounded-[6px] font-semibold ${
              item === videoOptionSession
                ? "bg-white shadow py-1.5 px-4 font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                : "font-normal text-[#757575] py-1.5 px-4"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <Image
        src={ theme === "dark" ? "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/pen.png"
         : "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/frame.png"
        }
        className="w-[36px] h-[36px] md:w-[44px] md:h-[44px]"
        width={44}
        height={44}
        alt="ai editor"
        onClick={toggleEmojiPicker}
      />
      {((showAIeditorPicker && isBottomSheetOpen && isMobile) ||
        showAIeditorPicker) && (
        <AIeditorPopUp
          position={pickerPosition}
          onClose={() => setShowAIeditorPicker(false)}
          Aiemoji={Aiemoji}
          AIEmojiHadler={() => {
            AIEmojiHadler();
            setShowAIeditorPicker(false);
          }}
        />
      )}
    </div>
  );
};

export default TopOptionsBar;
