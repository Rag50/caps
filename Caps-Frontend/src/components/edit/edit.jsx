"use client";

import { useRouter } from "next/navigation";
import Player from "../../components/upload-video/Player";
import { useSearchParams } from "next/navigation";
import React, { useContext, useState, useEffect } from "react";
import { useVideoContext } from "../../context/videoContext";
const Edit = () => {
  const router = useRouter();
  const { videoData } = useVideoContext();
  const [lang, setLang] = useState("hindi");
  const [isOneword, setIsOneword] = useState(true);
  useEffect(() => {
    if (videoData) {
      setLang(videoData.lang);
      setIsOneword(videoData.isOneword);
    } else {
      // If there's no video data, redirect back to the upload page
      router.push("/");
    }
  }, [videoData, router]);

  if (!videoData) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }
  return (
    <div className="flex justify-center items-center pt-3 md:pt-0">
      <Player
        inputVideo={videoData.inputFile}
        transcriptions={videoData.transcription}
        openPercentage={false}
        srt={videoData.srt}
        raw={videoData.raw}
        keyS3={videoData.key}
        isOneword={false}
      />
    </div>
  );
};

export default Edit;
