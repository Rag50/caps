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
import soundvectorHover from "../../assets/icon/soundHover.svg";
import soundvector from "../../assets/icon/sound.svg";
import Picker from "emoji-picker-react";
import { IoClose } from "react-icons/io5";
import ReactDOM from "react-dom";
import { useIsMobile } from "@/hooks/useMediaQuery";
// Popup component that uses ReactDOM.createPortal

const EmojiPickerPopup = ({ position, onClose, onEmojiClick }) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const popupStyle = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)", // Center the picker
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#333333" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    padding: "25px",
    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw", // Ensure it doesn't overflow the screen on mobile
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

const SoundPicker = ({ onClose,onSoundClick }) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const sounds = [
    "🔘 Click",
    "🎏 Whoosh",
    "🔔 Ding",
    "🛠 Short Riser",
    "💰 Money",
    "💬 Pop",
    "🌊 Deep Whoosh",
    "💥 Grand Hit",
    "🖇 Staple",
    "💻 Typing",
  ];
  const popupStyle = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)", // Center the picker
    zIndex: 1000,
    backgroundColor: `${theme === "dark" ? "#333333" : "#ffffff"}`,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",

    borderRadius: "10px",
    width: "fit-content",
    maxWidth: "90vw", // Ensure it doesn't overflow the screen on mobile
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
      <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md p-3">
        <div className="grid grid-cols-2 gap-0 text-center">
          {sounds.map((sound, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-2 text-sm font-semibold border border-gray-200 text-[#0E0E0E]"
            >
              {sound}
            </div>
          ))}
        </div>
        <button
          className="mt-3 w-full flex items-center justify-center p-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
          onClick={onSoundClick}
        >
          <span className="mr-2">🗑</span> Remove sound
        </button>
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
  currentTime,
}) => {
  const { theme } = useTheme();
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.value);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSoundPicker, setShowSoundPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });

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
        block: "start",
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
  const onSoundClick = () => {
    setShowSoundPicker(false);
  };
  const toggleSoundPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setShowSoundPicker(!showEmojiPicker);
  };
  // Toggle the emoji picker and set its position
  const toggleEmojiPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setShowEmojiPicker(!showEmojiPicker);
  };

  return (
    <div
      ref={containerRef}
      onClick={() => setCurrentCaption(indexValue)}
      className={`flex flex-col justify-between gap-2 border border-stone-200 dark:border-[#44475AB2] rounded-md py-3 px-3 cursor-pointer hover:bg-stone-200 duration-300 ${
        isActive
          ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
          : current === indexValue
          ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
          : "bg-white dark:bg-transparent"
      } mb-3`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`px-3 pt-1 pb-1 font-medium duration-300 rounded-full ${
            isActive
              ? "bg-[#ffffff] dark:bg-[#44475AB2]"
              : "bg-[#F5F5F5] dark:bg-transparent"
          }`}
          style={{ fontSize: "12px" }}
        >
          {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
        </div>

        <div className="flex items-center gap-1">
          <span
            className="dark:hover:bg-black hover:bg-white duration-300 rounded text-stone-800 cursor-pointer"
            onClick={editMode ? handleSaveClick : handleEditClick}
          >
            {current === indexValue
              ? renderImage({ dark: editHoverDark, light: editHower }, editIcon)
              : renderImage({ dark: editDark, light: editIcon }, editIcon)}
          </span>
          <span
            className="dark:hover:bg-black bg-white duration-300 rounded text-stone-800 cursor-pointer"
            onClick={toggleSoundPicker}
          >
            {current === indexValue
              ? renderImage(
                  { dark: soundvectorHover, light: soundvectorHover },
                  soundvectorHover
                )
              : renderImage(
                  { dark: soundvector, light: soundvector },
                  soundvector
                )}
          </span>
          <span
            className="dark:hover:bg-black hover:bg-white duration-300 rounded text-stone-800 cursor-pointer"
            onClick={toggleEmojiPicker}
          >
            {current === indexValue
              ? renderImage(
                  { dark: emojiHoverDark, light: editemojiHower },
                  emojiicon
                )
              : renderImage({ dark: emojiDark, light: emojiicon }, emojiicon)}
          </span>
        </div>
      </div>

      <div className="w-full">
        {editMode ? (
          <input
            type="text"
            value={editedValue}
            onChange={saveEdit}
            className="w-full text-stone-800 dark:text-[#F7F7F7] font-semibold py-1 px-2 rounded"
            maxLength={25}
          />
        ) : (
          <span className="text-stone-800 dark:text-[#F7F7F7] px-3 font-semibold">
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
        <SoundPicker onClose={() => setShowSoundPicker(false)} onSoundClick={onSoundClick} />
      )}
    </div>
  );
};
const renderImage = (images, fallbackImage) => {
  const { theme } = useTheme();
  return (
    <Image
      className="w-8 h-8"
      src={theme === "dark" ? images.dark : images.light}
      alt="edit"
    />
  );
};

export default VideoCaptionComponents;
