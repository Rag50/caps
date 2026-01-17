import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import doticon from "../../assets/icon/dots.png";
import editicon from "../../assets/icon/edit1.png";
import exporticon from "../../assets/icon/exporticon.png";
import deleteicon from "../../assets/icon/deleteIcon.png";
import Link from "next/link";
import { useTheme } from "next-themes";
const Project = ({
  projectid,
  videoUrl,
  thumbnailUrl,
  createdAt,
  deleteVideo,
  hadleEditvideo,
  downloadVideo,
  videoindex,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();
  const dropdownRef = useRef(null);
  // console.log("date", createdAt);
  const toggleDropdown = () => setIsOpen(!isOpen);
  // 🔽 Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="">
      <div className="">
        {thumbnailUrl ? (
          <Image 
            src={thumbnailUrl} 
            alt={`Video ${videoindex + 1} thumbnail`}
            width={165}
            height={136}
            className="w-[165px] h-[136px] object-cover rounded-lg"
          />
        ) : (
          <video className="w-[165px] h-[136px] object-cover rounded-lg">
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      <div className="flex  mt-[8px]  flex-col ">
        <div className="flex flex-row justify-between items-center">
          <div className="text-gray-800 dark:text-white text-[14px]">
            {`Video ${videoindex + 1}`}
          </div>
          <div className="relative inline-block text-left">
            <button
              onClick={toggleDropdown}
              className=" rounded-full hover:bg-gray-200 focus:outline-none "
              style={theme === "dark" ? { filter: "invert(1)" } : {}}
            >
              <Image src={doticon} alt="dot icon" className="" />
            </button>

            {isOpen && (
              <div className="absolute right-4 mt-3 w-[170px] rounded-[16px] shadow-lg bg-white dark:bg-[#1D1C20] ring-1 ring-black ring-opacity-5">
                <div className="p-[10px] flex flex-col gap-[6px]">
                  {/* <Link href={`/edit-video?id=${projectid}`}> */}
                  <button
                    onClick={hadleEditvideo}
                    className="flex items-center p-2 w-full text-sm text-gray-700 dark:text-[#9898A8] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={editicon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px]"
                    />
                    Edit
                  </button>
                  {/* </Link> */}
                  {/* className="flex items-center px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100" */}
                  {/* <div className="border-t border-gray-200" />
               
                  <button
                    onClick={downloadVideo}
                    className="flex items-center p-2 w-full text-sm text-gray-700 dark:text-[#9898A8] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={exporticon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px]"
                    />
                    Download
                  </button> */}
                  {/* </Link> */}
                  <div className="border-t border-gray-200" />
                  <button
                    onClick={deleteVideo}
                    className="flex items-center p-2 w-full text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={deleteicon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px]"
                    />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="text-gray-600 dark:text-[#9898A8] text-sm text-[12px]">
          {createdAt}
        </div>
      </div>
    </div>
  );
};

export default Project;
