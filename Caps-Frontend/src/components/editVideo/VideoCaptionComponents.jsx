import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

import editIcon from "../../assets/icon/edit3.png";
import emojiicon from "../../assets/icon/editemoji.png";
import editHower from "../../assets/icon/edithover.png";
import editemojiHower from "../../assets/icon/editemojiHover.png";
import editDark from "../../assets/icon/editdark.svg";
import emojiDark from "../../assets/icon/emojidark.svg";
import editHoverDark from "../../assets/icon/edithoverdark.svg";
import emojiHoverDark from "../../assets/icon/emojihoverdark.svg";
import { isMobile } from "react-device-detect";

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
  const { theme } = useTheme();
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.value);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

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
  console.log(currentTime)
  const isActive = currentTime >= timeStart && currentTime <= timeEnd;

  console.log("isActive", isActive);
  useEffect(() => {
    if (isActive && containerRef.current) {
      containerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isActive]);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = () => {
    console.log("editedValue", editedValue);
    updateCaptionValue(editedValue); // Call this function to save the edited value
    setEditMode(false);
  };

  const saveEdit = (e) => {
    setEditedValue(e.target.value);
    console.log("editedValue", editedValue);
    updateCaptionValue(editedValue);
  };

  const handleClick = () => {
    inputRef.current.focus();
    setEditMode(true);
  };

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Function to focus on the input and trigger the emoji keyboard on mobile
  const openEmojiKeyboard = () => {
    if (isMobile) {
      inputRef.current.focus();
    } else {
      setShowEmojiPicker(true);
    }
  };

  // Function to handle emoji selection (for desktop)
  const onEmojiClick = (emoji) => {
    console.log("Selected emoji:", emoji);
    setShowEmojiPicker(false);
  }

  return (
    <div
      ref={containerRef}
      onClick={handleChangeCurrent}
      className={`flex flex-col justify-between gap-2 border border-stone-200 dark:border-[#44475AB2] rounded-md py-3 px-3 cursor-pointer hover:bg-stone-200 duration-300 ${isActive
        ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
        : current === indexValue
          ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
          : "bg-white dark:bg-transparent"
        } mb-3`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`px-3 pt-1 pb-1 font-medium  duration-300  ${isActive
            ? "bg-white dark:bg-black text-[#757575]"
            : current === indexValue
              ? "bg-white dark:bg-black text-[#757575]"
              : "bg-[#F5F5F5] dark:bg-black text-[#757575]"
            } rounded-full`}
          style={{ fontSize: "12px" }}
        >
          {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
        </div>
        <div className="flex items-center gap-1">
          {/* <span
            className={` hover:bg-white duration-300 
            rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {current === indexValue ? (
              <Image
                className="w-8"
                src={theme === "dark" ? editHoverDark : editHower}
                alt="edit"
              />
            ) : (
              <Image
                className="w-8"
                src={theme === "dark" ? editDark : editIcon}
                alt="edit"
              />
            )}
          </span>
          <span
            className={` hover:bg-white duration-300      
              rounded text-stone-800 cursor-pointer`}
            onClick={editMode ? handleSaveClick : handleClick}
          >
            {current === indexValue ? (
              <Image
                className="w-8"
                src={theme === "dark" ? emojiHoverDark : editemojiHower}
                alt="edit"
              />
            ) : (
              <Image
                className="w-8"
                src={theme === "dark" ? emojiDark : emojiicon}
                alt="edit"
              />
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
          /> */}
          <button onClick={openEmojiKeyboard}>Open Emoji Keyboard</button>

          {/* Hidden input field for mobile */}
          <input
            ref={inputRef}
            style={{ opacity: 0, position: "absolute", zIndex: -1 }}
            inputMode="text"
            aria-label="emoji input"
          />

          {/* Custom emoji picker for desktop */}
          {showEmojiPicker && (
            <div>
              <p>Select an Emoji:</p>
              <button onClick={() => onEmojiClick("😊")}>😊</button>
              <button onClick={() => onEmojiClick("😂")}>😂</button>
              <button onClick={() => onEmojiClick("👍")}>👍</button>
              {/* Add more emojis as needed */}
            </div>
          )}
        </div>
      </div>
      <div className="w-full">
        {/* <input
          type="text"
          value={editedValue}
          onChange={saveEdit}
          className="w-full text-stone-800 font-semibold py-1 px-2 rounded"
        /> */}
        {editMode ? (
          <input
            type="text"
            value={editedValue}
            onChange={saveEdit}
            className="w-full text-stone-800 font-semibold py-1 px-2 rounded"
          />
        ) : (
          <span className="text-stone-800 dark:text-[#F7F7F7] px-3 font-semibold">
            {editedValue}
          </span>
        )}
      </div>
    </div>
  );
};

export default VideoCaptionComponents;
