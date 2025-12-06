import React, { useRef, useState, useEffect } from "react";
import ReactPlayer from "react-player";
import { useIsMobile } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import { Close } from "@mui/icons-material";
import Image from "next/image";
const watermark = "/newWatermark.png";
import SubtitleText from "./common/subtitletext";

import { ResizableBox } from '../../components/ui/resizable-box';
const VideoWithSubtitles = ({
  usertype,
  videoUrl,
  style,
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

  // console.log("VideoWithSubtitles props:", {
  //   usertype,
  //   videoUrl,
  //   style,
  //   styletempno,
  //   selectedfontcolor,
  //   captions,
  //   position,
  //   setPosition,
  //   fontsize,
  //   onProgress,
  //   videoResolution,
  //   setDuration,
  //   setIsPlaying,
  //   isPlaying,
  //   volume,
  //   setVolume,
  //   currentTime,
  //   setCurrentTime,
  //   onLoadedMetadata,
  //   seek,
  //   setFontsize,
  //   setYPosition,
  //   updateTime,
  //   isInternalUpdate,
  // });
  

  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDraggingSubtitle, setIsDraggingSubtitle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useIsMobile();
  const [isInternalSeeking, setIsInternalSeeking] = useState(false);
  const videoRef = useRef(null);
  // console.log(usertype);
  function formatTimeToSeconds(time) {
    if (!time) return 0;
    const [hours, minutes, seconds] = time.split(":");
    const [sec, ms] = seconds.split(",");
    return (
      parseInt(hours, 10) * 3600 +
      parseInt(minutes, 10) * 60 +
      parseInt(sec, 10) +
      parseInt(ms, 10) / 1000
    );
  }

  const handleProgress = (state) => {
    if (!isInternalSeeking && isFinite(state.playedSeconds)) {
      updateCurrentSubtitle(state.playedSeconds);
    }
  };

  const debounceSeek = useRef(null);
  const lastSeekTime = useRef(0);
  
  useEffect(() => {
    const handleSeek = () => {
      if (videoRef.current && !isInternalSeeking && isFinite(currentTime) && currentTime >= 0) {
        // Only seek if the time difference is significant to avoid micro-seeks
        if (Math.abs(currentTime - lastSeekTime.current) > 0.1) {
          try {
            setIsInternalSeeking(true);
            videoRef.current.seekTo(currentTime, "seconds");
            lastSeekTime.current = currentTime;

            // Update on-video subtitle immediately on seek (even if paused)
            updateCurrentSubtitle(currentTime);

            // Reset internal seeking state after a short delay
            setTimeout(() => setIsInternalSeeking(false), 200);
          } catch (error) {
            console.error("Error seeking video:", error);
            setIsInternalSeeking(false);
          }
        }
      }
    };

    // Add a small delay to ensure the player is ready
    const timer = setTimeout(handleSeek, 100);
    
    return () => clearTimeout(timer);
  }, [currentTime, isInternalSeeking]);

  const updateCurrentSubtitle = (playedSeconds) => {
    if (!captions.length) return;

    // Update global time only when not internally seeking to avoid loops
    if (!isInternalSeeking) {
      if (updateTime) {
        updateTime(playedSeconds);
      } else if (Math.abs(playedSeconds - lastSeekTime.current) > 0.05) {
        setCurrentTime(playedSeconds);
        lastSeekTime.current = playedSeconds;
      }
    }
    
    const current = captions.find(
      (sub) => {
        const startTime = sub.startSeconds || formatTimeToSeconds(sub.startTime || sub.timeStart);
        const endTime = sub.endSeconds || formatTimeToSeconds(sub.endTime || sub.timeEnd);
        
        return playedSeconds >= startTime && playedSeconds <= endTime;
      }
    );
    
    onProgress?.(playedSeconds);
    setCurrentSubtitle(current ? (current.text || current.value) : "");
  };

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
  //const videoWidth = 1280; // Width of the video in the ffmpeg command
  const videoHeight = 280; // Height of the video in the ffmpeg command

  useEffect(() => {
    // Convert pixel position to percentage (0-100)
    // position is in pixels from top, height is total video height
    const percentageFromTop = (position / height) * 100;
    setYPosition(percentageFromTop);
  }, [position, height]);
  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <ReactPlayer
        ref={videoRef}
        className="overflow-hidden"
        url={videoUrl}
        controls={false}
        playing={isPlaying}
        volume={volume}
        onProgress={handleProgress}
        width={`${width}px`}
        height={`${height}px`}
        progressInterval={10}
        onDuration={(duration) => setDuration(duration)}
        playsInline={true}
        onEnded={() => setIsPlaying(false)}
        config={{
          file: {
            attributes: {
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
              },
            },
            forceVideo: true,
          },
        }}
      />
      {/* watermark  usertype != premium*/}

      {usertype != "premium" && (
        <div
          style={{
            position: "absolute",
            top: "25px",
            right: "25px",
            zIndex: 2,
            cursor: "pointer",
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

      {/* Subtitle Overlay */}
      {/* {console.log("Rendering SubtitleText with props:", {
        style,
        styletempno,
        position,
        fontsize,
        selectedfontcolor,
        isDraggingSubtitle,
        currentSubtitle,
        videoHeight: height,
        videoWidth: width,
        setYPosition,
        isPlaying,
      })} */}

      <SubtitleText
        style={style}
        styletempno={styletempno}
        position={position}
        setPosition={setPosition}
        fontsize={fontsize}
        setFontsize={setFontsize}
        selectedfontcolor={selectedfontcolor}
        isDraggingSubtitle={isDraggingSubtitle}
        currentSubtitle={currentSubtitle}
        videoHeight={height}
        videoWidth={width}
        setYPosition={setYPosition}
        isPlaying={isPlaying}
      />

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
