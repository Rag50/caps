import React, { useRef, useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import { Close } from "@mui/icons-material";
import Image from "next/image";
const watermark = "/newWatermark.png";
import SubtitleText from "./common/subtitletext";

const VideoWithSubtitles = ({
  usertype,
  videoUrl,
  presetName = 'slime', // Now we accept preset name instead of style object
  styletempno,
  selectedfontcolor,
  captions,
  position,
  setPosition,
  fontsize,
  onProgress,
  videoResolution,
  setDuration,
  setIsPlaying,
  isPlaying,
  volume,
  setVolume,
  currentTime,
  setCurrentTime,
  onLoadedMetadata,
  seek,
  setFontsize,
  setYPosition,
  updateTime,
  isInternalUpdate,
}) => {

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [xPosition, setXPosition] = useState(50); // 0-100% (left to right)
  const isMobile = useIsMobile();

  // Transform captions to Remotion format
  const formatTimeToSeconds = (time) => {
    if (!time) return 0;
    if (typeof time === 'number') return time;
    const [hours, minutes, seconds] = time.split(":");
    const [sec, ms] = seconds.split(",");
    return (
      parseInt(hours, 10) * 3600 +
      parseInt(minutes, 10) * 60 +
      parseInt(sec, 10) +
      parseInt(ms, 10) / 1000
    );
  };

  const transformedCaptions = captions.map(cap => ({
    startTime: cap.startSeconds ?? formatTimeToSeconds(cap.startTime ?? cap.timeStart),
    endTime: cap.endSeconds ?? formatTimeToSeconds(cap.endTime ?? cap.timeEnd),
    text: cap.text ?? cap.value ?? "",
    words: cap.words || undefined,
  }));

  const calculateDimensions = () => {
    const resolutions = {
      "9:16": {
        mobile: { width: 222, height: 396 },
        desktop: { width: 257, height: 420 },
      },
      "1:1": {
        mobile: { width: 324, height: 324 },
        desktop: { width: 401, height: 401 },
      },
      "16:9": {
        mobile: { width: 340, height: 191.25 },
        desktop: { width: 640, height: 360.69 },
      },
    };

    const defaultWidth = isMobile ? 324 : 257;

    if (resolutions[videoResolution]) {
      return isMobile
        ? resolutions[videoResolution].mobile
        : resolutions[videoResolution].desktop;
    }

    const [widthRatio, heightRatio] = videoResolution.split(":").map(Number);
    const height = (defaultWidth * heightRatio) / widthRatio;

    return { width: defaultWidth, height };
  };

  const { width, height } = calculateDimensions();

  // Calculate Y position percentage
  const yPositionPercent = (position / height) * 100;

  // Update Y position when position changes
  useEffect(() => {
    setYPosition(yPositionPercent);
  }, [position, height, setYPosition, yPositionPercent]);

  // Calculate duration for Remotion (assuming 30 fps)
  const remotionFps = 30;
  const duration = transformedCaptions.length > 0
    ? Math.max(...transformedCaptions.map(cap => cap.endTime || 0))
    : 10; // default 10 seconds if no captions
  const durationInFrames = Math.round(duration * remotionFps);

  // Update duration when it changes
  useEffect(() => {
    if (duration > 0) {
      setDuration(duration);
    }
  }, [duration, setDuration]);

  return (
    <div
      className="border-4 border-green-500"
      style={{
        position: "relative",
      }}
    >
      {/* Remotion Player - uses stylePresets.ts */}
      <RemotionPreview
        videoSrc={videoUrl}
        subtitles={transformedCaptions}
        presetName={presetName}
        fontSize={fontsize}
        yPosition={yPositionPercent}
        primaryColor={selectedfontcolor}
        watermarkType={usertype === "premium" ? "paid" : "free"}
        durationInFrames={durationInFrames}
        fps={remotionFps}
        width={width}
        height={height}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        volume={volume}
        currentTime={currentTime}
        setCurrentTime={setCurrentTime}
      />

      {/* Remove watermark popup trigger - now handled by Remotion */}
      {usertype !== "premium" && (
        <div
          style={{
            position: "absolute",
            top: "50px",
            right: "25px",
            zIndex: 2,
            cursor: "pointer",
            pointerEvents: "auto",
          }}
          onClick={() => setIsPopupOpen(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="border-transparent border-2 hover:border-[#96FF02]">
            <img
              // src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Watermark.png"
              src={watermark}
              alt="Logo"
              style={{ width: "70px", height: "27px" }}
            />
          </div>
          {isHovered && (
            <div className="text-[#96FF02] text-[8px]">Remove Watermark</div>
          )}
        </div>
      )}
      {/* Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 p-4 bg-black/50 ">
          <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-4 sm:w-[65%] sm:p-8 bg-white dark:bg-black dark:border-2 dark:border-gray-700">
            <div className="flex justify-between gap-8">
              <div className="hidden text-black dark:text-white sm:block">
                <h1 className="text-2xl font-black" style={{ fontFamily: 'Gilroy, sans-serif' }}>Say goodbye to watermarks - <br /> upgrade now.</h1>
                <p className="mt-8 font-thin text-md" style={{ fontFamily: 'Gilroy, sans-serif' }}>Export high-quality videos without any branding.</p>
                <Image
                  src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/pay.png"
                  alt="AI"
                  width={500}
                  height={900}
                  className="mt-12"
                />
              </div>
              <Plan plandata={planData} />
            </div>
          </div>
          <div
            className="w-[102px] h-[45px] bg-black rounded-[6px]  text-white p-2 flex gap-1 item-center justify-center text-xl border border-[#E5E5E5]"
            onClick={() => setIsPopupOpen(false)}
          >
            Close
            <Close className="pt-1" />
          </div>
        </div>
      )}
      {/* Popup Overlay */}
      {isPopupOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9,
          }}
          onClick={() => setIsPopupOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default VideoWithSubtitles;
