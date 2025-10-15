"use client";

import React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Dialog from "@mui/material/Dialog";
import { Button } from "@nextui-org/react";
const AdDialog = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <Dialog
        open={visible}
        classes={{ paper: "rounded-dialog" }}
        PaperProps={{
          style: {
            borderRadius: "20px",
           
          },
        }}
        maxWidth="md"
      >
        <div className="space-y-6 flex flex-col max-w-[450px] items-center justify-center rounded-full">
          <Image
            src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/referEarn/image12.png"
            alt="blog capsai"
            width={400}
            height={400}
            className="w-full h-full"
          />
          <div className="space-y-4 text-center">
            <div
              className=" md:text-[28px] text-[20px]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              Boost your content with AI subtitles
            </div>
            <div className=" md:text-[18px] text-[14px] text-center px-4 md:px-8 text-[#808080]">
              CapsAI helps creators add accurate, fast, and engaging subtitles -
              in any language. Perfect for Reels, Shorts, and YouTube.
            </div>
          </div>
          <div className="flex gap-4 justify-between w-full px-8">
            <button
              className="bg-white text-black rounded-full  md:py-4 py-1 md:px-6 px-2  w-full shadow-lg border border-[#F0F0F0] font-bold md:text-[18px] text-[16px]"
              onClick={() => setVisible(false)}
            >
              Skip
            </button>
            <Link
              className="text-center bg-[#000000] text-white rounded-full md:py-4 py-1 md:px-6 px-2 w-full shadow-sm font-bold md:text-[18px] text-[16px]"
              href="/upload-video"
            >
              Try for Free
            </Link>
          </div>
          <div></div>
        </div>
      </Dialog>
    </>
  );
};

export default AdDialog;
