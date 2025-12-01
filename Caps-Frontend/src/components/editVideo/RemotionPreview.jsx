"use client";

import React, { useRef, useEffect, useState } from "react";
import { Player } from "@remotion/player";
import { SubtitleRenderer } from "../../remotion/SubtitleRenderer";
import { getStylePreset } from "../../remotion/stylePresets";

const RemotionPreview = ({
  videoSrc,
  subtitles,
  presetName = 'slime', // Preset name from stylePresets.ts
  fontSize,
  yPosition,
  primaryColor,
  backgroundColor,
  watermarkType,
  durationInFrames,
  fps = 30,
  width = 350,
  height = 600,
  isPlaying,
  setIsPlaying,
  volume = 1,
  currentTime,
  setCurrentTime,
}) => {
  const playerRef = useRef(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [playerKey, setPlayerKey] = useState(0);

  // Build final styleOverrides from preset + user controls
  const preset = getStylePreset(presetName);
  const styleOverrides = {
    ...preset,
    fontSize: fontSize ? Number(fontSize) : preset.fontSize,
    position: yPosition !== undefined ? `${yPosition}%` : preset.position,
    primaryColor: primaryColor || preset.primaryColor,
    backgroundColor: backgroundColor || preset.backgroundColor,
  };

  console.log('RemotionPreview:', {
    presetName,
    fontSize,
    yPosition,
    primaryColor,
    styleOverrides,
  });

  // Force player re-render when style changes
  useEffect(() => {
    setPlayerKey(prev => prev + 1);
  }, [fontSize, primaryColor, yPosition, presetName]);

  // Get video duration when video loads
  useEffect(() => {
    if (videoSrc && typeof window !== "undefined") {
      const video = document.createElement("video");
      video.src = videoSrc;
      video.onloadedmetadata = () => {
        setVideoDuration(video.duration);
        setIsPlayerReady(true);
      };
      video.onerror = () => {
        console.error("Failed to load video metadata");
        setIsPlayerReady(true); // Still set ready to avoid blocking
      };
      
      return () => {
        video.onloadedmetadata = null;
        video.onerror = null;
      };
    }
  }, [videoSrc]);

  // Sync play/pause
  useEffect(() => {
    if (!playerRef.current || !isPlayerReady) return;

    try {
      if (isPlaying) {
        playerRef.current.play();
      } else {
        playerRef.current.pause();
      }
    } catch (error) {
      console.error("Error controlling playback:", error);
    }
  }, [isPlaying, isPlayerReady]);

  // Sync volume
  useEffect(() => {
    if (!playerRef.current || !isPlayerReady) return;
    
    try {
      playerRef.current.setVolume(volume);
    } catch (error) {
      console.error("Error setting volume:", error);
    }
  }, [volume, isPlayerReady]);

  // Sync seek with debouncing to prevent excessive seeks
  useEffect(() => {
    if (!playerRef.current || currentTime === undefined || !isPlayerReady) return;
    
    try {
      const frame = Math.round(currentTime * fps);
      // Only seek if frame is within valid range
      if (frame >= 0 && frame < durationInFrames) {
        playerRef.current.seekTo(frame);
      }
    } catch (error) {
      console.error("Error seeking:", error);
    }
  }, [currentTime, fps, durationInFrames, isPlayerReady]);

  return (
    <div
      style={{
        width,
        height,
        background: "black",
        overflow: "hidden",
        borderRadius: 10,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {!isPlayerReady && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white",
            fontSize: "14px",
            zIndex: 10,
          }}
        >
          Loading...
        </div>
      )}
      
      <Player
        key={playerKey}
        ref={playerRef}
        component={SubtitleRenderer}
        inputProps={{
          videoSrc,
          subtitles,
          style: styleOverrides,
          watermarkType,
        }}
        durationInFrames={durationInFrames}
        fps={fps}
        compositionWidth={1080}
        compositionHeight={1920}
        controls={false}
        clickToPlay={false}
        doubleClickToFullscreen={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          backgroundColor: "black",
          opacity: isPlayerReady ? 1 : 0.5,
          transition: "opacity 0.3s ease-in-out",
        }}
        onFrameUpdate={(frame) => {
          const time = frame / fps;
          if (setCurrentTime) {
            setCurrentTime(time);
          }
        }}
        onPlay={() => {
          if (setIsPlaying) {
            setIsPlaying(true);
          }
        }}
        onPause={() => {
          if (setIsPlaying) {
            setIsPlaying(false);
          }
        }}
        onEnded={() => {
          if (setIsPlaying) {
            setIsPlaying(false);
          }
        }}
        onError={(error) => {
          console.error("Player error:", error);
        }}
      />
    </div>
  );
};

export default RemotionPreview;
