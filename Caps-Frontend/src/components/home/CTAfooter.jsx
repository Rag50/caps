import React from "react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import { isMobile } from "react-device-detect";
const CTAfooter = ({}) => {
  return (
    <div
      className="w-full rounded-[32px] flex justify-between py-[75px] relative"
      style={{
        background:
          "linear-gradient(283.62deg, #D9F0FF 0.76%, #EFEFFF 32.04%, #F8FDFF 48.92%, #FAFBFF 57.86%, #FBE6F3 95.08%)",
      }}
    >
      <div className="absolute right-0 bottom-1 md:top-12 md:bottom-auto">
        <Image
          src={
           "https://capsaistore.blob.core.windows.net/capsaiassets/images/image11.svg"
          }
          height={100}
          width={isMobile ? 100 : 260}
        />
      </div>
      <div className="absolute left-0 top-1 md:bottom-12 md:top-auto">
        <Image
          src={
            "https://capsaistore.blob.core.windows.net/capsaiassets/image1.svg"
            
          }
          height={100}
          width={isMobile ? 100 : 260}
        />
      </div>
      <div className="flex flex-col items-center justify-center mx-auto md:px-0 px-10 md:py-0 py-3">
        <div
          className="text-center text-[26px] md:text-[44px] max-w-[514px] mb-6 tracking-tight"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Subtitle Your any Videos in Just 10 Seconds
        </div>
        <div className="text-center text-[14px] md:text-[18px] text-gray-600 max-w-[437px] mx-auto tracking-tight">
          Transform your videos with lightning-fast subtitles - engage your
          audience in just 10 seconds!
        </div>
        <Link
          href={"/upload-video"}
          className="ml-15 bg-black mt-[50px] gap-2 flex justify-center items-center text-white px-[32px] md:px-[42px] py-[18px] md:py-5 text-[14px] md:text-lg rounded-[32px]"
        >
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/logowhite.png"
            }
            height={20}
            width={20}
          />
          Start Creating Now
        </Link>
      </div>
    </div>
  );
};

export default CTAfooter;
