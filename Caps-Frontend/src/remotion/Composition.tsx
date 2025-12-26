// src/Root.tsx
import React from "react";
import { Composition, staticFile } from "remotion";
import { z } from "zod";
import { loadFonts } from "./fonts";
import { SubtitleRenderer, Subtitle } from "./SubtitleRenderer";

loadFonts();

/* ---------- Zod Schemas ---------- */

export const subtitleSchema = z.object({
  startTime: z.number().min(0),
  endTime: z.number().min(0),
  text: z.string(),
});

export const stylePresetSchema = z.enum([
  "viral-yellow",
  "gaming-green",
  "corporate-blue",
  "hot-pink",
  "fire-orange",
  "neon-purple",
  "minimal-white",
  "bold-black",
  "gradient-rainbow",
  "blast-gradient",
  "blast-gradient-ultra",
  "blast-gradient-neon",
  "bam",
  "zap",
  "buzz",
  "pop",
  "shine",
  "slime",
  "buzzy",
  "clash",
  "ice",
  "wave",
  "glow",
  "drag",
  "blast-gradient-heavy",
  "frost",
  "blast",
  "good",
  "beast",
  "cyber",
  "dhurandar",
  "base",
  "across"
]);

export const subtitleVideoSchema = z.object({
  videoSrc: z.string(),
  subtitles: z.array(subtitleSchema),
  stylePreset: stylePresetSchema,
  watermarkType: z.enum(["free", "paid"]),
});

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
      schema={subtitleVideoSchema}
      defaultProps={{
        videoSrc: "/remotion-assets/test.mp4",
          subtitles,
          style: "gradient-rainbow",
          watermarkType: 'free', // Change to 'paid' for paid users
      }}
    />
  );
};
