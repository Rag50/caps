import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import EmojiPicker from "emoji-picker-react";
import { IoClose } from "react-icons/io5";
import ReactDOM from "react-dom";
import { useIsMobile } from "@/hooks/useMediaQuery";
import editIcon from "../../assets/icon/edit3.png";
import emojiicon from "../../assets/icon/editemoji.png";
import editHower from "../../assets/icon/edithover.png";
import editemojiHower from "../../assets/icon/editemojiHover.png";
import editDark from "../../assets/icon/editdark.svg";
import emojiDark from "../../assets/icon/emojidark.svg";
import editHoverDark from "../../assets/icon/edithoverdark.svg";
import emojiHoverDark from "../../assets/icon/emojihoverdark.svg";
import { Slider } from "@nextui-org/react";
// EmojiPickerPopup component (unchanged)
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
      <EmojiPicker
        onEmojiClick={onEmojiClick}
        height={isMobile ? 350 : 450}
        width={isMobile ? 250 : 350}
        searchDisabled={true}
        emojiStyle="Apple"
        theme={theme === "dark" ? "dark" : "light"}
      />
    </div>,
    document.body
  );
};

const CaptionCard = ({
  caption,
  index,
  currentIndex,
  setCurrentCaption,
  updateCaptionValue,
  currentTime,
  theme,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [editedValue, setEditedValue] = useState(caption.value);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });

  const timeStart = convertTimeFormat(caption.timeStart);
  const timeEnd = convertTimeFormat(caption.timeEnd);
  const isActive = currentTime >= timeStart && currentTime <= timeEnd;

  const handleEditClick = () => setEditMode(true);
  const handleSaveClick = () => {
    updateCaptionValue(index, editedValue);
    setEditMode(false);
  };

  const saveEdit = (e) => {
    const newValue = e.target.value;
    setEditedValue(newValue);
    updateCaptionValue(index, newValue);
  };

  const onEmojiClick = (emojiObject) => {
    console.log("sdasas")
    const newValue = editedValue + emojiObject.emoji;
    setEditedValue(newValue);
    updateCaptionValue(index, newValue);
    setShowEmojiPicker(false);
  };

  const toggleEmojiPicker = (event) => {
    const rect = event.target.getBoundingClientRect();
    setPickerPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setShowEmojiPicker(!showEmojiPicker);
  };

  return (
    <div className="bg-white p-1 rounded-[18px]">
      <div
        className={`w-full bg-[#EAEAEA] dark:bg-transparent border border-stone-200 dark:border-[#44475AB2] rounded-[18px] p-[14px]                                  ]  ${
          isActive ? " dark:bg-[#44475AB2] " : ""
        }`}
        // onClick={onClick}
      >
        <div className="flex items-center justify-between mb-1/2">
          <div className="text-xs font-medium bg-white p-1  rounded-[18px]">
            {parseFloat(timeStart).toFixed(2)}s -{" "}
            {parseFloat(timeEnd).toFixed(2)}s
          </div>
          <div className="flex items-center gap-1">
            <span
              className="cursor-pointer"
              onClick={editMode ? handleSaveClick : handleEditClick}
            >
              {renderImage({ dark: editHoverDark, light: editHower }, editIcon)}
            </span>
            <span className="cursor-pointer" onClick={toggleEmojiPicker}>
              {renderImage(
                { dark: emojiHoverDark, light: editemojiHower },
                emojiicon
              )}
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
            <span className="text-stone-800 dark:text-[#F7F7F7] font-semibold">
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
      </div>
    </div>
  );
};

const CaptionStack = ({
  captions,
  currentCaptionIndex,
  setCurrentCaption,
  updateCaptionValue,
  currentTime,
}) => {
  const [visibleCaptions, setVisibleCaptions] = useState([]);
  const [direction, setDirection] = useState(0);
  const [card, setcard] = useState(currentTime);
  const controls = useAnimation();

  const updateVisibleCaptions = useCallback(
    (newCurrentIndex) => {
      const start = Math.max(0, newCurrentIndex - 2);
      const end = Math.min(captions.length, newCurrentIndex + 3);
      const newVisibleCaptions = captions.slice(start, end);

      setVisibleCaptions((prevVisibleCaptions) => {
        const newDirection =
          newVisibleCaptions[0]?.id === prevVisibleCaptions[0]?.id
            ? 0
            : newVisibleCaptions[0]?.id > prevVisibleCaptions[0]?.id
            ? 1
            : -1;
        setDirection(newDirection);
        return newVisibleCaptions;
      });
    },
    [captions]
  );

  useEffect(() => {
    const newCurrentIndex = captions.findIndex((caption) => {
      const timeStart = convertTimeFormat(caption.timeStart);
      const timeEnd = convertTimeFormat(caption.timeEnd);
      return currentTime >= timeStart && currentTime <= timeEnd;
    });

    if (newCurrentIndex !== -1 && newCurrentIndex !== currentCaptionIndex) {
      setCurrentCaption(newCurrentIndex);
      updateVisibleCaptions(newCurrentIndex);
    }
  }, [
    captions,
    currentCaptionIndex,
    currentTime,
    setCurrentCaption,
    updateVisibleCaptions,
  ]); 
  
  const handleDragEnd = (event, info) => {
    const dragDirection = info.offset.y > 0 ? -1 : 1; 
    const newIndex = currentCaptionIndex + dragDirection;
    if (newIndex >= 0 && newIndex < captions.length) {
      
      updateVisibleCaptions(newIndex);
      controls.start({
        y: 0, // Reset the drag position
        transition: { duration: 0.03 },
      });
    }
    console.log(newIndex)
  };

  const getCardVariants = (index) => {
    const middleIndex = 2; // Assuming the middle card is at index 2 in the visibleCaptions array
    return {
      enter: (direction) => ({
        y: direction > 0 ? 40 : -40,
        scale: 0.8,
        opacity: 0,
      }),
      center: {
        y: (index - middleIndex) * 30,
        scale: 1 - Math.abs(index - middleIndex) * 0.05,
        opacity: index === middleIndex ? 1 : 0.5, // Higher opacity for the middle card
        zIndex: 5 - Math.abs(index - middleIndex),
      },
      exit: (direction) => ({
        y: direction < 0 ? 80 : -80,
        scale: 0.8,
        opacity: 0,
      }),
    };
  };

  // const handleSliderChange = (event) => {
  //   const newIndex = Math.floor((event.target.value / 100) * captions.length);
  //   console.log(newIndex)
  //   setCurrentCaption(newIndex);
  //   updateVisibleCaptions(newIndex);
  // };
  // const handleSliderChange = (value) => {
  //   const newIndex = Math.floor((value / 100) * captions.length);

  //   // Update the current caption and ensure the visible captions are in sync

  //   updateVisibleCaptions(newIndex);
  // };

  return (
    <div className="h-[150px] w-full flex flex-row  items-center justify-between p-1">
      <div className="relative h-[150px] w-[320px] flex flex-row items-center justify-between overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          {visibleCaptions.map((caption, index) => (
            <motion.div
               key={caption.id}
              custom={direction}
              variants={getCardVariants(index)}
              initial="enter"
              animate="center"
              exit="exit"
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd} // Update captions based on drag end
              className="absolute w-[320px] max-w-[400px]"
              
            >
              <CaptionCard
                caption={caption}
                index={index}
                currentIndex={currentCaptionIndex}
                setCurrentCaption={setCurrentCaption}
                updateCaptionValue={updateCaptionValue}
                currentTime={currentTime}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>{" "}
      <input
        type="range"
        min="0"
        max={captions.length}
        value={(currentCaptionIndex / captions.length) * 100}
       // onChange={(e) => handleSliderChange(e.target.value)}
        className="h-[72px] w-2 ml-2 appearance-none rounded-lg bg-gray-200"
        style={{
          writingMode: "bt-lr",
          WebkitAppearance: "slider-vertical",
        }}
      />{" "}
      {/* <style jsx>{`
        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background-color: #eaeaea;
          border-radius: 50%;
          cursor: pointer;
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background-color: #eaeaea;
          border-radius: 50%;
          cursor: pointer;
        }
      `}</style> */}
    </div>
  );
};

// Helper functions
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

const renderImage = (images, fallbackImage) => {
  const { theme } = useTheme();
  return (
    <Image
      className="w-8"
      src={theme === "dark" ? images.dark : images.light}
      alt="edit"
    />
  );
};

export default CaptionStack;
