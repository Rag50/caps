import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { Video } from 'remotion';

// ---------- Types ----------
export interface Word { text: string; startTime: number; endTime: number; }
export interface Subtitle { startTime: number; endTime: number; text: string; words?: Word[]; }
export interface SubtitleStyle {
  position?: string;
  primaryColor?: string; secondaryColor?: string;
  fontSize?: number; fontFamily?: string; backgroundColor?: string;
  strokeColor?: string; strokeWidth?: number;
  gradient?: { colors: string[]; angle?: number; };
  glow?: { color: string; blur: number; spread?: number; }[];
  outline?: { color: string; width: number; style?: 'solid'|'layered'; };
  dropShadow?: { offsetX: number; offsetY: number; blur: number; color: string; };
  css?: React.CSSProperties;
}
interface Props { videoSrc: string; subtitles: Subtitle[]; style?: SubtitleStyle; watermarkType?: 'free' | 'paid'; }

// ---------- Defaults ----------
const defaults: SubtitleStyle = {
  position: "20%",
  primaryColor: '#FFFF00',
  secondaryColor: '#FFFFFF',
  fontSize: 72,
  fontFamily: 'Montserrat, Arial Black, sans-serif',
  backgroundColor: 'transparent',
  strokeColor: '#000',
  strokeWidth: 4,
};

// ---------- Helpers ----------
const resolveFontFamily = (ff?: string): string => {
  if (!ff) return '';
  
  // Client-side only: resolve CSS variables
  if (typeof window !== 'undefined') {
    const m = ff.match(/var\((--[A-Za-z0-9\-_]+)\)/);
    if (!m) return ff;
    const val = getComputedStyle(document.documentElement)
      .getPropertyValue(m[1])
      .trim();
    return val || ff;
  }
  
  return ff;
};

const posStyle = (p: string) => ({ top: p });

const wordsFrom = (s: Subtitle): Word[] => {
  if (s.words?.length) return s.words;
  const parts = s.text.split(' ').filter(Boolean);
  const dur = s.endTime - s.startTime;
  const t = dur / Math.max(parts.length, 1);
  return parts.map((w, i) => ({
    text: w,
    startTime: s.startTime + t * i,
    endTime: s.startTime + t * (i + 1),
  }));
};

const measureTextPx = (text: string, fontCss: string): number | null => {
  // Client-side only: measure text using canvas
  if (typeof window === 'undefined') return null;
  
  try {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.font = fontCss;
    return ctx.measureText(text).width;
  } catch {
    return null;
  }
};

const buildTextShadow = (s: SubtitleStyle, active: boolean): string => {
  const out: string[] = [];
  if (s.outline) {
    const { color, width, style } = s.outline;
    if (style === 'layered') {
      for (let i = 1; i <= width; i++) {
        out.push(
          `-${i}px -${i}px 0 ${color}`, `${i}px -${i}px 0 ${color}`,
          `-${i}px ${i}px 0 ${color}`,  `${i}px ${i}px 0 ${color}`,
          `0 -${i}px 0 ${color}`,       `0 ${i}px 0 ${color}`,
          `-${i}px 0 0 ${color}`,       `${i}px 0 0 ${color}`
        );
      }
    } else {
      out.push(
        `-${width}px -${width}px 0 ${color}`, `${width}px -${width}px 0 ${color}`,
        `-${width}px ${width}px 0 ${color}`,  `${width}px ${width}px 0 ${color}`
      );
    }
  } else if (s.strokeColor && s.strokeWidth) {
    const w = s.strokeWidth;
    out.push(
      `-${w}px -${w}px 0 ${s.strokeColor}`, `${w}px -${w}px 0 ${s.strokeColor}`,
      `-${w}px ${w}px 0 ${s.strokeColor}`,  `${w}px ${w}px 0 ${s.strokeColor}`
    );
  }
  if (s.glow && active) {
    for (const g of s.glow) out.push(`0 0 ${g.blur}px ${g.color}`);
  }
  out.push('0 0 20px rgba(0,0,0,0.5)');
  return out.join(', ');
};

const wrapperDropShadow = (s?: SubtitleStyle): React.CSSProperties|undefined =>
  s?.dropShadow
    ? { display: 'inline-block', filter: `drop-shadow(${s.dropShadow.offsetX}px ${s.dropShadow.offsetY}px ${s.dropShadow.blur}px ${s.dropShadow.color})` }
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
}> = ({ text, fontSize, fontFamily, gradient, outline, glow, scale }) => {
  const upperText = text.toUpperCase();
  const angle = gradient.angle ?? 90;
  const fontCss = `${Math.round(fontSize)}px ${fontFamily}`;
  const widthPx = useMemo(() => measureTextPx(text, fontCss), [text, fontCss]) ?? text.length * (fontSize * 0.6);
  const heightPx = fontSize * 1.25;
  const id = useMemo(() => `g${Math.random().toString(36).slice(2)}`, []);

  return (
    <span style={{ display: 'inline-block', transform: `scale(${scale})`, lineHeight: 1 }}>
      <svg width={widthPx} height={heightPx} viewBox={`0 0 ${widthPx} ${heightPx}`} style={{ overflow: 'visible', display: 'block' }}>
        <defs>
          <linearGradient id={`${id}-lg`} gradientTransform={`rotate(${angle})`}>
            {gradient.colors.map((c, i) => (
              <stop key={i} offset={`${(i / (gradient.colors.length - 1)) * 100}%`} stopColor={c} />
            ))}
          </linearGradient>
          {glow?.length ? (
            <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              {glow.map((g, i) => (
                <feGaussianBlur key={i} stdDeviation={g.blur / 4} result={`blur${i}`} />
              ))}
              <feMerge>
                {glow.map((_, i) => <feMergeNode key={i} in={`blur${i}`} />)}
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
          textRendering="geometricPrecision"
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
export const SubtitleRenderer: React.FC<Props> = ({ videoSrc, subtitles, style = {}, watermarkType }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const s = { ...defaults, ...style };
  
  // Debug: Log fontSize to see what we're receiving
  if (typeof window !== 'undefined' && frame === 0) {
    console.log('SubtitleRenderer fontSize:', s.fontSize, 'type:', typeof s.fontSize);
    console.log('Style received:', style);
  }
  
  const resolvedFamily = resolveFontFamily(s.fontFamily);
  const now = frame / fps;
  const active = subtitles.find((x) => now >= x.startTime && now < x.endTime);
  const pStyle = posStyle(s.position ?? defaults.position);

  if (!active) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#000' }}>
        {videoSrc ? <Video src={videoSrc} style={{ width, height, objectFit: 'cover' }} /> : null}
      </AbsoluteFill>
    );
  }

  const words = wordsFrom(active);
  const activeIdx = words.findIndex((w) => now >= w.startTime && now < w.endTime);

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {videoSrc ? <Video src={videoSrc} style={{ width, height, objectFit: 'cover' }} /> : null}

      {/* Watermark image in top right corner if watermarkType is 'free' */}
      {watermarkType === 'free' && (
        <div
          style={{
            position: 'absolute',
            top: 120,
            right: 40,
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <img
            src="/remotion-assets/watermark.png"
            alt="Watermark"
            style={{ width: 240, height: 'auto', opacity: 0.7 }}
          />
        </div>
      )}

      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', flexDirection: 'column', ...pStyle, pointerEvents: 'none' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 40, maxWidth: '92%', padding: 20 }}>
          {words.map((w, i) => {
            const isActive = i === activeIdx;
            const startFrame = Math.round(w.startTime * fps);
            const pop = isActive ? spring({ frame: frame - startFrame, fps, config: { damping: 100, stiffness: 200, mass: 0.5 } }) : 1;
            const scale = 1;
            const wrapperStyle = wrapperDropShadow(s);
            const content = isActive && s.gradient ? (
              <SVGGradientWord
                text={w.text}
                fontSize={s.fontSize!}
                fontFamily={resolvedFamily}
                gradient={s.gradient}
                outline={s.outline ? { color: s.outline.color, width: s.outline.width } : (s.strokeColor && s.strokeWidth ? { color: s.strokeColor, width: s.strokeWidth } : undefined)}
                glow={s.glow}
                scale={scale}
              />
            ) : (
              <span
                style={{
                  fontSize: s.fontSize,
                  fontFamily: resolvedFamily,
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  transform: `scale(${scale})`,
                  opacity: i < activeIdx ? 0.85 : 1,
                  color: isActive ? s.primaryColor : s.secondaryColor,
                  textShadow: buildTextShadow(s, isActive),
                  ...s.css,
                }}
              >
                {w.text}
              </span>
            );
            return wrapperStyle ? (
              <span key={i} style={wrapperStyle}>{content}</span>
            ) : (
              <React.Fragment key={i}>{content}</React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
