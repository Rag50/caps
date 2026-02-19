import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";
import ReactDOM from "react-dom";
import { isMobile } from "react-device-detect";

const AIeditorPopUp = ({ position, onClose, AIEmojiHadler, Aiemoji, toggleEmojis, hasEmojis }) => {
  const { theme } = useTheme();

  const popupStyle = {
    position: "absolute",
    top: `${position.top}px`,
    left: `${isMobile ? "50%" : 390}px`,
    zIndex: 1000,
    backgroundColor: theme === "dark" ? "#272629" : "#ffffff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    padding: "12px",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw",
    transform: isMobile ? "translateX(-50%)" : "none",
  };

  const options = [
    {
      key: "emoji",
      title: hasEmojis ? "Remove Auto Emojis" : "Add Auto Emojis",
      description: hasEmojis ? "Remove emojis from text" : "Add playful emojis",
      iconSrc:
        theme === "dark"
          ? "https://cdn.capsai.co/emoji.png"
          : "https://cdn.capsai.co/images/Frame 1707480803.png",
      // this one is ACTIVE
      comingSoon: false,
    },
    // {
    //   key: "sfx",
    //   title: "Add Sound Effects",
    //   description: "Sync with sound effects",
    //   iconSrc:
    //     theme === "dark"
    //       ? "https://cdn.capsai.co/music.png"
    //       : "https://cdn.capsai.co/images/Frame 1707480803 (1).png",
    //   // this one stays "coming soon"
    //   comingSoon: true,
    // },
  ];

  return ReactDOM.createPortal(
    <div style={popupStyle}>
      <div className="flex flex-col gap-3 dark:bg-[#272629]">
        <div className="text-sm font-bold">
          How can AI make your subtitles better?
        </div>

        {options.map((item) => {
          const isEmoji = item.key === "emoji";
          const disabled = item.comingSoon || (isEmoji && Aiemoji);
          
          // Debug logging
          // console.log('TopOptionsBar AIeditorPopUp - hasEmojis:', hasEmojis, 'Aiemoji:', Aiemoji, 'isEmoji:', isEmoji);
          
          const ctaLabel = item.comingSoon
            ? "Coming soon"
            : Aiemoji && isEmoji
            ? "Loading..."
            : hasEmojis
            ? "Remove"
            : "Apply";
          
          // console.log('TopOptionsBar AIeditorPopUp - ctaLabel:', ctaLabel);

          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2"
            >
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
                disabled={disabled}
                className={`p-1 text-[13px] border border-black text-blue-500 rounded-md font-semibold text-center items-center justify-center w-[80px] h-[30px]
                  ${
                    item.comingSoon
                      ? "bg-[#F0F0F0] text-[#B0B0B0] border-[#F0F0F0] cursor-not-allowed"
                      : hasEmojis
                      ? "text-red-500 border-[#FF6B6B]  dark:bg-[#FF6B6B] dark:border-none"
                      : "bg-[#ffffff] text-black border-[#F0F0F0] dark:bg-black dark:text-white dark:border-none hover:bg-[#F5F5F5]"
                  }
                  ${Aiemoji && isEmoji ? "opacity-70 cursor-default" : ""}
                `}
                onClick={
                  item.comingSoon
                    ? undefined
                    : () => {
                        if (!Aiemoji) {
                          if (hasEmojis && toggleEmojis) {
                            toggleEmojis();
                          } else if (AIEmojiHadler) {
                            AIEmojiHadler();
                          }
                          onClose && onClose();
                        }
                      }
                }
              >
                {ctaLabel}
              </button>
            </div>
          );
        })}
      </div>
    </div>,
    document.body
  );
};

const TopOptionsBar = ({
  addOptions,
  videoOptionSession,
  handleOptionClick,
  isBottomSheetOpen,
  AIEmojiHadler,
  Aiemoji,
  toggleEmojis,
  hasEmojis,
}) => {
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Close popup when bottom sheet state changes (open/close)
    setShowAIeditorPicker(false);
  }, [isBottomSheetOpen]);

  const toggleEmojiPicker = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY + 10,
      left: rect.left + window.scrollX - 350,
    });
    setShowAIeditorPicker((prev) => !prev);
  };

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex w-full justify-center items-center gap-1 bg-[#F0F0F0] p-1 cursor-pointer dark:bg-[#1D1C20] rounded-[6px] ">
        {addOptions?.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(item)}
            className={`w-full h-9 flex justify-center items-center rounded-[6px] font-semibold ${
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
        src={
          theme === "dark"
            ? "https://cdn.capsai.co/emoji.png"
            : "https://cdn.capsai.co/images/Frame 1707480803.png"
        }
        className="w-[36px] h-[36px] md:w-[44px] md:h-[44px] cursor-pointer"
        width={44}
        height={44}
        alt="ai editor"
        onClick={toggleEmojiPicker}
      />

      {showAIeditorPicker && (
        <AIeditorPopUp
          position={pickerPosition}
          onClose={() => setShowAIeditorPicker(false)}
          Aiemoji={Aiemoji}
          AIEmojiHadler={AIEmojiHadler}
          toggleEmojis={toggleEmojis}
          hasEmojis={hasEmojis}
        />
      )}
    </div>
  );
};

export default TopOptionsBar;
