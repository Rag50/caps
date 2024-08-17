import editImage from "../../assets/projects/edit-img.png";
import downloadImage from "../../assets/projects/download-img.png";
import deleteImage from "../../assets/projects/delete-img.png";
import Image from "next/image";
import settingIcon from "../../assets/SettingsButton.png";
import imagebg from "../../assets/imagebg.png";
import React, { useContext, useEffect, useState } from "react";
import doticon from "../../assets/icon/dots.png";
import editicon from "../../assets/icon/edit1.png";
import exporticon from "../../assets/icon/exporticon.png";
import deleteicon from "../../assets/icon/deleteIcon.png";
import toast from "react-hot-toast";
import CustomToast from "../upload-video/common/toast";
import Link from "next/link";
const Project = ({ projectid, videoUrl, createdAt }) => {
  const [isOpen, setIsOpen] = useState(false);

  // console.log("date", createdAt);
  const toggleDropdown = () => setIsOpen(!isOpen);
  return (
    <div>
      <div className="">
        <video className="w-[165px] h-[136px] object-cover rounded-lg">
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="flex  mt-[8px]  flex-col ">
        <div className="flex flex-row justify-between items-center">
          <div className="text-gray-800  text-[14px]">Always at the...</div>
          <div className="relative inline-block text-left">
            <button
              onClick={toggleDropdown}
              className=" rounded-full hover:bg-gray-200 focus:outline-none"
            >
              <Image src={doticon} alt="dot icon" className="" />
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-2 w-[134px] rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  <Link href={`/edit-video?id=${projectid}`}>
                    <button
                      //onClick={handleEditClick(projectid)}
                      className="flex items-center px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <Image
                        src={editicon}
                        alt="dot icon"
                        className="mr-3 h-5 w-5"
                      />
                      Edit
                    </button>
                  </Link>
                  {/* className="flex items-center px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100" */}
                  <div className="border-t border-gray-200" />
                  <button
                    onClick={() => alert("Download clicked")}
                    className="flex items-center px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Image
                      src={exporticon}
                      alt="dot icon"
                      className="mr-3 h-5 w-5"
                    />
                    Download
                  </button>
                  <div className="border-t border-gray-200" />
                  <button
                    onClick={() => toast.custom(<CustomToast />)}
                    className="flex items-center px-4 py-2 w-full text-sm text-red-600 hover:bg-gray-100"
                  >
                    <Image
                      src={deleteicon}
                      alt="dot icon"
                      className="mr-3 h-5 w-5"
                    />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="text-gray-600 text-sm text-[12px]">{createdAt}</div>
      </div>
    </div>
  );
};

export default Project;
