import React from "react";
import VideoStyleComponent from "./videoStyle";
import VideoCaptionComponents from "./VideoCaptionComponents";
import Image from "next/image";

const CaptionContent = ({
  videoOptionSession,
  handleFontClick,
  handleClickd,
  handleColorChange,
  captions,
  setCurrentCaption,
  currentCaption,
  handleEdit,
  currentTime,
  updateCaptionSound,
}) => {
  return (
    <div className="max-h-full mt-5 overflow-y-auto rounded-t-xl scrollbar-hidden">
      {videoOptionSession === "Style" ? (
        <VideoStyleComponent
          handleFontClick={handleFontClick}
          handleClickd={handleClickd}
          handleColorChange={handleColorChange}
        />
      ) : (
        <div className="overflow-y-auto">
          {captions?.map((caption, index) => (
            <VideoCaptionComponents
              key={index}
              indexValue={index}
              setCurrentCaption={setCurrentCaption}
              current={currentCaption}
              item={caption}
              updateCaptionValue={(newValue) => {
                handleEdit(index, newValue, "text");
              }}
              currentTime={currentTime}
              updateCaptionSound={updateCaptionSound}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CaptionContent;
