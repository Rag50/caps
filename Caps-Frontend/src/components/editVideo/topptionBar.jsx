import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import ReactDOM from "react-dom";
import GradientBorderBox from "../ui/GradientBorderBox";
import { isMobile } from "react-device-detect";
const AIeditorPopUp = ({ position, onClose, AIEmojiHadler }) => {
  const { theme } = useTheme();

  const popupStyle = {
    position: "absolute",
    top: `${position.top}px`,
    left: `${isMobile ? "50%" : position.left}px`,
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#333333" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    padding: "16px",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw",
  };

  return ReactDOM.createPortal(
    <div style={{ ...popupStyle }}>
      <div className="flex flex-col gap-4">
        <div className="text-sm font-bold">
          How can AI make your subtitles better?
        </div>
        {[
          {
            title: "Add Auto Emojis",
            description: "Add playful emojis",
            cta: "Add Emojis",
            iconSrc:
              "https://capsaistore.blob.core.windows.net/capsaiassets/images/Frame 1707480803.png",
          },
          {
            title: "Add Sound Effects",
            description: "Sync with sound effects",
            cta: "comming soon",
            iconSrc:
              "https://capsaistore.blob.core.windows.net/capsaiassets/images/Frame 1707480803 (1).png",
          },
        ].map((item, index) => (
          <div key={index} className="flex gap-3 justify-between">
            <div className="flex gap-2">
              {/* <GradientBorderBox>
                {" "}
                <div className="rounded-[4px] bg-white p-1">
                  <Image
                    src={item.iconSrc}
                    className="w-full"
                    width={20}
                    height={20}
                    alt={`${item.title} Icon`}
                  />
                </div>
              </GradientBorderBox> */}
              <Image
                src={item.iconSrc}
                className="w-[36px] h-[36px]"
                width={36}
                height={30}
                alt="Union Icon"
              />
              <div className="flex flex-col">
                <div className="font-bold text-[13px] text-[#000000]">
                  {item.title}
                </div>
                <div className="font-normal text-[#B0B0B0] text-[12px]">
                  {item.description}
                </div>
              </div>
            </div>
            <div
              className={`${
                item.cta === "comming soon"
                  ? "bg-[#F0F0F0] text-[#B0B0B0]"
                  : "bg-[#ffffff] text-black"
              } p-1  border border-[#F0F0F0] rounded-md items-center justify-center`}
              onClick={item.cta === "comming soon" ? null : AIEmojiHadler}
            >
              {item.cta === "comming soon" ? <>Comming soon</> : <>Add Emoji</>}
            </div>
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
}) => {
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);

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
      <div className="flex w-full justify-center items-center gap-1 bg-[#F0F0F0] dark:bg-[#1D1C20] rounded-[6px] p-1.5">
        {addOptions?.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(item)}
            className={`w-full h-10 flex justify-center items-center rounded-[6px] font-semibold ${
              item === videoOptionSession
                ? "bg-white shadow py-1.5 px-4 font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29]"
                : "font-normal text-[#757575] py-1.5 px-4"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <Image
        src={
          "https://capsaistore.blob.core.windows.net/capsaiassets/images/frame.png"
        }
        className="w-[36px] h-[36px] md:w-[44px] md:h-[44px]"
        width={44}
        height={44}
        alt="ai editor"
        onClick={toggleEmojiPicker}
      />
      {(((showAIeditorPicker && isBottomSheetOpen) && isMobile) || showAIeditorPicker) && (
        <AIeditorPopUp
          position={pickerPosition}
          onClose={() => setShowAIeditorPicker(false)}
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
