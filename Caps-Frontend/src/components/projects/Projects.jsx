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
import { Dropdown } from "@nextui-org/react";
const Project = ({ heroImage, title, onclickbtn, videoUrl }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  return (
    <div>
      <Image className="w-[165px] h-[136px]" src={imagebg} alt="search" />
      {/* <video width="165" height="240" poster={videoUrl}></video> */}
      {/* <div className="w-[165px] h-[136px]">
        <video src={`${videoUrl}"#t=5"`}></video>
      </div> */}

      <div className="flex p-1 mt-[8px] lex flex-col h-[32px]">
        <div className="flex flex-row justify-between items-center">
          <div className="text-gray-800  font-[14px]">Always at the...</div>
          <div className="relative inline-block text-left">
            <button
              onClick={toggleDropdown}
              className="p-2 rounded-full hover:bg-gray-200 focus:outline-none"
            >
              <Image src={doticon} alt="dot icon" className="" />
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-2 w-[134px] rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  <button
                    onClick={() => alert("Edit clicked")}
                    className="flex items-center px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Image
                      src={editicon}
                      alt="dot icon"
                      className="mr-3 h-5 w-5"
                    />
                    Edit
                  </button>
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
          {/* <Dropdown/> */}
          {/* <Dropdown
            label={
              <div className="p-0 m-0">
                <Image
                  src={doticon}
                  alt="dot icon"
                  className="cursor-pointer"
                />
              </div>
            }
            placement="right-start"
            arrowIcon={false}
            style={{
              borderTop: "none",
              border: "0px solid gray",
              boxShadow: "none",
            }}
          >
            <Dropdown.Item
              className="bg-white text-black hover:bg-gray-100 rounded-[18px] flex items-center"
              onClick={() => alert("Dashboard!")}
            >
              <Edit className="h-5 w-5 mr-2 " /> 
              <span className="text-black">Edit</span> 
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item
              className="bg-white text-black hover:bg-gray-100 rounded-[18px] flex items-center"
              onClick={() => alert("Settings!")}
            >
              <Download className="h-5 w-5 mr-2 " /> 
              <span className="text-black">Export</span> 
            </Dropdown.Item>
             <Dropdown.Divider />
            <Dropdown.Item
              className=" rounded-[18px] flex items-center"
              onClick={() => alert("Earnings!")}
            >
              <Delete className="h-5 w-5 mr-2 text-red " /> 
              <span className="text-red">Delete</span> 
            </Dropdown.Item>
          </Dropdown> */}
        </div>
        <div className="text-gray-600 text-sm">07.08.2024</div>
      </div>
      {/* {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          <ul>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Option 1
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Option 2
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Option 3
            </li>
          </ul>
        </div>
      )} */}
    </div>

    // <div className="flex gap-2 pb-3">
    //   <div className="flex justify-between items-center gap-6">
    //     <div>
    //       <Image
    //         src={heroImage}
    //         alt="hero"
    //         width={56}
    //         height={70}
    //         className=" w-14 "
    //       />
    //     </div>
    //     <div className=" flex items-start justify-between w-full">
    //       <div className=" flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-7 ">
    //         <div className="w-[180px] font-bold">
    //           <span>{title}</span>
    //         </div>
    //         <div className=" flex gap-2 items-center">
    //           <div className="">
    //             <button className="flex items-center px-4 text-sm py-0.5 sm:py-1 space-x-2 border bg-[#F0F0F0] rounded-3xl">
    //               <Image src={editImage} alt="edit" className=" w-3 " />
    //               <span className="">Edit</span>
    //             </button>
    //           </div>
    //           <div>
    //             <button className="flex items-center px-4 text-sm py-0.5 sm:py-1 space-x-2 border bg-[#F0F0F0] rounded-3xl">
    //               <Image src={downloadImage} alt="download" className=" w-3 " />
    //               <span>Download</span>
    //             </button>
    //           </div>
    //         </div>
    //       </div>
    //       <div className=" flex sm:hidden items-center text-[#727272]  text-sm font-semibold">
    //         <div>
    //           <button className="flex items-center ml-2" onClick={onDelete}>
    //             <Image src={deleteImage} alt="delete" className=" w-5 " />
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   <div className=" hidden sm:flex items-center text-[#727272]  text-sm font-semibold">
    //     <div>
    //       <button className="flex items-center ml-2" onClick={onDelete}>
    //         <Image src={deleteImage} alt="delete item" className=" w-5 " />
    //       </button>
    //     </div>
    //   </div>
    // </div>
  );
};

export default Project;
