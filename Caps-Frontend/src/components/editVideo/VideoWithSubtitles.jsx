import React, { useRef, useState, useEffect } from "react";
import ReactPlayer from "react-player";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import TextLayer from "./common/textlayer";
import { Close } from "@mui/icons-material";
const VideoWithSubtitles = ({
  videoUrl,
  style,
  selectedfontcolor,
  captions,
  position,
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
  const [subtitlePositionY, setSubtitlePositionY] = useState(position.y || 50);
  const [isDraggingSubtitle, setIsDraggingSubtitle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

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

  const updateCurrentSubtitle = (playedSeconds) => {
    if (!captions.length) return;
    const duration = videoRef.current ? videoRef.current.getDuration() : 1;
    setCurrentTime(playedSeconds);
    const current = captions.find(
      (sub) =>
        playedSeconds >= formatTimeToSeconds(sub.timeStart) &&
        playedSeconds <= formatTimeToSeconds(sub.timeEnd)
    );
    onProgress(playedSeconds);
    setCurrentSubtitle(current ? current.value : "");
  };

  const calculateDimensions = () => {
    if (isMobile) {
      switch (videoResolution) {
        case "9:16":
          return { width: 222.33, height: 395.25 }; // Maintaining aspect ratio
        case "1:1":
          return { width: 324, height: 324 };
        case "16:9":
          return { width: 340, height: 191.25 }; // Maintaining aspect ratio
        default:
          const [widthRatio, heightRatio] = videoResolution
            .split(":")
            .map(Number);
          let width = 324; // Default mobile width
          let height = (width * heightRatio) / widthRatio;
          return { width, height };
      }
    } else {
      // Existing desktop/tablet dimensions
      switch (videoResolution) {
        case "9:16":
          return { width: 257, height: 467 };
        case "1:1":
          return { width: 401, height: 401 };
        case "16:9":
          return { width: 640, height: 360.69 };
        default:
          const [widthRatio, heightRatio] = videoResolution
            .split(":")
            .map(Number);
          let width = 257;
          let height = (width * heightRatio) / widthRatio;
          return { width, height };
      }
    }
  };

  const handleMouseDown = (event) => {
    setIsDragging(true);
    setIsDraggingSubtitle(true);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (event) => {
    if (isDragging) {
      const videoBounds = videoRef.current.wrapper.getBoundingClientRect();
      const newY =
        ((event.clientY - videoBounds.top) / videoBounds.height) * 100;
      if (newY >= 0 && newY <= 100) {
        setSubtitlePositionY(newY);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsDraggingSubtitle(false);
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  const { width, height } = calculateDimensions();

  // Update handleProgress to only call setCurrentTime if not seeking
  const handleProgress = ({ playedSeconds }) => {
    if (!isDragging) {
      // Only update time if not currently dragging
      updateCurrentSubtitle(playedSeconds);
    }
  };

  // useEffect(() => {

  //     // Seek to current time
  //     if (videoRef.current) {
  //       console.log("setIsPlaying", isPlaying);
  //       videoRef.current.seekTo(currentTime, "seconds");
  //     }

  // }, [currentTime]);

  //console.log("currentTime", currentTime);
  const subtitleStyle = {
    position: "absolute",
    top: `${subtitlePositionY}%`,
    left: "50%",
    transform: "translateX(-50%)",
    width: "80%", // Adjust as needed
    textAlign: "center",
    fontSize: fontsize || "16px",
    color: selectedfontcolor || style.color || "#ffffff",
    fontFamily: style.fontFamily || "Arial",
    fontWeight: style.fontWeight || "normal",
    lineHeight: style.lineHeight || "normal",
    letterSpacing: style.letterSpacing || "normal",
    WebkitTextStroke: style.borderWidth
      ? `${style.borderWidth}px ${style.borderColor || "#000000"}`
      : "none",
    paintOrder: "stroke fill",
    textShadow: style.boxShadow
      ? `${style.boxShadow.x}px ${style.boxShadow.y}px ${style.boxShadow.blur}px ${style.boxShadow.color}`
      : "2px 2px 4px rgba(0,0,0,0.5)", // Default text shadow
    pointerEvents: isDraggingSubtitle ? "auto" : "none",
    userSelect: "none",
    opacity: style.opacity !== undefined ? style.opacity / 100 : 1,
  };
  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <ReactPlayer
        className=" overflow-hidden"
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
        onReady={onLoadedMetadata}
        config={{
          file: {
            attributes: {
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
              },
            },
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
          <div className="text-[#96FF02] text-[8px]">
            Remove Watermark
          </div>
        )}
      </div>

      {/* Subtitle Overlay */}
      <div
        style={{
          ...style,
          position: "absolute",
          top: subtitlePositionY,
          fontSize: fontsize,
          color: selectedfontcolor || style.color,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          padding: "0 10px",
          border: isDraggingSubtitle ? "2px  #ED0707FF" : "none",
          cursor: "pointer",
        }}
      >
        {currentSubtitle}
      </div>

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
