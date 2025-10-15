import React from "react";
import Link from "next/link";

const CTAfooter = ({}) => {
  return (
    <div
  className="relative mx-6 bg-center bg-no-repeat bg-cover rounded-[24px] bg-[url('https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/bgmobile11.webp')] md:bg-[url('https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/bg1.webp')]"
    >
      <div className="flex flex-col items-center justify-center mx-auto py-[10px] md:px-0 md:py-0">
        <div
          className="text-center text-[28px] md:text-[100px] mt-[147px] md:mt-36 text-white py-[10px] md:px-[0px] px-[9px] leading-[1.1]"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          SUBTITLE YOUR ANY VIDEOS <br /> IN JUST 10 SECONDS
        </div>
        <div className="text-center text-[14px] md:text-[18px] text-white max-w-[270px] md:max-w-[437px] mx-auto py-[10px]">
          Transform your videos with lightning-fast subtitles - engage your
          audience in just 10 seconds!
        </div>
        <div className="p-1 rounded-[1000px] border border-white/60 inline-block mb-44 md:mb-36 mt-4 md:mt-7">
          <Link
            href={"/upload-video"}
            className="ml-15 font-black bg-white gap-2 flex justify-center items-center text-black px-[50px] md:px-[80px] py-[15px] md:py-6 text-[14px] md:text-lg rounded-[1000px]"
          >
            Start Creating Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTAfooter;
