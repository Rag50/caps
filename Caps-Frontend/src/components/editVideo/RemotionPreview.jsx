"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { Player } from "@remotion/player";
import { SubtitleRenderer } from "../../remotion/SubtitleRenderer";
import { getStylePreset } from "../../remotion/stylePresets";

const RemotionPreview = ({
  videoSrc,
  subtitles,
  presetName = 'slime',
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
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  // Build final styleOverrides from preset + user controls
  // Memoize to prevent unnecessary updates
  const styleOverrides = useMemo(() => {
    const preset = getStylePreset(presetName);
    return {
      ...preset,
      fontSize: fontSize ? Number(fontSize) : preset.fontSize,
      position: yPosition !== undefined ? `${yPosition}%` : preset.position,
      primaryColor: primaryColor || preset.primaryColor,
      backgroundColor: backgroundColor || preset.backgroundColor,
    };
  }, [presetName, fontSize, yPosition, primaryColor, backgroundColor]);

  // Handle video metadata loading
  useEffect(() => {
    if (videoSrc && typeof window !== "undefined") {
      const video = document.createElement("video");
      video.src = videoSrc;
      video.onloadedmetadata = () => {
        setIsPlayerReady(true);
      };
      video.onerror = () => {
        console.error("Failed to load video metadata");
        setIsPlayerReady(true);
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

  // Sync seek
  const lastSeekTime = useRef(null);
  useEffect(() => {
    if (!playerRef.current || currentTime === undefined || !isPlayerReady) return;

    // Don't seek if the time came from onFrameUpdate (avoid circular updates)
    if (lastSeekTime.current && Math.abs(lastSeekTime.current - currentTime) < 0.05) {
      return;
    }

    try {
      const frame = Math.round(currentTime * fps);
      if (frame >= 0 && frame < durationInFrames) {
        // Only seek if the player's current time is significantly different
        const currentPlayerTime = playerRef.current.getCurrentFrame() / fps;
        if (Math.abs(currentPlayerTime - currentTime) > 0.1) {
          playerRef.current.seekTo(frame);
          lastSeekTime.current = currentTime;
        }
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
        <div className="absolute text-white text-sm z-10">
          Loading...
        </div>
      )}

      <Player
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
          // console.log("Remotion Frame:", frame, "Time:", time, "IsPlaying:", isPlaying);
          if (typeof setCurrentTime === 'function' && !isNaN(time)) {
            // If playing, always update. If not playing, only update if significant change (seek)
            if (isPlaying || Math.abs(currentTime - time) > 0.1) {
              setCurrentTime(time);
            }
          }
        }}
        onPlay={() => setIsPlaying && setIsPlaying(true)}
        onPause={() => setIsPlaying && setIsPlaying(false)}
        onEnded={() => setIsPlaying && setIsPlaying(false)}
      />
    </div>
  );
};

export default RemotionPreview;
