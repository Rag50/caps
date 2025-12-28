// src/Root.tsx
import React from "react";
import { Composition, staticFile } from "remotion";
import { loadFonts } from "./fonts";
import { SubtitleRenderer, Subtitle } from "./SubtitleRenderer";

loadFonts();


/* ---------- Remotion Root ---------- */

export const RemotionRoot: React.FC = () => {
  const fps = 30;

  const subtitles: Subtitle[] = [
    { startTime: 0, endTime: 2, text: "DHURANDHA😎R" },
    { startTime: 2, endTime: 4, text: "THIS IS AMAZING" },
    { startTime: 4, endTime: 6, text: "SUBTITLE SYSTEM" },
    { startTime: 6, endTime: 8, text: "ANIMATION ON POINT 😎" },
    { startTime: 8, endTime: 10, text: "GRADIENTS AND GLOW 😎" },
    { startTime: 10, endTime: 12, text: "BUILT WITH REMOTION 😎" },
    { startTime: 12, endTime: 14, text: "BRO THIS IS CRAZY 😂" },
  ];

  const lastEnd = subtitles[subtitles.length - 1]?.endTime ?? 0;
  const durationInFrames = Math.max(1, Math.ceil(lastEnd * fps));

  return (
    <Composition
      id="SubtitleVideo"
      component={
        SubtitleRenderer as unknown as React.ComponentType<
          Record<string, unknown>
        >
      }
      durationInFrames={durationInFrames}
      fps={fps}
      width={1080}
      height={1920}
      defaultProps={{
        videoSrc: staticFile("remotion-assets/test.mp4"),
        subtitles,
        stylePreset: "gradient-rainbow",
        watermarkType: "paid",
      }}
    />
  );
};
