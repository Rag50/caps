import React, { useState, useEffect, useRef } from "react";
import ReactPlayer from "react-player";
import srtParser2 from "srt-parser-2";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import styled from "styled-components";
import { Container, Hidden } from "@mui/material";

const VideoWithSubtitles = ({
  videoUrl,
  srtUrl,
  style,
  color,
  captions,
  position,
  fontsize,
  onProgress,
}) => {
  // const [subtitles, setSubtitles] = useState(captions);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const playerRef = useRef(null);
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
    onProgress({ playedSeconds });
    updateCurrentSubtitle(playedSeconds);
  };

  const updateCurrentSubtitle = (playedSeconds) => {
    if (!captions.length) return;

    const current = captions.find(
      (sub) =>
        playedSeconds >= formatTimeToSeconds(sub.timeStart) &&
        playedSeconds <= formatTimeToSeconds(sub.timeEnd)
    );

    setCurrentSubtitle(current ? current.value : "");
  };

  useEffect(() => {
    // Update subtitle immediately if captions change
    const currentTime = playerRef.current
      ? playerRef.current.getCurrentTime()
      : 0;
    updateCurrentSubtitle(currentTime);
  }, [captions]);

  console.log("setCurrentSubtitle", currentSubtitle);
  return (
    <div style={{ position: "relative" }}>
      <div className="rounded-md">
        <ReactPlayer
          className="rounded-[18px] overflow-hidden"
          url={videoUrl}
          controls
          ref={playerRef}
          onProgress={handleProgress}
          width={isMobile ? "204px" : isTablet ? "" : "318px"}
          height={isMobile ? "363px" : isTablet ? "500px" : "564px"}
          progressInterval={1}
        />
      </div>
      <div
        style={{
          ...style,
          position: "absolute",
          bottom: position.y,
          color: color,
          fontSize: fontsize,
          left: "50%",
          transform: "translateX(-50%)",
          color: color,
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
