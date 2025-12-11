// src/remotion/SubtitleRenderer.tsx
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  OffthreadVideo,
  staticFile,
} from "remotion";

// ---------- Types ----------
export interface Word {
  text: string;
  startTime: number;
  endTime: number;
}

export interface Subtitle {
  startTime: number;
  endTime: number;
  text: string;
  words?: Word[];
}

// Keep in sync with your stylePresets.ts shape
export interface SubtitleStyle {
  // Core placement
  position?: string;

  // Colors
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;

  // Typography
  fontSize?: number;
  fontFamily?: string;
  fontStyle?: string;
  fontWeight?: string | number;
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textTransform?: string;
  textDecoration?: string;

  // Shadows & FX
  textShadow?: string;
  strokeColor?: string;
  strokeWidth?: number;

  // Gradient text support
  gradient?: {
    colors: string[];
    angle?: number;
  };

  // Outer Glow Layers
  glow?: {
    color: string;
    blur: number;
    spread?: number;
  }[];

  // Outline (solid or layered)
  outline?: {
    color: string;
    width: number;
    style?: "solid" | "layered";
  };

  // Drop Shadow (wrapper)
  dropShadow?: {
    offsetX: number;
    offsetY: number;
    blur: number;
    color: string;
  };

  // Advanced CSS overrides
  css?: React.CSSProperties;
}

interface Props {
  videoSrc: string;
  subtitles: Subtitle[];
  style?: SubtitleStyle;
  watermarkType?: "free" | "paid";
}

// ---------- Defaults ----------
const defaults: SubtitleStyle = {
  position: "20%",
  primaryColor: "#FFFF00",
  secondaryColor: "#FFFFFF",
  fontSize: 72,
  fontFamily: "Montserrat, Arial Black, sans-serif",
  backgroundColor: "transparent",
  strokeColor: "#000",
  strokeWidth: 4,
};

// ---------- Helpers ----------
const resolveFontFamily = (ff?: string): string => {
  if (!ff) return "";

  // Avoid DOM access during server / prerender
  if (typeof window === "undefined" || typeof document === "undefined") {
    return ff;
  }

  const m = ff.match(/var\((--[A-Za-z0-9\-_]+)\)/);
  if (!m) return ff;

  try {
    const val = getComputedStyle(document.documentElement)
      .getPropertyValue(m[1])
      .trim();
    return val || ff;
  } catch {
    return ff;
  }
};

const posStyle = (p: string) => ({ top: p });

const wordsFrom = (s: Subtitle): Word[] => {
  if (s.words?.length) return s.words;

  const parts = s.text.split(" ").filter(Boolean);
  const dur = s.endTime - s.startTime;
  const t = dur / Math.max(parts.length, 1);

  return parts.map((w, i) => ({
    text: w,
    startTime: s.startTime + t * i,
    endTime: s.startTime + t * (i + 1),
  }));
};

const measureTextPx = (text: string, fontCss: string): number | null => {
  // Skip when no DOM (Remotion renderer / SSR safety)
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  try {
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.font = fontCss;
    return ctx.measureText(text).width;
  } catch {
    return null;
  }
};

const buildTextShadow = (s: SubtitleStyle, active: boolean): string => {
  const out: string[] = [];

  // Outline (solid or layered)
  if (s.outline) {
    const { color, width, style } = s.outline;

    if (style === "layered") {
      for (let i = 1; i <= width; i++) {
        out.push(
          `-${i}px -${i}px 0 ${color}`,
          `${i}px -${i}px 0 ${color}`,
          `-${i}px ${i}px 0 ${color}`,
          `${i}px ${i}px 0 ${color}`,
          `0 -${i}px 0 ${color}`,
          `0 ${i}px 0 ${color}`,
          `-${i}px 0 0 ${color}`,
          `${i}px 0 0 ${color}`,
        );
      }
    } else {
      out.push(
        `-${width}px -${width}px 0 ${color}`,
        `${width}px -${width}px 0 ${color}`,
        `-${width}px ${width}px 0 ${color}`,
        `${width}px ${width}px 0 ${color}`,
      );
    }
  } else if (s.strokeColor && s.strokeWidth) {
    const w = s.strokeWidth;
    out.push(
      `-${w}px -${w}px 0 ${s.strokeColor}`,
      `${w}px -${w}px 0 ${s.strokeColor}`,
      `-${w}px ${w}px 0 ${s.strokeColor}`,
      `${w}px ${w}px 0 ${s.strokeColor}`,
    );
  }

  // Glow only for active word
  if (s.glow && active) {
    for (const g of s.glow) {
      out.push(`0 0 ${g.blur}px ${g.color}`);
    }
  }

  // Soft general shadow
  out.push("0 0 20px rgba(0,0,0,0.5)");

  return out.join(", ");
};

const wrapperDropShadow = (
  s?: SubtitleStyle,
): React.CSSProperties | undefined =>
  s?.dropShadow
    ? {
        display: "inline-block",
        filter: `drop-shadow(${s.dropShadow.offsetX}px ${s.dropShadow.offsetY}px ${s.dropShadow.blur}px ${s.dropShadow.color})`,
      }
    : undefined;

// ---------- SVG word ----------
const SVGGradientWord: React.FC<{
  text: string;
  fontSize: number;
  fontFamily: string;
  gradient: { colors: string[]; angle?: number };
  outline?: { color: string; width: number };
  glow?: { color: string; blur: number }[];
  scale: number;
}> = ({
  text,
  fontSize,
  fontFamily,
  gradient,
  outline,
  glow,
  scale,
}) => {
  const upperText = text.toUpperCase();
  const angle = gradient.angle ?? 90;
  const fontCss = `${Math.round(fontSize)}px ${fontFamily}`;

  const widthPx =
    useMemo(() => measureTextPx(text, fontCss), [text, fontCss]) ??
    text.length * (fontSize * 0.6);
  const heightPx = fontSize * 1.25;

  // Stable-ish ID per instance
  const id = useMemo(
    () => `g${Math.random().toString(36).slice(2)}`,
    [],
  );

  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        lineHeight: 1,
      }}
    >
      <svg
        width={widthPx}
        height={heightPx}
        viewBox={`0 0 ${widthPx} ${heightPx}`}
        style={{ overflow: "visible", display: "block" }}
      >
        <defs>
          <linearGradient
            id={`${id}-lg`}
            gradientTransform={`rotate(${angle})`}
          >
            {gradient.colors.map((c, i) => (
              <stop
                key={i}
                offset={`${
                  gradient.colors.length === 1
                    ? 0
                    : (i / (gradient.colors.length - 1)) * 100
                }%`}
                stopColor={c}
              />
            ))}
          </linearGradient>

          {glow?.length ? (
            <filter
              id={`${id}-glow`}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              {glow.map((g, i) => (
                <feGaussianBlur
                  key={i}
                  stdDeviation={g.blur / 4}
                  result={`blur${i}`}
                />
              ))}
              <feMerge>
                {glow.map((_, i) => (
                  <feMergeNode key={i} in={`blur${i}`} />
                ))}
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ) : null}
        </defs>

        <text
          x={0}
          y={heightPx * 0.78}
          fill={`url(#${id}-lg)`}
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={900}
          paintOrder="stroke fill"
          dominantBaseline="alphabetic"
          filter={glow?.length ? `url(#${id}-glow)` : undefined}
          stroke={outline?.color}
          strokeWidth={outline ? outline.width : 0}
          strokeLinejoin="round"
        >
          {upperText}
        </text>
      </svg>
    </span>
  );
};

// ---------- Renderer ----------
export const SubtitleRenderer: React.FC<Props> = ({
  videoSrc,
  subtitles,
  style = {},
  watermarkType,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const s: SubtitleStyle = { ...defaults, ...style };
  const resolvedFamily = resolveFontFamily(s.fontFamily);

  const now = frame / fps;
  const active = subtitles.find(
    (x) => now >= x.startTime && now < x.endTime,
  );
  const pStyle = posStyle(s.position ?? defaults.position);

  // Precompute shadows once per render
  const activeTextShadow = useMemo(
    () => buildTextShadow(s, true),
    [s],
  );
  const inactiveTextShadow = useMemo(
    () => buildTextShadow(s, false),
    [s],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* 🔹 Always render video */}
      {videoSrc ? (
        <OffthreadVideo
          src={videoSrc}
          style={{ width, height, objectFit: "cover" }}
        />
      ) : null}

      {/* 🔹 Always render watermark (for free users) */}
      {watermarkType === "free" && (
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 80,
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <img
            src={staticFile("/newWatermark.png")} // put watermark.png in `public/` or `public/remotion/`
            alt="Watermark"
            style={{ width: 300, height: "auto", opacity: 0.7 }}
          />
        </div>
      )}

      {/* 🔹 Only render subtitles layer when there is an active subtitle */}
      {active && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            ...pStyle,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: 40,
              maxWidth: "80%",
              padding: 40,
            }}
          >
            {wordsFrom(active).map((w, i, arr) => {
              const activeIdx = arr.findIndex(
                (ww) => now >= ww.startTime && now < ww.endTime,
              );
              const isActive = i === activeIdx;
              const startFrame = Math.round(w.startTime * fps);

              const pop = isActive
                ? spring({
                    frame: frame - startFrame,
                    fps,
                    config: {
                      damping: 100,
                      stiffness: 200,
                      mass: 0.5,
                    },
                  })
                : 1;

              const scale = isActive ? 0.7 + (pop * 0.3) : (i < activeIdx ? 1 : 0);
              const wrapperStyle = wrapperDropShadow(s);

              const content =
                isActive && s.gradient ? (
                  <SVGGradientWord
                    text={w.text}
                    fontSize={s.fontSize ?? defaults.fontSize!}
                    fontFamily={resolvedFamily}
                    gradient={s.gradient}
                    outline={
                      s.outline
                        ? {
                            color: s.outline.color,
                            width: s.outline.width,
                          }
                        : s.strokeColor && s.strokeWidth
                        ? {
                            color: s.strokeColor,
                            width: s.strokeWidth,
                          }
                        : undefined
                    }
                    glow={s.glow}
                    scale={scale}
                  />
                ) : (
                  <span
                    style={{
                      fontSize: s.fontSize,
                      fontFamily: resolvedFamily,
                      fontWeight: 900,
                      textTransform: "uppercase",
                      display: "inline-block",
                      transform: `scale(${scale})`,
                      opacity: i <= activeIdx ? 1 : 0,
                      color: isActive
                        ? s.primaryColor
                        : s.secondaryColor,
                      textShadow: isActive
                        ? activeTextShadow
                        : inactiveTextShadow,
                      ...(s.css ?? {}),
                    }}
                  >
                    {w.text}
                  </span>
                );

              return wrapperStyle ? (
                <span key={i} style={wrapperStyle}>
                  {content}
                </span>
              ) : (
                <React.Fragment key={i}>{content}</React.Fragment>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
