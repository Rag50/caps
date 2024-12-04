import React, { useRef, useState } from "react";
import ReactPlayer from "react-player";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import TextLayer from "./common/textlayer"; 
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
  onLoadedMetadata
}) => {
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [progressbar, setProgressbar] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [subtitlePositionY, setSubtitlePositionY] = useState(position.y || 50);
  const [isDraggingSubtitle, setIsDraggingSubtitle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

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

  const handleProgress = ({ playedSeconds }) => {
    updateCurrentSubtitle(playedSeconds);
  };

  const updateCurrentSubtitle = (playedSeconds) => {
    if (!captions.length) return;
    const duration = videoRef.current ? videoRef.current.getDuration() : 1;
    setProgressbar((playedSeconds / duration) * 100);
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
        let width = isMobile ? 220 : 257;
        let height = (width * heightRatio) / widthRatio;
        return { width, height };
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

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <div className="">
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
          onSeek={() => setIsPlaying(true)}
          onDuration={(duration) => setDuration(duration)}
          playsInline={true}
          onReady={onLoadedMetadata}
          // style={{
          //   objectFit: "fill",
          //   height: "100%",
          //   width: "100%",
          // }}
        />

        {/* Logo Overlay */}
        <div
          style={{
            position: "absolute",
            top: "50px",
            right: "25px",
            zIndex: 2,
            cursor: "pointer",
          }}
          onClick={() => setIsPopupOpen(true)}
        >
          <img
            src="https://capsaistore.blob.core.windows.net/capsaiassets/Frame 1707480835 (1).png"
            alt="Logo"
            style={{ width: "70px", height: "30px" }}
          />
        </div>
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
        onMouseDown={handleMouseDown}
      >
        {currentSubtitle}
      </div>
      {/* <TextLayer
        id="subtitle-layer"
        content={currentSubtitle}
        editable={true}
        style={{
          position: "absolute",
          top: `${position.y || 50}%`,
          fontSize: fontsize,
          color: selectedfontcolor || style.color,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          padding: "0 10px",
        }}
      /> */}

      {/* Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-4 sm:w-[450px] sm:p-6 bg-white">
            <button
              className="absolute -right-4 -top-4 flex h-8 w-8 items-center justify-center rounded-[10px] border bg-white shadow-lg"
              onClick={() => setIsPopupOpen(false)}
            >
              X
            </button>
            <div className="">
              <div className="py-4 px-2 text-center text-[18px] font-bold">
                Go premium and say goodbye to watermarks
              </div>
              <Plan plandata={planData} />
            </div>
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
