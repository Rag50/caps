import React from "react";
import VideoStyleComponent from "./videoStyle";
import VideoCaptionComponents from "./VideoCaptionComponents";
import SidebarControls from "./SidebarControls";
import Image from "next/image";
import { useCurrentPlayerFrame } from "../../hooks/useCurrentPlayerFrame";
import { useIsMobile } from "@/hooks/useMediaQuery";

const CaptionContent = ({
  videoOptionSession,
  handleFontClick,
  handleClickd,
  handleColorChange,
  captions,
  setCurrentCaption,
  currentCaption,
  handleEdit,
  currentTime: initialTime,
  updateCaptionSound,
  selectedStyle,
  playerRef,
  yPosition,
  setYPosition,
  fontSize,
  setFontSize,
  captionVersion = 0,
  wordsPerFrame,
  setWordsPerFrame,
}) => {
  const frame = useCurrentPlayerFrame(playerRef);
  const fps = 30;
  const currentTime = frame / fps;
  const isMobile = useIsMobile();

  // console.log("CaptionContent props:", {
  //   videoOptionSession,
  //   handleClickd,
  //   handleColorChange,
  //   captions,
  //   setCurrentCaption,
  //   currentCaption,
  //   handleEdit,
  //   currentTime,
  //   updateCaptionSound,
  //   handleFontClick,
  // });
  return (
    <div className="max-h-full mt-2 overflow-y-auto rounded-t-xl scrollbar-hidden">
      {/* SidebarControls moved to video preview area for mobile */}
      {!isMobile && (
        <SidebarControls
          yPosition={yPosition}
          setYPosition={setYPosition}
          fontSize={fontSize}
          setFontSize={setFontSize}
          handleClickd={handleClickd}
        />
      )}
      {videoOptionSession === "Style" ? (
        <VideoStyleComponent
          handleFontClick={handleFontClick}
          handleClickd={handleClickd}
          handleColorChange={handleColorChange}
          selectedStyle={selectedStyle}
        />
      ) : (
        <div className="overflow-y-auto px-2">
          <div className="mb-6 px-0">
            <h3 className="text-white font-semibold mb-4 text-[18px]">
              Words Per Frame
            </h3>
            <div className="flex bg-[#262729] sm:bg-[#F0F0F0] p-1 py-2 px-2 rounded-lg sm:rounded-md">
              <button
                onClick={() => setWordsPerFrame("one-word")}
                className={`flex-1 sm:py-2.5 -m-[1px] text-[16px] font-medium rounded-md transition-all tracking-wider ${
                  wordsPerFrame === "one-word"
                    ? "bg-black sm:bg-white text-blue-500 sm:text-[#757575] ring-2 ring-blue-600 font-semibold shadow-sm"
                    : "text-gray-400 font-semibold"
                }`}
              >
                One Word
              </button>
              <button
                onClick={() => setWordsPerFrame("multiword")}
                className={`flex-1 py-1.5 text-[16px] font-medium rounded-md transition-all tracking-wider ${
                  wordsPerFrame === "multiword"
                    ? "bg-black sm:bg-white text-blue-500 sm:text-[#757575] ring-2 ring-blue-600 font-semibold shadow-sm"
                    : "text-gray-400 font-semibold"
                }`}
              >
                Multiword
              </button>
            </div>
          </div>

          {captions && captions.length > 0 ? (
            captions.map((caption, index) => {
              // Include captionVersion in key to force remount on emoji toggle
              const captionText = (
                caption.text ||
                caption.value ||
                ""
              ).toString();
              const keyString = `${captionVersion}-${index}-${captionText.substring(0, 50)}`;
              return (
                <VideoCaptionComponents
                  key={keyString}
                  indexValue={index}
                  setCurrentCaption={setCurrentCaption}
                  current={currentCaption}
                  item={caption}
                  updateCaptionValue={(newValue) => {
                    handleEdit(index, newValue, "text");
                  }}
                  updateCaptionSound={updateCaptionSound}
                  currentTime={currentTime}
                  captions={captions}
                />
              );
            })
          ) : (
            <div className="text-sm text-gray-500">No captions available</div>
          )}
        </div>
      )}
    </div>
  );
};

export default CaptionContent;
