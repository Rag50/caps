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
  // console.log(fontsize);
  // console.log(videoUrl, srtUrl, "Srt oyeeeeeeee");
  // console.log("srt for videoPlayer", captions);
  // videoUrl = `https://prod.capsaibackend.top/${videoUrl}`;
  // videoUrl = `http://localhost:3000/${videoUrl}`;
  // srtUrl = srtUrl.replace(
  //   "/home/ubuntu/aws-deploy/whisper-backend",
  //   "https://prod.capsaibackend.top"
  // );
  // srtUrl = srtUrl.replace(
  //   "/home/saksham/Caps/aws-dep/whisper-backend",
  //   "http://localhost:3000"
  // );
  //console.log(srtUrl, "srttttttttttttt", videoUrl, "vid");
  const [subtitles, setSubtitles] = useState([]);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const playerRef = useRef(null);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  useEffect(() => {
    const fetchSubtitles = async () => {
      try {
        const response = await fetch(srtUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.text();
        console.log("SRT data:", data); // Log the raw SRT data

        const parser = new srtParser2();
        const parsedSubtitles = parser.fromSrt(data);
        console.log("Parsed subtitles:", parsedSubtitles); // Log parsed subtitles

        setSubtitles(parsedSubtitles);
      } catch (error) {
        console.error("Error fetching or parsing SRT file:", error);
      }
    };

    fetchSubtitles();
  }, [srtUrl]);

  const handleProgress = ({ playedSeconds }) => {
    onProgress({ playedSeconds });
    updateCurrentSubtitle(playedSeconds);
    // if (!subtitles.length) return;

    // // Debugging: Log played seconds and available subtitles
    // // console.log("Played seconds:", playedSeconds);
    // // console.log("Available subtitles:", subtitles);

    // const current = subtitles.find(
    //   (sub) =>
    //     playedSeconds >= sub.startSeconds && playedSeconds <= sub.endSeconds
    // );

    // // Debugging: Log the current subtitle found
    // //console.log("Current subtitle found:", current);
    // setCurrentSubtitle(current ? current.text : "");
    // // setCurrentTime(playedSeconds);
  };
  const updateCurrentSubtitle = (playedSeconds) => {
    if (!subtitles.length) return;

    const current = subtitles.find(
      (sub) =>
        playedSeconds >= sub.startSeconds && playedSeconds <= sub.endSeconds
    );

    setCurrentSubtitle(current ? current.value : "");
  };
  console.log("currentSubtitle",currentSubtitle)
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
