import React, { useState, useEffect, useRef } from "react";
import ReactPlayer from "react-player";
import srtParser2 from "srt-parser-2";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { CiPause1 } from "react-icons/ci";
import { CiPlay1 } from "react-icons/ci";
import { CiVolumeMute } from "react-icons/ci";
import { GoUnmute } from "react-icons/go";
import { ImVolumeIncrease } from "react-icons/im";
import { ImVolumeDecrease } from "react-icons/im";
import { duration } from "@mui/material";

const VideoWithSubtitles = ({
  videoUrl,
  srtUrl,
  style,
  selectedfontcolor,
  captions,
  position,
  fontsize,
  onProgress,
}) => {
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const playerRef = useRef(null);
  const isMobile = useIsMobile();
  // console.log("srt for videoPlayer", captions);
  const isTablet = useIsTablet();
  const [volume, setVolume] = useState(0.5);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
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



  const isMobileOrMac = () => /iPhone|iPad|iPod|Android|Macintosh/i.test(navigator.userAgent);

  const handleSeek = () => {
    if (isMobileOrMac()) {

      setPlaying(true);
    } else {
      setPlaying(true);
    }
  }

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


  const handlePlay = () => {
    setPlaying(true);
  };

  const handlePause = () => {
    setPlaying(false);
  };

  useEffect(() => {
    // Update subtitle immediately if captions change
    const currentTime = playerRef.current
      ? playerRef.current.getCurrentTime()
      : 0;

    updateCurrentSubtitle(currentTime);
  }, [captions]);

  useEffect(() => {

    if (isMobileOrMac() && playerRef.current) {
      playerRef.current.seekTo(playerRef.current.getCurrentTime(), 'seconds');
    }
  }, [playing]);

  const increaseVolume = () => {
    setVolume((prevVolume) => Math.min(prevVolume + 0.1, 1));
  };

  const decreaseVolume = () => {
    setVolume((prevVolume) => Math.max(prevVolume - 0.1, 0));
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="rounded-md">
        <ReactPlayer
          className="rounded-[18px] overflow-hidden"
          url={videoUrl}
          controls={true}
          playing={playing}
          ref={playerRef}
          onProgress={handleProgress}
          width={isMobile ? "240px" : isTablet ? "" : "318px"}
          height={isMobile ? "430px" : isTablet ? "500px" : "564px"}
          onSeek={handleSeek} // Resume playback on seek
          onPause={handlePause} // Update the playing state when paused
          onPlay={handlePlay} // Ensure video plays
          progressInterval={10}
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
