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
    <div className="mt-5 rounded-xl max-h-full overflow-y-auto scrollbar-hidden">
      {videoOptionSession === "Style" ? (
        <VideoStyleComponent
          handleFontClick={handleFontClick}
          handleClickd={handleClickd}
          handleColorChange={handleColorChange}
        />
      ) : (
        <div className="">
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
      <style jsx>{`
        .scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hidden {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default CaptionContent;
