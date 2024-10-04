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
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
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

  useEffect(() => {
    // Update subtitle immediately if captions change
    const currentTime = playerRef.current
      ? playerRef.current.getCurrentTime()
      : 0;

    updateCurrentSubtitle(currentTime);
  }, [captions]);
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
          muted={muted}
          volume={volume}
          ref={playerRef}
          onProgress={handleProgress}
          width={isMobile ? "240px" : isTablet ? "" : "318px"}
          height={isMobile ? "430px" : isTablet ? "500px" : "564px"}
          progressInterval={1}
        />
        {/* <div className="absolute bottom-4 left-4 right-4 flex flex-col">
          <div className="flex justify-between">
            <div className="flex flex-row gap-3  items-center">
              <button
                onClick={() => setPlaying(!playing)}
                className="bg-gray-800 text-white py-2 px-2 rounded hover:bg-gray-700 focus:outline-none"
              >
                {playing ? <CiPause1 /> : <CiPlay1 />}
              </button>
              <div className="time dark:text-white  font-semibold bg-gray-800 text-white py-1 px-1 rounded hover:bg-gray-700">
                {Math.floor(currentTime / 60)}:
                {Math.floor(currentTime % 60)
                  .toString()
                  .padStart(2, "0")}
              </div>
            </div>
            <button
              onClick={() => setMuted(!muted)}
              className="bg-gray-800 text-white py-2 px-2 rounded hover:bg-gray-700 focus:outline-none"
            >
              {muted ? <CiVolumeMute /> : <GoUnmute />}
            </button>
          </div>
          <button
            onClick={decreaseVolume}
            className="bg-gray-800 text-white py-2 px-2 rounded hover:bg-gray-700 focus:outline-none"
          >
            <ImVolumeDecrease />
          </button>
          <button
            onClick={increaseVolume}
            className="bg-gray-800 text-white py-2 px-2 rounded hover:bg-gray-700 focus:outline-none"
          >
            <ImVolumeIncrease />
          </button>

          <div className="relative w-full h-2 bg-gray-700 mt-2 rounded-full overflow-hidden mb-2">
            <div
              className="absolute h-full bg-blue-500"
              style={{ width: `${progressbar}%` }}
            />
          </div>
        </div> */}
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
