import React, { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Video,
  getRemotionEnvironment,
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
  stylePreset?: keyof typeof STYLE_PRESETS;
  style?: SubtitleStyle;
  watermarkType: "free" | "paid";
}> = ({ videoSrc, subtitles, stylePreset, style: styleOverride, watermarkType }) => {
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadFonts()
      .catch(() => {
        // Ignore font load failures and still render.
      })
      .finally(() => {
        if (mounted) setFontsReady(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const style = styleOverride ?? (stylePreset ? STYLE_PRESETS[stylePreset] : STYLE_PRESETS.base);

  const remotionEnv = getRemotionEnvironment();
  const isRendering = remotionEnv.isRendering;

  const shouldUseOffthreadVideo =
    isRendering &&
    videoSrc.startsWith("/") &&
    !videoSrc.startsWith("/api") &&
    !videoSrc.startsWith("blob:") &&
    !videoSrc.startsWith("data:");

  const timeline = useMemo(
    () => buildTimeline(subtitles, fps),
    [subtitles, fps],
  );

  const active = useMemo(() => {
    return timeline.find(
      (t) => frame >= t.startFrame && frame <= t.endFrame,
    );
  }, [timeline, frame]);

  const yPos =
      style.position?.endsWith("%")
      ? (parseFloat(style.position) / 100) * height
      : height * 0.6;

  //Use 0.5x in frontend for speed

  const calculateEmojiSrc = ({ emoji }: { emoji: string }) => {
    return staticFile(`emoji/${emoji}-0.5x.webm`);
  };

  /* ================= CANVAS SPACING ================= */

  const cleanedWords = useMemo(() => {
    if (!active) return [] as string[];
    return active.words.map((w) =>
      transformText(stripEmojis(w.text), style),
    );
  }, [active, style, fontsReady]);

  const wordWidths = useMemo(() => {
    return cleanedWords.map((t) => measureTextWidth(t, style));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cleanedWords.join("\u0000"),
    style.fontFamily,
    style.fontSize,
    style.fontWeight,
    style.letterSpacing,
    fontsReady,
  ]);

  const svgFontFamily = `"${style.fontFamily}", Inter, sans-serif`;
  const svgLetterSpacing = style.letterSpacing
    ? /[a-z%]/i.test(style.letterSpacing)
      ? style.letterSpacing
      : `${style.letterSpacing}px`
    : "normal";

  const gap = style.fontSize * 0.35;

  const totalWidth =
    wordWidths.length === 0
      ? 0
      : wordWidths.reduce((a, b) => a + b, 0) +
        gap * (wordWidths.length - 1);

  /* ================= WORD WRAPPING ================= */
  
  type WordLine = {
    words: Array<{
      index: number;
      text: string;
      width: number;
      wordData: typeof active.words[0];
    }>;
    totalWidth: number;
  };

  const maxLineWidth = width * 0.9; // Use 90% of screen width
  const lineHeight = style.fontSize * 1.5; // Spacing between lines

  const lines = useMemo((): WordLine[] => {
    if (!active || wordWidths.length === 0) return [];

    const result: WordLine[] = [];
    let currentLine: WordLine = { words: [], totalWidth: 0 };

    active.words.forEach((wordData, i) => {
      const wordWidth = wordWidths[i];
      const wordText = cleanedWords[i];
      
      // Check if adding this word would exceed max width
      const widthWithGap = currentLine.words.length > 0 
        ? currentLine.totalWidth + gap + wordWidth 
        : wordWidth;

      if (widthWithGap > maxLineWidth && currentLine.words.length > 0) {
        // Start a new line
        result.push(currentLine);
        currentLine = { 
          words: [{ index: i, text: wordText, width: wordWidth, wordData }], 
          totalWidth: wordWidth 
        };
      } else {
        // Add to current line
        currentLine.words.push({ index: i, text: wordText, width: wordWidth, wordData });
        currentLine.totalWidth = widthWithGap;
      }
    });

    // Push the last line
    if (currentLine.words.length > 0) {
      result.push(currentLine);
    }

    return result;
  }, [active, wordWidths, cleanedWords, maxLineWidth, gap]);

  // Calculate vertical offset to center multi-line text
  const totalTextHeight = lines.length * lineHeight;
  const baseYOffset = -(totalTextHeight - lineHeight) / 2;

  return (
    <AbsoluteFill>
      {/* VIDEO */}
      {shouldUseOffthreadVideo ? (
        <React.Fragment key={videoSrc}>
          <OffthreadVideo
            src={videoSrc}
            style={{ width, height, objectFit: "cover" }}
          />
        </React.Fragment>
      ) : (
        <React.Fragment key={videoSrc}>
          <Video
            src={videoSrc}
            style={{ width, height, objectFit: "cover" }}
            crossOrigin="anonymous"
          />
        </React.Fragment>
      )}

      {!active ? null : (
        <>

      {/* WATERMARK */}
      {watermarkType === "free" && (
        <img
          src={staticFile("watermark.png")}
          style={{
            position: "absolute",
            top: 250,
            right: 80,
            width: 300,
            opacity: 0.6,
          }}
        />
      )}

          {/* ================= SVG TEXT ================= */}
          <svg
            width={width}
            height={height}
            style={{
              position: "absolute",
              pointerEvents: "none",
              ...( {
                "--sr-font-family": svgFontFamily,
                "--sr-font-size": `${style.fontSize}px`,
                "--sr-font-weight": `${style.fontWeight ?? 400}`,
                "--sr-letter-spacing": svgLetterSpacing,
              } as React.CSSProperties ),
            }}
          >
            <style>{`
              text, tspan {
                font-family: var(--sr-font-family) !important;
                font-size: var(--sr-font-size) !important;
                font-weight: var(--sr-font-weight) !important;
                letter-spacing: var(--sr-letter-spacing) !important;
              }
            `}</style>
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
              {lines.flatMap((line, lineIndex) => {
                const lineY = baseYOffset + lineIndex * lineHeight;

                return line.words.map(({ index: i, text: wordText, width: wordWidth, wordData: w }) => {
                  if (frame < w.startFrame) return null;

                  const localFrame = Math.max(0, frame - w.startFrame);
                  const anim = resolveWordAnimation(
                    style.animation?.type as any,
                    localFrame,
                    style.animation?.duration ?? 10,
                  );

                  // Calculate x position within this line
                  const wordsBeforeInLine = line.words.slice(0, line.words.findIndex(word => word.index === i));
                  const cumulativeWidth = wordsBeforeInLine.reduce((sum, word) => sum + word.width, 0);
                  const gapsBeforeInLine = wordsBeforeInLine.length * gap;
                  
                  const x = -line.totalWidth / 2 + cumulativeWidth + gapsBeforeInLine + wordWidth / 2;

                return (
                  <g
                    key={i}
                    transform={`translate(${x}, ${lineY - anim.y}) scale(${anim.scale})`}
                    opacity={anim.opacity}
                  >

                {/* BACKGROUND SHADOW RECTANGLE (white) */}
                {style.boxShadow && style.background && (
                  <rect
                    x={
                      -wordWidth / 2 -
                      style.background.paddingX * style.fontSize +
                      style.boxShadow.offsetX
                    }
                    y={
                      -style.fontSize * 0.75
                    }
                    width={
                      wordWidth +
                      style.background.paddingX * style.fontSize * 2
                    }
                    height={
                      style.fontSize +
                      style.background.paddingY * style.fontSize * 2
                    }
                    fill={style.boxShadow.color}
                    rx={style.background.radius * style.fontSize}
                    ry={style.background.radius * style.fontSize}
                  />
                )}

                {/* BACKGROUND BOX (pink) */}
                {style.background && (
                  <rect
                    x={-wordWidth / 2 - style.background.paddingX * style.fontSize}
                    y={-style.fontSize * 0.6 - style.background.paddingY * style.fontSize}
                    width={
                      wordWidth +
                      style.background.paddingX * style.fontSize * 2
                    }
                    height={style.fontSize + style.background.paddingY * style.fontSize * 2}
                    fill={style.background.color}
                    rx={style.background.radius * style.fontSize}
                    ry={style.background.radius * style.fontSize}
                  />
                )}

                {/* GLOW */}
                {style.glow?.map((g, gi) => (
                  <text
                    key={gi}
                    dominantBaseline="middle"
                    fill={g.color}
                    filter={`url(#glow-${gi})`}
                  >
                    {wordText}
                  </text>
                ))}
                {/* BACK TEXT (solid white behind main text) */}
                {style.backgroundShadow && (
                  <text
                    dominantBaseline="middle"
                    fill={style.backgroundShadow.color}
                    x={style.backgroundShadow.offsetX ?? 0}
                    y={style.backgroundShadow.offsetY ?? 0}
                  >
                    {wordText}
                  </text>
                )}

                {/* BLURRED DROP SHADOW */}
                {style.dropShadow && (
                  <text
                    dominantBaseline="middle"
                    fill={style.dropShadow.color}
                    x={style.dropShadow.offsetX}
                    y={style.dropShadow.offsetY}
                    style={{
                      filter: `blur(${style.dropShadow.blur}px)`
                    }}
                  >
                    {wordText}
                  </text>
                )}

                {/* OUTLINE */}
                {style.outline && (
                  <text
                    dominantBaseline="middle"
                    fill="none"
                    stroke={style.outline.color}
                    strokeWidth={style.outline.width}
                    paintOrder="stroke"
                  >
                    {wordText}
                  </text>
                )}

                {/* MAIN TEXT */}
                <text
                  dominantBaseline="middle"
                  fill={
                    style.gradient
                      ? "url(#subtitle-gradient)"
                      : style.primaryColor ?? "#fff"
                  }
                >
                  {wordText}
                </text>
                  </g>
                );
              })})}
            </g>
          </svg>

          {/* ================= EMOJIS =================
          <AbsoluteFill style={{ pointerEvents: "none" }}>
  {(() => {
    // Collect emojis from the full subtitle line
    const lineText = active.words.map(w => w.text).join(" ");
    const emojis = extractEmojis(lineText);

    if (!emojis.length) return null;

    type EmojiNameProp = React.ComponentProps<typeof AnimatedEmoji>["emoji"];
    const emojiName = EMOJI_TO_ANIMATED[emojis[0]] as EmojiNameProp | undefined;
    if (!emojiName) return null;
    const emojiScale = style.fontSize / 500;

    return (
      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: yPos - style.fontSize * 1.8, // 👈 ABOVE TEXT
          transform: `translate(-50%, -50%) scale(${emojiScale})`,
          transformOrigin: "center",
        }}
      >
        <AnimatedEmoji
          emoji={emojiName}
          calculateSrc={calculateEmojiSrc}
        />
      </div>
    );
  })()}
</AbsoluteFill> */}

      {/* ================= EMOJIS (STATIC) ================= */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {(() => {
          const lineText = active.words.map(w => w.text).join(" ");
          const emojis = extractEmojis(lineText);

          if (!emojis.length) return null;

          const emojiChar = emojis[0]; // 👈 actual Unicode emoji

          return (
            <div
              style={{
                position: "absolute",
                left: width / 2,
                top: yPos - style.fontSize * 1.8,
                transform: `translate(-50%, -50%)`,
                fontSize: style.fontSize * 1.4,
                lineHeight: 1,
                textAlign: "center",
                userSelect: "none",
              }}
            >
              {emojiChar}
            </div>
          );
        })()}
      </AbsoluteFill>
        </>
      )}
    </AbsoluteFill>
  );
};