// import React, { useState, useRef, useEffect } from "react";
// import { BiPencil } from "react-icons/bi";
// import { RiDeleteBin5Fill } from "react-icons/ri";
// import { IoMdAdd } from "react-icons/io";
// import addIcon from "../../../assets/icon/add.png";
// import editIcon from "../../../assets/icon/edit3.png";
// import emojiicon from "../../../assets/icon/editemoji.png";
// import editHower from "../../../assets/icon/edithover.png";
// import editemojiHower from "../../../assets/icon/editemojiHover.png";
// import editDark from "../../../assets/icon/editdark.svg";
// import emojiDark from "../../../assets/icon/emojidark.svg";
// import editHoverDark from "../../../assets/icon/edithoverdark.svg";
// import emojiHoverDark from "../../../assets/icon/emojihoverdark.svg";
// import Image from "next/image";
// import { useTheme } from "next-themes";
// import EmojiPicker from "emoji-picker-react";

// const VideoCaptionComponents = ({
//   indexValue,
//   setCurrentCaption,
//   current,
//   item,
//   updateCaptionValue,
//   addCaption,
//   deleteCaption,
//   currentTime,
// }) => {
//   const { theme } = useTheme();
//   const [editMode, setEditMode] = useState(false);
//   const [editedValue, setEditedValue] = useState(item.value);
//   const inputRef = useRef(null);
//   const containerRef = useRef(null);
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);

//   const handleClick = () => {
//     // Focus the hidden input to open the emoji keypad
//     inputRef.current.focus();
//     setEditMode(true);
//   };

//   const handleChangeCurrent = () => {
//     setCurrentCaption(indexValue);
//   };

//   function convertTimeFormat(time) {
//     const [hours, minutes, seconds] = time.split(":");
//     const [sec, ms] = seconds.split(",");
//     return (
//       parseFloat(hours) * 3600 +
//       parseFloat(minutes) * 60 +
//       parseFloat(sec) +
//       parseFloat(ms) / 1000
//     );
//   }

//   const timeStart = convertTimeFormat(item.timeStart);
//   const timeEnd = convertTimeFormat(item.timeEnd);

//   const isActive = currentTime >= timeStart && currentTime <= timeEnd;

//   useEffect(() => {
//     if (isActive && containerRef.current) {
//       containerRef.current.scrollIntoView({
//         behavior: "smooth",
//         block: "end",
//       });
//     }
//   }, [isActive]);

//   const [chosenEmoji, setChosenEmoji] = useState(null);
//   const [showPicker, setShowPicker] = useState(false);

//   const handleEditClick = () => {
//     setEditMode(true);
//   };
//   const handleSaveClick = () => {
//     updateCaptionValue(editedValue); // Call this function to save the edited value
//     setEditMode(false);
//   };

//   const saveEdit = (e) => {
//     const newValue = e.target.value;
//     setEditedValue(newValue);

//     updateCaptionValue(newValue);
//   };
//   const onEmojiClick = (emojiObject) => {
//     const newValue = editedValue + emojiObject.emoji;
//     setEditedValue(newValue);
//     updateCaptionValue(newValue);
//     updateCaptionValue(newValue); 
//     setShowEmojiPicker(false);
//   };
//   return (
//     <div
//       ref={containerRef}
//       onClick={handleChangeCurrent}
//       className={`flex flex-col justify-between gap-2 border border-stone-200 dark:border-[#44475AB2] rounded-md py-3 px-3 cursor-pointer hover:bg-stone-200 duration-300 ${
//         isActive
//           ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
//           : current === indexValue
//           ? "bg-[#F0F0F0] dark:bg-[#44475AB2]"
//           : "bg-white dark:bg-transparent"
//       } mb-3`}
//     >
//       <div className="flex items-center justify-between">
//         <div
//           className={`px-3 pt-1 pb-1 font-medium  duration-300  ${
//             isActive
//               ? "bg-white dark:bg-black text-[#757575]"
//               : current === indexValue
//               ? "bg-white dark:bg-black text-[#757575]"
//               : "bg-[#F5F5F5] dark:bg-black text-[#757575]"
//           } rounded-full`}
//           style={{ fontSize: "12px" }}
//         >
//           {parseFloat(timeStart).toFixed(2)} - {parseFloat(timeEnd).toFixed(2)}
//         </div>
//         {/* <div className="flex items-center gap-1">
//           <button onClick={() => setShowPicker(val => !val)}>
//             {chosenEmoji ? chosenEmoji.emoji : "Open Emoji Picker"}
//           </button>

//           {showPicker && (
//             <div>
//               <EmojiPicker onEmojiClick={onEmojiClick} />
//             </div>
//           )}

         
//           {chosenEmoji && (
//             <div>
//               <p>You selected: {chosenEmoji.emoji}</p>
//             </div>
//           )}
//         </div> */}
//         <div className="flex items-center gap-1">
//           <span
//             className={`dark:hover:bg-black  hover:bg-white duration-300 rounded text-stone-800 cursor-pointer`}
//             onClick={editMode ? handleSaveClick : handleEditClick}
//           >
//             {current === indexValue
//               ? renderImage({ dark: editHoverDark, light: editHower }, editIcon)
//               : renderImage({ dark: editDark, light: editIcon }, editIcon)}
//           </span>
//           <span
//             className={`dark:hover:bg-black  hover:bg-white duration-300 rounded text-stone-800 cursor-pointer`}
//             onClick={() => setShowEmojiPicker((prev) => !prev)}
//           >
//             {current === indexValue
//               ? renderImage(
//                   { dark: emojiHoverDark, light: editemojiHower },
//                   emojiicon
//                 )
//               : renderImage({ dark: emojiDark, light: emojiicon }, emojiicon)}
//           </span>
//           <input
//             ref={inputRef}
//             type="text"
//             style={{
//               position: "absolute",
//               opacity: 0,
//               height: 0,
//               width: 0,
//               zIndex: -1,
//             }}
//           />
//         </div>
//       </div>
//       <div className="w-full">
//         {showEmojiPicker && (
//           <EmojiPicker
//             onEmojiClick={onEmojiClick}
//             pickerStyle={{ position: "absolute", zIndex: 1000 }}
//           />
//         )}
//         {editMode ? (
//           <input
//             type="text"
//             value={editedValue}
//             onChange={saveEdit}
//             className="w-full text-stone-800 dark:text-[#F7F7F7] font-semibold py-1 px-2 rounded"
//           />
//         ) : (
//           <span className="text-stone-800 dark:text-[#F7F7F7] px-3 font-semibold">
//             {editedValue}
//           </span>
//         )}
//       </div>
//     </div>
//   );
// };
// const renderImage = (images, fallbackImage) => {
//   const { theme } = useTheme();
//   return (
//     <Image
//       className="w-8"
//       src={theme === "dark" ? images.dark : images.light}
//       alt="edit"
//     />
//   );
// };
// export default VideoCaptionComponents;
