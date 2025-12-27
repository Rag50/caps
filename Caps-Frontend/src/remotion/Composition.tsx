// src/Root.tsx
import React from "react";
import { Composition } from "remotion";
import { SubtitleRenderer, Subtitle } from "./SubtitleRenderer";
import { getStylePreset } from "./stylePresets";

export const RemotionRoot: React.FC = () => {
  const fps = 30;

  const subtitles: Subtitle[] = [
    {
      startTime: 0,
      endTime: 2.5,
      text: "SUBTITLE",
    },
    {
      startTime: 2.5,
      endTime: 5,
      text: "Testing glow, gradients and fonts",
    },
    {
      startTime: 5,
      endTime: 7.5,
      text: "blast-gradient style in action!",
    },
  ];

  const durationInSeconds = subtitles[subtitles.length - 1].endTime;
  const durationInFrames = Math.ceil(durationInSeconds * fps);

  return (
    <>
      <Composition
        id="SubtitleVideo"
        component={
          SubtitleRenderer as unknown as React.ComponentType<Record<string, unknown>>
        }
        durationInFrames={durationInFrames}
        fps={fps}
        width={1080}
        height={1920}
        defaultProps={{
          videoSrc: "/remotion-assets/test.mp4",
          subtitles,
          style: getStylePreset("across"),
          watermarkType: 'free', // Change to 'paid' for paid users
        }}
      />
    </>
  );
};