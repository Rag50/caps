import React from "react";
import VideoStyleComponent from "./videoStyle";
import VideoCaptionComponents from "./VideoCaptionComponents";
import SidebarControls from "./SidebarControls";
import Image from "next/image";
import { useCurrentPlayerFrame } from "../../hooks/useCurrentPlayerFrame";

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
}) => {
  const frame = useCurrentPlayerFrame(playerRef);
  const fps = 30;
  const currentTime = frame / fps;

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
      <SidebarControls
        yPosition={yPosition}
        setYPosition={setYPosition}
        fontSize={fontSize}
        setFontSize={setFontSize}
        handleClickd={handleClickd}
      />
      {videoOptionSession === "Style" ? (
        <VideoStyleComponent
          handleFontClick={handleFontClick}
          handleClickd={handleClickd}
          handleColorChange={handleColorChange}
          selectedStyle={selectedStyle}
        />
      ) : (
        <div className="overflow-y-auto px-2 py-2">
          {captions && captions.length > 0 ? (
            captions.map((caption, index) => {
              // Include captionVersion in key to force remount on emoji toggle
              const captionText = (caption.text || caption.value || '').toString();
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
