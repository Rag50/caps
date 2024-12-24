import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

import editIcon from "../../assets/icon/edit3.png";

import editHower from "../../assets/icon/edithover.png";
import editemojiHower from "../../assets/icon/editemojiHover.png";
import editDark from "../../assets/icon/editdark.svg";
import emojiDark from "../../assets/icon/emojidark.svg";
import editHoverDark from "../../assets/icon/edithoverdark.svg";
import emojiHoverDark from "../../assets/icon/emojihoverdark.svg";
import soundvectorHover from "../../assets/icon/soundHover.svg";
import soundvector from "../../assets/icon/sound.svg";
import Picker from "emoji-picker-react";
import { IoClose } from "react-icons/io5";
import ReactDOM from "react-dom";
import { useIsMobile } from "@/hooks/useMediaQuery";
// Popup component that uses ReactDOM.createPortal
const emojiicon =
  "https://capsaistore.blob.core.windows.net/capsaiassets/icons/emojiicon.svg";
const emojiHover =
  "https://capsaistore.blob.core.windows.net/capsaiassets/icons/emojiHover.svg";
const EmojiPickerPopup = ({ position, onClose, onEmojiClick }) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const popupStyle = {
    position: "absolute",
    top: `${position.top}px`,
    left: `${position.left}px`,
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#333333" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    padding: "25px",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw",
  };

  const closeButtonStyle = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "22px",
    color: `${theme === "dark" ? "#F4F1F1FF" : "#0C0B0BFF"}`,
  };

  return ReactDOM.createPortal(
    <div style={{ ...popupStyle }}>
      <button onClick={onClose} style={closeButtonStyle}>
        <IoClose />
      </button>
      <Picker
        onEmojiClick={onEmojiClick}
        height={isMobile ? 350 : 450}
        width={isMobile ? 250 : 350}
        searchDisabled={true}
        emojiStyle="Apple"
        theme={theme === "dark" ? "dark" : "light"}
      />
    </div>,
    document.body // Render in body to avoid DOM hierarchy issues
  );
};
const sounds = [
  { name: "Click", emoji: "🔘" },
  { name: "Whoosh", emoji: "🎏" },
  { name: "Ding", emoji: "🔔" },
  { name: "Short Riser", emoji: "🛠" },
  { name: "Money", emoji: "💰" },
  { name: "Pop", emoji: "💬" },
  { name: "DeepWhoosh", emoji: "🌊" },
  { name: "Grand Hit", emoji: "💥" },
  { name: "Staple", emoji: "🖇" },
  { name: "Typing", emoji: "💻" },
];
const SoundPicker = ({ position, onClose, onSoundClick }) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();

  const popupStyle = {
    position: "absolute",
    top: `${position.top}px`,
    left: `${position.left}px`,
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#333333" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw",
  };

  const closeButtonStyle = {
    position: "absolute",
    top: "0px",
    right: "0px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    fontSize: "22px",
    color: `${theme === "dark" ? "#F4F1F1FF" : "#0C0B0BFF"}`,
  };
  return ReactDOM.createPortal(
    <div style={{ ...popupStyle }}>
      <div className="">
        <button onClick={onClose} style={closeButtonStyle} className="">
          <IoClose />
        </button>
        <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md p-3">
          <div className="grid grid-cols-2 gap-0 text-center">
            {sounds.map((sound, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-2 text-sm font-semibold border border-gray-200 text-[#0E0E0E] cursor-pointer"
                onClick={() => onSoundClick(sound.name)}
              >
                {sound.emoji} {sound.name}
              </div>
            ))}
          </div>
          <button
            className="mt-3 w-full flex items-center justify-center p-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
            onClick={() => onSoundClick("")}
          >
            <span className="mr-2">🗑</span> Remove sound
          </button>
        </div>
      </div>
    </div>,
    document.body // Render in body to avoid DOM hierarchy issues
  );
};

const VideoCaptionComponents = ({
  indexValue,
  setCurrentCaption,
  current,
  item,
  updateCaptionValue,
  updateCaptionSound,
  currentTime,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.value);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSoundPicker, setShowSoundPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [selectedSound, setSelectedSound] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Function to convert time format (provided earlier)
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

  // Scroll into view when active
  useEffect(() => {
    if (isActive && containerRef.current) {
      containerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [isActive]);

  // Edit and Save handlers
  const handleEditClick = () => setEditMode(true);
  const handleSaveClick = () => {
    updateCaptionValue(editedValue);
    setEditMode(false);
  };

  const saveEdit = (e) => {
    const newValue = e.target.value;
    setEditedValue(newValue);
    updateCaptionValue(newValue);
  };

  // Function to handle emoji click
  const onEmojiClick = (emojiObject) => {
    const newValue = editedValue + emojiObject.emoji;
    setEditedValue(newValue);
    updateCaptionValue(newValue);
    setShowEmojiPicker(false);
  };
  const onSoundClick = (sound) => {
    console.log("timeStart", timeStart);
    const selectedEmoji = sounds.find((s) => s.name === sound)?.emoji || null; // Find the emoji for the selected sound
    setSelectedSound(selectedEmoji);
    updateCaptionSound(timeStart, sound); // Update sound for the caption
    setShowSoundPicker(false);
  };
  const toggleEmojiPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY + 10, // Add some margin below the button
      left: rect.left + window.scrollX - 350, // Adjust alignment
    });
    setShowEmojiPicker(!showEmojiPicker);
  };

  const toggleSoundPicker = (event) => {
    if (showSoundPicker) {
      setShowSoundPicker(false);
    } else {
      const rect = event.target.getBoundingClientRect();
      setPickerPosition({
        top: rect.bottom + window.scrollY + 10, // Add some margin below the button
        left: rect.left + window.scrollX - 250, // Adjust alignment
      });
      setShowSoundPicker(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setCurrentCaption(indexValue)}
      className={`flex flex-col justify-between md:gap-2 gap-[2px] rounded-md md:p-3 p-[10px] border-[#F7F7F7] cursor-pointer border ${
        isActive || isHovered || current === indexValue
          ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
          : "bg-white"
      } md:mb-3 mb-[10px]`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`md:px-3 md:py-1 py-1 px-[5px]  font-medium  rounded-[4px] ${
            isActive || isHovered || current === indexValue
              ? "bg-[#ffffff] text-black"
              : "bg-[#B0B0B01A] text-[#B0B0B0]"
          }`}
          style={{ fontSize: "12px" }}
        >
          {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
        </div>

        <div className="flex items-center gap-1">
          {/* <span
            className="dark:hover:bg-black hover:bg-white duration-300 rounded text-stone-800 cursor-pointer"
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {current === indexValue
              ? renderImage({ dark: editHoverDark, light: editHower }, editIcon)
              : renderImage({ dark: editDark, light: editIcon }, editIcon)}
          </span> */}
          <span
            className={`  duration-300 rounded p-1 text-stone-800 cursor-pointer  ${
              isActive || isHovered || current === indexValue
                ? "bg-[#ffffff] "
                : "bg-[#B0B0B01A] "
            }`}
            onClick={toggleSoundPicker}
          >
            {selectedSound ? (
              <span className="text-lg">{selectedSound}</span> // Display the emoji
            ) : current === indexValue ? (
              renderImage(
                { dark: soundvectorHover, light: soundvectorHover },
                true
              )
            ) : (
              renderImage({ dark: soundvector, light: soundvector }, true)
            )}
          </span>
          <span
            className={`  duration-300 rounded  text-stone-800 cursor-pointer  ${
              isActive || isHovered || current === indexValue
                ? "bg-[#ffffff] text-black"
                : "bg-[#B0B0B01A]"
            }`}
            onClick={toggleEmojiPicker}
          >
            {current === indexValue
              ? renderImage({ dark: emojiHover, light: emojiHover }, false)
              : renderImage({ dark: emojiicon, light: emojiicon }, false)}
          </span>
        </div>
      </div>

      <div className="w-full">
        {editMode ? (
          <input
            type="text"
            value={editedValue}
            onChange={saveEdit}
            className="w-full text-stone-800 dark:text-[#F7F7F7] font-semibold py-1"
            maxLength={25}
          />
        ) : (
          <span
            className="text-stone-800 dark:text-[#F7F7F7] font-semibold"
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {editedValue}
          </span>
        )}
      </div>

      {showEmojiPicker && (
        <EmojiPickerPopup
          position={pickerPosition}
          onClose={() => setShowEmojiPicker(false)}
          onEmojiClick={onEmojiClick}
        />
      )}
      {showSoundPicker && (
        <SoundPicker
          position={pickerPosition} // Pass the dynamic position
          onClose={() => setShowSoundPicker(false)}
          onSoundClick={onSoundClick}
        />
      )}
    </div>
  );
};
const renderImage = (images, issound) => {
  const { theme } = useTheme();
  return (
    <Image
      className={`${issound ? "w-6 h-6" : "w-8 h-8 p-1"} `}
      src={theme === "dark" ? images.dark : images.light}
      alt="edit capsai"
      width={20}
      height={20}
    />
  );
};

export default VideoCaptionComponents;
