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
        console.log('Playing video...');
        playerRef.current.play();
      } else {
        console.log('Pausing video...');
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
  const lastSeekTime = useRef(null);
  
  useEffect(() => {
    if (!playerRef.current || currentTime === undefined || !isPlayerReady) return;
    
    // Don't seek if the time came from onFrameUpdate (avoid circular updates)
    if (lastSeekTime.current && Math.abs(lastSeekTime.current - currentTime) < 0.1) {
      return;
    }
    
    try {
      const frame = Math.round(currentTime * fps);
      // Only seek if frame is within valid range
      if (frame >= 0 && frame < durationInFrames) {
        playerRef.current.seekTo(frame);
        lastSeekTime.current = currentTime;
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
        // key={playerKey}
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
        autoPlay={false}
        loop={false}
        showVolumeControls={false}
        allowFullscreen={false}
        spaceKeyToPlayOrPause={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          backgroundColor: "black",
          opacity: isPlayerReady ? 1 : 0.5,
          transition: "opacity 0.3s ease-in-out",
        }}
        renderLoading={() => <div>Loading...</div>}
        errorFallback={({ error }) => {
          console.error("Player render error:", error);
          return <div>Error loading video</div>;
        }}
        onFrameUpdate={({ frame }) => {
          const time = typeof frame === "number" ? frame / fps : NaN;
          console.log('Remotion onFrameUpdate:', { frame, time, fps, durationInFrames });
          if (typeof setCurrentTime === 'function') {
            setCurrentTime(time);
          }
        }}
        onPlay={() => {
          console.log('Remotion onPlay');
          if (setIsPlaying) {
            setIsPlaying(true);
          }
        }}
        onPause={() => {
          console.log('Remotion onPause');
          if (setIsPlaying) {
            setIsPlaying(false);
          }
        }}
        onEnded={() => {
          console.log('Remotion onEnded');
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
