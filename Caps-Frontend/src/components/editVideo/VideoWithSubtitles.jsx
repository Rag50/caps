// VideoWithSubtitles.jsx

import React, { useRef, useState, useEffect, forwardRef } from "react";
import ReactPlayer from "react-player";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import videojs from "video.js";
import "video.js/dist/video-js.css";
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
}) => {
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  // const [playing, setPlaying] = useState(false);
  const [progressbar, setProgressbar] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef(null);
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

  // const handleSeek = () => {
  //   setPlaying(true);
  // };

  const calculateDimensions = () => {
    switch (videoResolution) {
      case "9:16":
        return { width: 257, height: 467 };
      case "1:1":
        return { width: 401, height: 401 };
      case "16:9":
        return { width: 640, height: 360.69 };
      default:
        // Fallback to dynamically calculate dimensions
        const [widthRatio, heightRatio] = videoResolution
          .split(":")
          .map(Number);
        let width = isMobile ? 220 : 257;
        let height = (width * heightRatio) / widthRatio;
        return { width, height };
    }
  };

  const { width, height } = calculateDimensions();

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <div className="rounded-md ">
        <ReactPlayer
          className=" rounded-[18px] overflow-hidden "
          url={videoUrl}
          controls={true}
          playing={isPlaying}
          ref={videoRef}
          onProgress={handleProgress}
          width={`${width}px`}
          height={`${height}px`}
          progressInterval={10}
          onSeek={() => setIsPlaying(true)}
          onDuration={(duration) => setDuration(duration)}
          playsInline={true}
          style={{
            objectFit: "fill", // Corrected camelCase property name
              height:'100%',
              width:'100%'
          }}
        />
      </div>
      <div
        style={{
          ...style,
          position: "absolute",
          bottom: position.y,
          fontSize: fontsize,
          color: selectedfontcolor || style.color,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          padding: "0 10px",
        }}
      >
        {currentSubtitle}
      </div>
    </div>
  );
};

export default VideoWithSubtitles;
