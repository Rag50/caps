// VideoWithSubtitles.jsx

import React, { useState, useEffect, forwardRef } from "react";
import ReactPlayer from "react-player";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";

const VideoWithSubtitles = forwardRef(
  (
    {
      videoUrl,
      style,
      selectedfontcolor,
      captions,
      position,
      fontsize,
      onProgress,
      videoResolution,
    },
    playerRef // Accept playerRef as a forwardRef
  ) => {
    const [currentSubtitle, setCurrentSubtitle] = useState("");
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();
    const [playing, setPlaying] = useState(false);
    const [progressbar, setProgressbar] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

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
      const duration = playerRef.current ? playerRef.current.getDuration() : 1;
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
      const [widthRatio, heightRatio] = videoResolution
        .split(":")
        .map(Number);
      let width = isMobile ? 264 : 320;
      let height = (width * heightRatio) / widthRatio;
      return { width, height };
    };

    const { width, height } = calculateDimensions();

    return (
      <div style={{ position: "relative" }}>
        <div className="rounded-md">
          <ReactPlayer
            className="rounded-[18px] overflow-hidden"
            url={videoUrl}
            controls={true}
            playing={playing}
            ref={playerRef} // Use playerRef here
            onProgress={handleProgress}
            width={`${width}px`}
            height={`${height}px`}
            progressInterval={10}
            onSeek={() => setPlaying(true)}
            // style={{ objectFit: "cover" }}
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
  }
);

export default VideoWithSubtitles;
