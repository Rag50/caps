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
    <div className="max-h-full  mt-5 overflow-y-auto rounded-t-xl scrollbar-hidden">
      {videoOptionSession === "Style" ? (
        <VideoStyleComponent
          handleFontClick={handleFontClick}
          handleClickd={handleClickd}
          handleColorChange={handleColorChange}
        />
      ) : (
        <div className="overflow-y-auto p-3">
          {captions && captions.length > 0 ? (
            captions.map((caption, index) => (
              <VideoCaptionComponents
                key={index}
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
            ))
          ) : (
            <div className="text-sm text-gray-500">No captions available</div>
          )}
        </div>
      )}
    </div>
  );
};

export default CaptionContent;
