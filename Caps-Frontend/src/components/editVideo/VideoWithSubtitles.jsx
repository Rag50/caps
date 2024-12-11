import React, { useRef, useState, useEffect, useCallback } from "react";
import ReactPlayer from "react-player";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import TextLayer from "./common/textlayer";
import { Close } from "@mui/icons-material";

import SubtitleText from "./common/subtitletext";
const VideoWithSubtitles = ({
  videoUrl,
  style,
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
}) => {
  const [currentSubtitle, setCurrentSubtitle] = useState("");

  // const [currentTime, setCurrentTime] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  // const [subtitlePositionY, setSubtitlePositionY] = useState(position.y || 50);
  const [isDraggingSubtitle, setIsDraggingSubtitle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);
  const isMobile = useIsMobile();
  const [isInternalSeeking, setIsInternalSeeking] = useState(false);
  const [isReady, setIsReady] = useState(false);
  function formatTimeToSeconds(time) {
    const [hours, minutes, seconds] = time.split(":");
    const [sec, ms] = seconds.split(",");
    return (
      parseInt(hours, 10) * 3600 +
      parseInt(minutes, 10) * 60 +
      parseInt(sec, 10) +
      parseInt(ms, 10) / 1000
    );
  }

  // Handle seeking
  // const handleSeek = useCallback((time) => {
  //   if (videoRef.current) {
  //     setIsInternalSeeking(true);
  //     videoRef.current.seekTo(time, "seconds");
  //     setTimeout(() => setIsInternalSeeking(false), 100);
  //   }
  // }, []);

  // // Update when currentTime changes
  // useEffect(() => {
  //   if (!isInternalSeeking && videoRef.current) {
  //     handleSeek(currentTime);
  //   }
  // }, [currentTime]);

  const handleProgress = ({ playedSeconds }) => {
    if (!isInternalSeeking) {
      updateCurrentSubtitle(playedSeconds);
    }
  };

  const updateCurrentSubtitle = (playedSeconds) => {
    if (!captions.length || isInternalSeeking) return;

    setCurrentTime(playedSeconds);
    const current = captions.find(
      (sub) =>
        playedSeconds >= formatTimeToSeconds(sub.timeStart) &&
        playedSeconds <= formatTimeToSeconds(sub.timeEnd)
    );
    onProgress?.(playedSeconds);
    setCurrentSubtitle(current ? current.value : "");
  };

  // Update handleProgress to only call setCurrentTime if not seeking
  // Handle play state changes
  useEffect(() => {
    if (videoRef.current && isReady) {
      try {
        const player = videoRef.current.getInternalPlayer();
        if (player) {
          if (isPlaying) {
            const playPromise = player.play();
            if (playPromise !== undefined) {
              playPromise
                .then(() => {
                  console.log("Playback started");
                })
                .catch((error) => {
                  console.error("Playback error:", error);
                  setIsPlaying(false);
                });
            }
          } else {
            player.pause();
          }
        }
      } catch (error) {
        console.error("Player control error:", error);
      }
    }
  }, [isPlaying, isReady]);

  const calculateDimensions = () => {
    const resolutions = {
      "9:16": {
        mobile: { width: 222, height: 396 },
        desktop: { width: 257, height: 467 },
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

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <ReactPlayer
        className="overflow-hidden"
        url={videoUrl}
        controls={false}
        playing={isPlaying}
        ref={videoRef}
        volume={volume}
        onProgress={handleProgress}
        width={`${width}px`}
        height={`${height}px`}
        progressInterval={10}
        onDuration={(duration) => setDuration(duration)}
        playsInline={true}
        onReady={() => {
          setIsReady(true);
          onLoadedMetadata?.();
        }}
        onPlay={() => {
          setIsPlaying(true);
        }}
        onPause={() => {
          setIsPlaying(false);
        }}
        onEnded={() => {
          setIsPlaying(false);
        }}
        onError={(error) => {
          setIsPlaying(false);
        }}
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
            forceAudio: true,
          },
        }}
      />
      {/* watermark */}
      <div
        style={{
          position: "absolute",
          top: "50px",
          right: "25px",
          zIndex: 2,
          cursor: "pointer",
        }}
        onClick={() => setIsPopupOpen(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {" "}
        {/* Hover text */}
        <div className="border-transparent border-2 hover:border-[#96FF02] ">
          <img
            src="https://capsaistore.blob.core.windows.net/capsaiassets/Frame 1707480835 (1).png"
            alt="Logo"
            style={{ width: "70px", height: "30px" }}
          />
        </div>
        {isHovered && (
          <div className="text-[#96FF02] text-[8px]">Remove Watermark</div>
        )}
      </div>

      {/* Subtitle Overlay */}
      <SubtitleText
        style={style}
        position={position}
        setPosition={setPosition}
        fontsize={fontsize}
        selectedfontcolor={selectedfontcolor}
        isDraggingSubtitle={isDraggingSubtitle}
        currentSubtitle={currentSubtitle}
        videoHeight={height}
      />

      {/* Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex flex-col gap-3  items-center justify-center bg-black/50 p-4">
          <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-4 sm:w-[450px] sm:p-6 bg-white">
            <div className="">
              <div className="pt-0 pb-4 px-2 text-center text-[18px] font-bold">
                Go premium and say goodbye to watermarks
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
