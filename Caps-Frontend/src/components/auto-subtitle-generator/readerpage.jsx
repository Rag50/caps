import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import client from "../../sanity";
import { isMobile } from "react-device-detect";
const ReaderPage = ({ blog }) => {
  console.log("blog", blog);
  return (
    <div className="flex flex-col item-center justify-center p-5">
      <div className="flex justify-between">
        <div className="p-5 w-1/2">
          <div className="flex flex-col">
            <div
              className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 ${
                isMobile ? "w-[193px]" : "w-[256px]"
              } px-6 rounded-l-full rounded-r-full overflow-hidden relative`}
            >
              <div className="flex  justify-center items-center">
                <div
                  className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]   text-[14px] `}
                >
                  Free Subtitle Tool
                </div>
              </div>
            </div>
            <div className="text-[42px] font-bold">
              Easily add {blog.Language} subtitles to any video
            </div>
            <div className="text-[16px] text-[#5F6062]">
              Generate precise, time-coded subtitles in any language with
              CapsAI, transforming your videos into engaging, accessible content
              in minutes with just a few clicks.
            </div>
          </div>
        </div>
        <div className="p-5 w-1/2 justify-center item-center">
          {blog.ctaImage && (
            <Image
              src={urlFor(blog.ctaImage).url()} // Use the URL builder here
              alt={blog.title}
              // layout="responsive"
              width={250}
              height={250}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ReaderPage;
