import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";
import soundvectorHover from "../../assets/icon/soundHover.svg";
import soundvector from "../../assets/icon/sound.svg";
import Picker from "emoji-picker-react";
import { IoClose } from "react-icons/io5";
import ReactDOM from "react-dom";
import { useIsMobile } from "@/hooks/useMediaQuery";
// Popup component that uses ReactDOM.createPortal
const emojiicon = "https://cdn.capsai.co/icons/emojiicon.svg";
const emojiHover = "https://cdn.capsai.co/icons/emojiHover.svg";
const EmojiPickerPopup = ({ position, onClose, onEmojiClick }) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const popupStyle = {
    position: "absolute",
    top: isMobile ? `30%` : `250px`,
    left: isMobile ? `50px` : `250px`,
    zIndex: 80,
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
        <div className="max-w-sm p-3 mx-auto bg-white rounded-lg shadow-md">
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
            className="flex items-center justify-center w-full p-2 mt-3 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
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
  captions,
}) => {
  // console.log("VideoCaptionComponents props:", {
  //   indexValue,
  //   setCurrentCaption,
  //   current,
  //   item,
  //   updateCaptionValue,
  //   updateCaptionSound,
  //   currentTime,
  //   captions,
  // });
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(item.text || item.value);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSoundPicker, setShowSoundPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const [selectedSound, setSelectedSound] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Sync editedValue with item prop when it changes (for emoji toggle)
  // Force update by using the entire item object as dependency
  useEffect(() => {
    const newValue = item.text || item.value || "";
    setEditedValue(newValue);
  }, [item, item.text, item.value]);

  // Function to convert time format (provided earlier)
  function convertTimeFormat(time) {
    if (!time || typeof time !== "string") return 0; // Handle undefined/invalid time values

    try {
      const timeParts = time.split(":");
      if (timeParts.length !== 3) return 0; // Invalid format

      const [hours, minutes, seconds] = timeParts;
      if (!seconds) return 0; // No seconds part

      const secondsParts = seconds.split(",");
      if (secondsParts.length !== 2) return 0; // Invalid seconds format

      const [sec, ms] = secondsParts;

      return (
        parseFloat(hours || 0) * 3600 +
        parseFloat(minutes || 0) * 60 +
        parseFloat(sec || 0) +
        parseFloat(ms || 0) / 1000
      );
    } catch (error) {
      console.error("Error parsing time format:", time, error);
      return 0;
    }
  }

  // Use the correct property names from srt-parser-2, with fallbacks
  // If startSeconds/endSeconds exist as numbers, use them directly
  // Otherwise, parse from startTime/endTime strings
  const timeStart =
    typeof item.startSeconds === "number"
      ? item.startSeconds
      : convertTimeFormat(item.startTime);
  const timeEnd =
    typeof item.endSeconds === "number"
      ? item.endSeconds
      : convertTimeFormat(item.endTime);
  const isActive = currentTime >= timeStart && currentTime <= timeEnd;

  // Scroll into view when active
  useEffect(() => {
    if (isActive && containerRef.current) {
      // Find the scrollable parent container
      const scrollableParent = containerRef.current.closest(
        '.overflow-y-auto, .overflow-auto, [style*="overflow-y"]'
      );

      if (scrollableParent) {
        // Get element position relative to scrollable parent
        const elementRect = containerRef.current.getBoundingClientRect();
        const parentRect = scrollableParent.getBoundingClientRect();
        const relativeTop =
          elementRect.top - parentRect.top + scrollableParent.scrollTop;

        // Scroll to center the element
        scrollableParent.scrollTo({
          top: relativeTop - parentRect.height / 2 + elementRect.height / 2,
          behavior: "smooth",
        });
      } else {
        // Fallback to default scrollIntoView
        containerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }, [isActive]);

  // Edit and Save handlers
  const handleEditClick = () => {
    setEditMode(true);
    // Focus the input after a short delay to ensure it's rendered
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  };

  const handleSaveClick = () => {
    updateCaptionValue(editedValue);
    setEditMode(false);
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setEditedValue(newValue);
  };

  const handleBlur = () => {
    updateCaptionValue(editedValue);
    setEditMode(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      updateCaptionValue(editedValue);
      setEditMode(false);
    } else if (e.key === "Escape") {
      setEditedValue(item.text || item.value); // Reset to original
      setEditMode(false);
    }
  };

  // Function to handle emoji click
  const onEmojiClick = (emojiObject) => {
    const newValue = editedValue + emojiObject.emoji;
    setEditedValue(newValue);
    updateCaptionValue(newValue);
    setShowEmojiPicker(false);
  };
  const onSoundClick = (sound) => {
    // console.log("timeStart", timeStart);
    const selectedEmoji = sounds.find((s) => s.name === sound)?.emoji || null; // Find the emoji for the selected sound
    setSelectedSound(selectedEmoji);

    // Ensure timeStart is a valid number before using it
    if (typeof timeStart === "number" && !isNaN(timeStart)) {
      updateCaptionSound(timeStart, sound); // Update sound for the caption
    } else {
      console.warn("Invalid timeStart value:", timeStart);
    }

    setShowSoundPicker(false);
  };
  const toggleEmojiPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    const screenHeight = window.height;
    const screenWidth = window.width;
    setPickerPosition({
      top: rect.bottom + window.scrollY + 10, // Add some margin below the button
      left: rect.left + window.scrollX - 350, // Adjust alignment
    });
    // console.log("pickerPosition", pickerPosition);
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
      className={`flex flex-col justify-between md:gap-2 gap-[2px] rounded-md md:p-3 p-[10px] cursor-pointer border transition-all duration-200 ${
        isActive
          ? "bg-[#27272A] sm:bg-[#F0F0F0] dark:bg-[#27272A] border-[#262729] shadow-lg ring-2 ring-blue-600"
          : isHovered || current === indexValue
          ? "bg-[#27272A] sm:bg-[#F0F0F0] dark:bg-[#27272A] border-[#262729] sm:border-none"
          : "bg-[black] sm:bg-white dark:bg-black border-[#27272A] sm:border-gray-200"
      } md:mb-3 mb-[10px]`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`md:px-3 md:py-1 py-1 px-3 font-medium rounded-[4px] ${
            isActive || isHovered || current === indexValue
              ? "bg-black sm:bg-white dark:bg-black dark:text-white text-[#B0B0B0] sm:text-black"
              : "bg-[#B0B0B01A] text-[#B0B0B0]"
          }`}
          style={{ fontSize: "12px" }}
        >
          {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
        </div>

        <div className="flex items-center gap-1">
          <span
            className={`rounded cursor-pointer  ${
              isActive || isHovered || current === indexValue
                ? "bg-black sm:bg-white dark:bg-black text-blue-600"
                : "bg-[#B0B0B01A] dark:bg-[#27272A]"
            }`}
            onClick={toggleEmojiPicker}
          >
            {current === indexValue
              ? renderImage(emojiHover)
              : renderImage(emojiicon)}
          </span>
        </div>
      </div>

            <div 
        className="w-full cursor-text"
        onClick={() => {
          // Only trigger if not already editing.
          if (!editMode) handleEditClick(); 
        }}
      >
          {editMode ? (
            <input
              ref={inputRef}
              type="text"
              value={editedValue}
              onChange={handleInputChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className="w-full font-semibold py-1 bg-transparent border-b-2 border-blue-500 outline-none"
              maxLength={25}
              // Stop click propagation so clicking inside the input doesn't re-trigger the parent click
              onClick={(e) => e.stopPropagation()} 
            />
          ) : (
            <span
              className="sm:text-black font-semibold"
            >
              {editedValue}
            </span>
          )}
      </div>

      {showEmojiPicker && (
        <div style={{ position: "absolute", bottom: "100%" }}>
          <EmojiPickerPopup
            position={pickerPosition}
            onClose={() => setShowEmojiPicker(false)}
            onEmojiClick={onEmojiClick}
          />
        </div>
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
      src={images}
      alt="edit capsai"
      width={20}
      height={20}
    />
  );
};

export default VideoCaptionComponents;
