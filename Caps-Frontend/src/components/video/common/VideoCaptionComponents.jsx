import React, { useState, useRef, useEffect } from "react";
import { BiPencil } from "react-icons/bi";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";
import addIcon from "../../../assets/icon/add.png";
import editIcon from "../../../assets/icon/edit3.png";
import emojiicon from "../../../assets/icon/editemoji.png";
import editHower from "../../../assets/icon/edithover.png";
import editemojiHower from "../../../assets/icon/editemojiHover.png";
import Image from "next/image";

const VideoCaptionComponents = ({
  indexValue,
  setCurrentCaption,
  current,
  item,
  updateCaptionValue,
  addCaption,
  deleteCaption,
  currentTime,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.value);
  const inputRef = useRef(null);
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
    const [sec, ms] = seconds.split(",");
    return (
      parseFloat(hours) * 3600 +
      parseFloat(minutes) * 60 +
      parseFloat(sec) +
      parseFloat(ms) / 1000
    );
  }

  const timeStart = convertTimeFormat(item.timeStart);
  const timeEnd = convertTimeFormat(item.timeEnd);

  const isActive = currentTime >= timeStart && currentTime <= timeEnd;

  useEffect(() => {
    if (isActive && containerRef.current) {
      containerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      onClick={handleChangeCurrent}
      className={`flex flex-col justify-between gap-2 border border-stone-200 rounded-md py-3 px-3 cursor-pointer hover:bg-stone-200 duration-300 ${
        isActive
          ? "bg-[#F0F0F0]"
          : current === indexValue
          ? "bg-[#F0F0F0]"
          : "bg-white"
      } mb-3`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`px-3 pt-1 pb-1 font-medium  duration-300  ${
            isActive
              ? "bg-white"
              : current === indexValue
              ? "bg-white text-[#757575]"
              : "bg-[#F5F5F5] text-[#757575]"
          } rounded-full`}
          style={{ fontSize: "12px" }}
        >
          {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
        </div>
        <div className="flex items-center gap-1">
          <span
            className={` hover:bg-white duration-300 
            rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {current === indexValue ? (
              <Image className="w-8" src={editHower} alt="edit" />
            ) : (
              <Image className="w-8" src={editIcon} alt="edit" />
            )}
          </span>
          <span
            className={` hover:bg-white duration-300      
              rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleClick}
          >
            {current === indexValue ? (
              <Image className="w-8" src={editemojiHower} alt="edit" />
            ) : (
              <Image className="w-8" src={emojiicon} alt="edit" />
            )}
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
          <span className="text-stone-800 px-3 font-semibold">
            {item.value}
          </span>
        )}
      </div>
    </div>
  );
};

export default VideoCaptionComponents;
