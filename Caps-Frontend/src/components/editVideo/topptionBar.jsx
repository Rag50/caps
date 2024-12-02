import React from 'react';
import Image from "next/image";

const TopOptionsBar = ({ addOptions, videoOptionSession, handleOptionClick }) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex w-full justify-center items-center gap-1 bg-[#F0F0F0] dark:bg-[#1D1C20] rounded-[6px] p-1.5">
        {addOptions?.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(item)}
            className={`w-full h-10 flex justify-center items-center rounded-[12px] font-semibold ${
              item === videoOptionSession
                ? "bg-white shadow py-1.5 px-4 font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29]"
                : "font-normal text-[#757575] py-1.5 px-4"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <div
        className="p-2 border-[2px] rounded-lg"
        style={{
          borderImageSource:
            "linear-gradient(240.02deg, #FFDD00 -22.43%, #FFCC0C -7.7%, #FFA82E 7.39%, #FF7F5B 45.96%, #8320F7 95.7%, #250944 135.08%)",
          borderImageSlice: 1,
        }}
      >
        <Image
          src={"https://capsaistore.blob.core.windows.net/capsaiassets/Union.svg"}
          className="min-w-full h-[30px]"
          width={30}
          height={30}
          alt="Union Icon"
        />
      </div>
    </div>
  );
};

export default TopOptionsBar;
