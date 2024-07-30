import React, { useState, useRef,useEffect } from "react";
import { BiPencil } from "react-icons/bi";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";
import addIcon from "../../../assets/icon/add.png";
import editIcon from "../../../assets/icon/edit2.png";
import emojiicon from "../../../assets/icon/emoji1.png";
import Image from "next/image";
import { useVideoTime } from "../../upload-video/VideoTimeContext";

const VideoCaptionComponents = ({
  indexValue,
  setCurrentCaption,
  current,
  item,
  updateCaptionValue,
  addCaption,
  deleteCaption,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.value);
  const inputRef = useRef(null);
  const { currentTime } = useVideoTime();
  const containerRef = useRef(null);
  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    // updateCaptionValue(editedValue);
    setEditMode(false);
  };

  const handleClick = () => {
    // Focus the hidden input to open the emoji keypad
    inputRef.current.focus();
    setEditMode(true);
  };

  const handleChangeCurrent = () => {
    setCurrentCaption(indexValue);
  };
  function convertTimeFormat(time) {
    const [hours, minutes, seconds] = time.split(":");
    const [sec] = seconds.split(",");
    const totalMinutes = parseInt(hours) * 60 + parseInt(minutes);
    const formattedSeconds = parseInt(sec);
    return `${String(totalMinutes).padStart(2, "0")}:${String(
      formattedSeconds
    ).padStart(2, "0")}`;
  }
  const timeStartFormatted = convertTimeFormat(item.timeStart);
  const timeEndFormatted = convertTimeFormat(item.timeEnd);
  // currentTime >= timeStartFormatted && currentTime <= timeEndFormatted"
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      if (
        currentTime >= timeStartFormatted &&
        currentTime <= timeEndFormatted
      ) {
        container.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [currentTime, timeStartFormatted, timeEndFormatted]);
  
  return (
    <div
      ref={containerRef} // Attach the ref here
      onClick={handleChangeCurrent}
      className={`flex flex-col justify-between gap-2 border border-stone-200 rounded-md py-3 px-3 cursor-pointer hover:bg-stone-200 duration-300 ${
        current === indexValue ||
        (currentTime >= timeStartFormatted && currentTime <= timeEndFormatted)
          ? "bg-stone-300"
          : "bg-white"
      } mb-4`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`px-3 pt-1.5 pb-0.5 font-semibold  duration-300 ${
            current === indexValue
              ? "bg-stone-900 text-stone-50"
              : "bg-stone-100 text-stone-800"
          } rounded-full`}
        >
          {timeStartFormatted} - {timeEndFormatted}
        </div>
        <div className="flex items-center gap-1">
          <span
            className={` hover:bg-white duration-300 ${
              current === indexValue ? "bg-white" : "bg-stone-100"
            } p-1.5 rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {/* <BiPencil /> */}
            <Image className="w-5" src={editIcon} alt="edit" />
          </span>
          <span
            className={` hover:bg-white duration-300 ${
              current === indexValue ? "bg-white" : "bg-stone-100"
            } p-1.5 rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleClick}
          >
            <Image className="w-5" src={emojiicon} alt="delete" />
            {/* <RiDeleteBin5Fill /> */}
          </span>
          <input
            ref={inputRef}
            type="text"
            style={{
              position: "absolute",
              opacity: 0,
              height: 0,
              width: 0,
              zIndex: -1,
            }}
          />
        </div>
      </div>
      <div className="w-full">
        {editMode ? (
          <input
            type="text"
            value={editedValue}
            onChange={(e) => setEditedValue(e.target.value)}
            className="w-full text-stone-800 font-semibold py-1 px-2 rounded"
          />
        ) : (
          <span className="text-stone-800 font-semibold">{item.value}</span>
        )}
      </div>
    </div>
  );
};

export default VideoCaptionComponents;
