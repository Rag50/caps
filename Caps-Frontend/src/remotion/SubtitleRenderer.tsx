"use client";

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedEmoji } from "@remotion/animated-emoji";

import { STYLE_PRESETS, SubtitleStyle } from "./stylePresets";
import { EMOJI_TO_ANIMATED } from "./emojiMap";
import { extractEmojis, stripEmojis } from "./emojiUtils";
import { loadFonts } from "./fonts";

/* ================================================================== */
/* TYPES                                                              */
/* ================================================================== */

export type Word = {
  text: string;
  startTime: number;
  endTime: number;
};

export type Subtitle = {
  startTime: number;
  endTime: number;
  text: string;
  words?: Word[];
};

type WordTimeline = {
  text: string;
  startFrame: number;
  endFrame: number;
};

type SubtitleTimeline = {
  startFrame: number;
  endFrame: number;
  words: WordTimeline[];
};

/* ================================================================== */
/* UTILS                                                              */
/* ================================================================== */

// Unicode + emoji safe word splitter
const splitWords = (s: Subtitle): Word[] => {
  if (s.words?.length) return s.words;

  const parts =
    s.text.match(/\p{Extended_Pictographic}|\S+/gu) ?? [];

  const dur = s.endTime - s.startTime;
  const step = dur / parts.length;

  return parts.map((t, i) => ({
    text: t,
    startTime: s.startTime + i * step,
    endTime: s.startTime + (i + 1) * step,
  }));
};

const buildTimeline = (
  subtitles: Subtitle[],
  fps: number,
): SubtitleTimeline[] =>
  subtitles.map((sub) => ({
    startFrame: Math.floor(sub.startTime * fps),
    endFrame: Math.ceil(sub.endTime * fps),
    words: splitWords(sub).map((w) => ({
      text: w.text,
      startFrame: Math.floor(w.startTime * fps),
      endFrame: Math.ceil(w.endTime * fps),
    })),
  }));

const transformText = (text: string, style: SubtitleStyle) => {
  if (style.textTransform === "uppercase") return text.toUpperCase();
  if (style.textTransform === "capitalize")
    return text.replace(/\b\w/g, (c) => c.toUpperCase());
  return text;
};

const getPopScale = (
  localFrame: number,
  anim?: SubtitleStyle["animation"],
) => {
  if (!anim || anim.type === "none") return 1;
  const { duration, fromScale = 0.6, toScale = 1 } = anim;
  const t = Math.min(localFrame / duration, 1);
  return fromScale + (toScale - fromScale) * t;
};

/* ================= CANVAS TEXT MEASUREMENT ================= */

const measureTextWidth = (() => {
  let canvas: HTMLCanvasElement | null = null;

  return (text: string, style: SubtitleStyle) => {
    if (!canvas) canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    ctx.font = `${style.fontWeight ?? 400} ${style.fontSize}px ${style.fontFamily}`;

    const base = ctx.measureText(text).width;
    const spacing =
      style.letterSpacing
        ? parseFloat(style.letterSpacing) * (text.length - 1)
        : 0;

    return base + spacing;
  };
})();

/* ================= WORD ANIMATION MODES ================= */

type WordAnimMode = "pop" | "fade" | "slide";

const resolveWordAnimation = (
  mode: WordAnimMode | undefined,
  localFrame: number,
  duration = 10,
) => {
  const t = Math.min(localFrame / duration, 1);

  switch (mode) {
    case "fade":
      return {
        scale: 1,
        opacity: t,
        y: 0,
      };

    case "slide":
      return {
        scale: 1,
        opacity: 1,
        y: (1 - t) * 16,
      };

    case "pop":
    default:
      return {
        scale: 0.7 + 0.3 * t,
        opacity: 1,
        y: 0,
      };
  }
};

/* ================================================================== */
/* RENDERER                                                           */
/* ================================================================== */

export const SubtitleRenderer: React.FC<{
  videoSrc: string;
  subtitles: Subtitle[];
  style: SubtitleStyle;
  watermarkType: "free" | "paid";
}> = ({ videoSrc, subtitles, style, watermarkType }) => {
  // console.log("SubtitleRenderer render", style);
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  React.useEffect(() => {
    loadFonts();
  }, []);

  const timeline = useMemo(
    () => buildTimeline(subtitles, fps),
    [subtitles, fps],
  );

  const active = timeline.find(
    (t) => frame >= t.startFrame && frame <= t.endFrame,
  );

  const position = style.position;

  const yPos =
    typeof position === "string" && position.endsWith("%")
      ? (parseFloat(position) / 100) * height
      : height * 0.6;

  const calculateEmojiSrc = ({ emoji }: { emoji: string }) => {
    return staticFile(`emoji/${emoji}-1x.webm`);
  };

  if (!active) {
    return (
      <AbsoluteFill>
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Black+Han+Sans&family=Cinzel:wght@400;700&family=Heebo:wght@400;700&family=Inter:wght@400;700&family=Jost:wght@400;700&family=Luckiest+Guy&family=Montserrat:wght@400;500;600;700&family=Oswald:wght@400;700&family=Playfair+Display:wght@400;700&family=Rubik+Glitch&family=Rubik+Mono+One&family=Rubik+Wet+Paint&family=Schibsted+Grotesk:wght@400;700&family=Shojumaru&family=Zilla+Slab+Highlight&display=swap"
          rel="stylesheet"
        />
        <OffthreadVideo
          src={videoSrc}
          style={{ width, height, objectFit: "cover" }}
        />
      </AbsoluteFill>
    );
  }

  /* ================= CANVAS SPACING ================= */

  const cleanedWords = active.words.map((w) =>
    transformText(stripEmojis(w.text), style),
  );

  const wordWidths = cleanedWords.map((t) =>
    measureTextWidth(t, style),
  );

  const gap = style.fontSize * 0.35;

  const totalWidth =
    wordWidths.reduce((a, b) => a + b, 0) +
    gap * (wordWidths.length - 1);

  return (
    <AbsoluteFill>
      <link
        href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Black+Han+Sans&family=Cinzel:wght@400;700&family=Heebo:wght@400;700&family=Inter:wght@400;700&family=Jost:wght@400;700&family=Luckiest+Guy&family=Montserrat:wght@400;500;600;700&family=Oswald:wght@400;700&family=Playfair+Display:wght@400;700&family=Rubik+Glitch&family=Rubik+Mono+One&family=Rubik+Wet+Paint&family=Schibsted+Grotesk:wght@400;700&family=Shojumaru&family=Zilla+Slab+Highlight&display=swap"
        rel="stylesheet"
      />
      {/* VIDEO */}
      <OffthreadVideo
        src={videoSrc}
        style={{ width, height, objectFit: "cover" }}
      />

      {/* WATERMARK */}
      {watermarkType === "free" && (
        <img
          src={staticFile("watermark.png")}
          style={{
            position: "absolute",
            top: 40,
            right: 40,
            width: 160,
            opacity: 0.6,
          }}
        />
      )}

      {/* ================= SVG TEXT ================= */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          {style.gradient && (
            <linearGradient
              id="subtitle-gradient"
              gradientTransform={`rotate(${style.gradient.angle ?? 90})`}
            >
              {style.gradient.colors.map((c, i) => (
                <stop
                  key={i}
                  offset={`${(i / (style.gradient.colors.length - 1)) * 100}%`}
                  stopColor={c}
                />
              ))}
            </linearGradient>
          )}

          {style.glow?.map((g, i) => (
            <filter key={i} id={`glow-${i}`}>
              <feGaussianBlur stdDeviation={g.blur} />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ))}
        </defs>

        <g transform={`translate(${width / 2}, ${yPos})`} textAnchor="middle">
          {active.words.map((w, i) => {
            if (frame < w.startFrame) return null;

            const localFrame = Math.max(0, frame - w.startFrame);
            const anim = resolveWordAnimation(
              style.animation?.type as any,
              localFrame,
              style.animation?.duration ?? 10,
            );

            const x =
              -totalWidth / 2 +
              wordWidths.slice(0, i).reduce((a, b) => a + b, 0) +
              i * gap +
              wordWidths[i] / 2;

            return (
              <g
                key={i}
                transform={`translate(${x}, ${-anim.y}) scale(${anim.scale})`}
                opacity={anim.opacity}
              >
                {/* GLOW */}
                {style.glow?.map((g, gi) => (
                  <text
                    key={gi}
                    fontFamily={style.fontFamily}
                    fontSize={style.fontSize}
                    fontWeight={style.fontWeight}
                    dominantBaseline="middle"
                    fill={g.color}
                    filter={`url(#glow-${gi})`}
                    letterSpacing={style.letterSpacing}
                  >

                    {cleanedWords[i]}
                  </text>
                ))}

                {/* OUTLINE */}
                {style.outline && (
                  <text
                    dominantBaseline="middle"
                    paintOrder="stroke"
                    style={{
                      fontFamily: `"${style.fontFamily}"`,
                      fontSize: style.fontSize,
                      fontWeight: style.fontWeight ?? 400,
                      fill: "none",
                      stroke: style.outline.color,
                      strokeWidth: style.outline.width,
                      letterSpacing: style.letterSpacing,
                    }}
                  >
                    {cleanedWords[i]}
                  </text>
                )}

                {/* MAIN TEXT */}
                <text
                  dominantBaseline="middle"
                  style={{
                    fontFamily: `"${style.fontFamily}"`,
                    fontSize: style.fontSize,
                    fontWeight: style.fontWeight ?? 400,
                    fill: style.gradient
                      ? "url(#subtitle-gradient)"
                      : style.primaryColor ?? "#fff",
                    letterSpacing: style.letterSpacing,
                  }}
                >
                  {cleanedWords[i]}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* ================= EMOJIS ================= */}
      <AbsoluteFill pointerEvents="none">
  {(() => {
    // Collect emojis from the full subtitle line
    const lineText = active.words.map(w => w.text).join(" ");
    const emojis = extractEmojis(lineText);

    if (!emojis.length) return null;

    const emojiName = EMOJI_TO_ANIMATED[emojis[0]];
    if (!emojiName) return null;

    return (
      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: yPos - style.fontSize * 1.8, // 👈 ABOVE TEXT
          transform: "translate(-50%, -50%) scale(0.18)",
          transformOrigin: "center",
        }}
      >
        <AnimatedEmoji
          emoji={emojiName}
          muted
          loop
          playsInline
          calculateSrc={calculateEmojiSrc}
        />
      </div>
    );
  })()}
</AbsoluteFill>
    </AbsoluteFill>
  );
};
