"use client";
import React, { useCallback, useEffect, useState, useRef } from "react";
import Image from "next/image";
import doticon from "../../assets/icon/dots.png";
import editicon from "../../assets/icon/edit1.png";
import { useRouter } from 'next/navigation';
import deleteicon from "../../assets/icon/deleteIcon.png";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
const MagicClips = ({}) => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const [Rename, setRename] = useState(false);

  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  const formattedDate = `${day}.${month}.${year}`;

  const handleImageClick = () => {
    router.push('/edit-clip'); // Navigate to static page
  };



  // console.log("date", createdAt);
  const toggleDropdown = () => setIsOpen(!isOpen);
  return (
    <div className="flex flex-col md:items-start items-center md:justify-start w-full h-full p-0  bg-[#F7F7F7]">
      <div className="flex flex-col md:items-start gap-4 w-full items-start min-h-full md:pt-5 mt-[16px] md:mt-0 md:px-11">
        <Link href={"/workspace/projects"} className="bg-white gap-3 hover:bg-gray-200">
          <h1 className="flex border border-[#E9E9E9] gap-2 p-2 items-center justify-center rounded-[6px]">
            <ArrowLeft className="w-4 h-4" />
            <div className="text-[#00000066]">Back</div>
          </h1>
        </Link>
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 md:gap-0">
          <div className="flex  items-center justify-center gap-4">
            <Image
              src="https://capsaistore.blob.core.windows.net/capsaiassets/images/content.png"
              alt=""
              height={90}
              width={150}
              className=""
            />
            <div className="items-center justify-center">
              <h1 className="font-bold md:text-[20px]  text-[16px] ">
                When Your Friend is Good at Everything...
              </h1>
              <h2 className="font-normal md:text-[16px]  text-[12px] text-[#808080]">
                CapsAl selected and auto-framed 4 clips which will go viral
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-5 overflow-x-auto whitespace-nowrap px-1">
            <div className="min-w-[100px] p-2 flex flex-col items-start bg-white rounded-[10px] pl-3">
              <div className="text-[#808080] text-[12px] md:text-sm">Engagement</div>
              <div className="font-bold text-[14px] md:text-[20px] text-[#FF1D8A]">9/10</div>
            </div>
            <div className="min-w-[100px] p-2 flex flex-col items-start bg-white rounded-[10px] pl-3">
              <div className="text-[#808080] text-[12px] md:text-sm">Hook</div>
              <div className="font-bold text-[14px] md:text-[20px] text-[#FF1D8A]">7/10</div>
            </div>
            <div className="min-w-[100px] p-2 flex flex-col items-start bg-white rounded-[10px] pl-3">
              <div className="text-[#808080] text-[12px] md:text-sm">Interest</div>
              <div className="font-bold text-[14px] md:text-[20px] text-[#FF1D8A]">9/10</div>
            </div>
          </div>

        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 w-full md:gap-24 h-full bg-[#F7F7F7] mt-5 ">
          {[...Array(4)].map((_, index) => (
            <div key={index}>
              <div className="relative group">
                <Image
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/images/ss.png"
                  alt=""
                  height={300}
                  width={200}
                  onClick={handleImageClick}
                  className="w-[160px] md:w-full h-[195px] md:h-[320px] rounded-[8px]"
                />
                <button
                  onClick={() => setRename(!Rename)}
                  className="hidden group-hover:flex items-center justify-center absolute top-1/2 left-[40%]  bg-white p-2 rounded-full"
                >
                  <Image
                    alt="edit icon"
                    src={
                      "https://capsaistore.blob.core.windows.net/capsaiassets/icons/editIcon.png"
                    }
                    width={24}
                    height={24}
                    onClick={handleImageClick}
                  />
                </button>
              </div>
              <div className="flex mt-[8px] flex-col">
                <div className="flex flex-row justify-between items-center">
                  <div className="text-gray-800 dark:text-white text-[14px]">
                    fsfs
                  </div>
                  <div className="relative inline-block text-left">
                    <button
                      onClick={toggleDropdown}
                      className="rounded-full hover:bg-gray-200 focus:outline-none"
                    >
                      <Image src={doticon} alt="dot icon" className="" />
                    </button>
                    {isOpen && (
                      <div className="absolute right-4 mt-3 w-[170px] rounded-[16px] shadow-lg bg-white dark:bg-[#1D1C20] ring-1 ring-black ring-opacity-5">
                        <div className="p-[10px] flex flex-col gap-[6px]">
                          <button
                            onClick={() => setRename(!Rename)}
                            className="flex items-center p-2 w-full text-sm text-gray-700 dark:text-[#9898A8] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                          >
                            <Image
                              src={editicon}
                              alt="dot icon"
                              className="ml-1 mr-2 h-[18px] w-[18px]"
                            />
                            Rename
                          </button>
                          <div className="border-t border-gray-200" />
                          <button className="flex items-center p-2 w-full text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded">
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
                  {formattedDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MagicClips;
