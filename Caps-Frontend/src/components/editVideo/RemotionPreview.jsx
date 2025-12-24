"use client";

import React, { useEffect } from "react";
import { Player } from "@remotion/player";
import { SubtitleRenderer } from "../../remotion/SubtitleRenderer";
import { staticFile } from "remotion";
import { STYLE_PRESETS } from "../../remotion/stylePresets";
import { loadFonts } from "../../remotion/fonts";

/* ================= TIME PARSER ================= */

const parseTime = (time) => {
  if (typeof time === "number") return time;
  if (typeof time !== "string") return 0;

  const [h, m, s] = time.split(":");
  const [sec, ms] = s.split(",");

  return (
    Number(h) * 3600 +
    Number(m) * 60 +
    Number(sec) +
    Number(ms) / 1000
  );
};

/* ================= COMPONENT ================= */

const RemotionPreview = React.forwardRef((props, ref) => {
  const {
    subtitles,
    style,
    durationInFrames,
    fps,
    videoSrc,
    setDuration,
    isMuted,
    watermarkType,
  } = props;

  /* ================= LOAD FONTS ================= */

  useEffect(() => {
    loadFonts();

    if (!videoSrc) return;

    const video = document.createElement("video");
    video.src = videoSrc;

    video.onloadedmetadata = () => {
      if (setDuration) {
        setDuration(video.duration);
      }
    };
  }, [videoSrc, setDuration]);

  /* ================= NORMALIZE SUBTITLES ================= */

  const normalizedSubtitles = React.useMemo(() => {
    return (subtitles || []).map((s) => ({
      ...s,
      startTime:
        typeof s.startSeconds === "number"
          ? s.startSeconds
          : parseTime(s.startTime),
      endTime:
        typeof s.endSeconds === "number"
          ? s.endSeconds
          : parseTime(s.endTime),
    }));
  }, [subtitles]);

  /* ================= STYLE RESOLUTION (CRITICAL FIX) ================= */

  const resolvedStyle = React.useMemo(() => {
    const base =
      typeof style === "string"
        ? STYLE_PRESETS[style] || STYLE_PRESETS.base
        : STYLE_PRESETS.base;

    if (style && typeof style === "object") {
      return {
        ...base,
        ...style,
        outline: style.outline ?? base.outline,
        fontWeight: style.fontWeight ?? base.fontWeight ?? 400,
      };
    }

    return {
      ...base,
      fontWeight: base.fontWeight ?? 400,
    };
  }, [style]);

//   console.log("RemotionPreview → resolvedStyle", resolvedStyle);

  /* ================= RENDER ================= */

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          height: "100%",
          aspectRatio: "9 / 16",
          borderRadius: 8,
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          overflow: "hidden",
        }}
      >
        <Player
          acknowledgeRemotionLicense
          ref={ref}
          component={SubtitleRenderer}
          inputProps={{
            videoSrc: videoSrc || staticFile("remotion-assets/test.mp4"),
            subtitles: normalizedSubtitles,
            style: resolvedStyle,
            watermarkType: watermarkType || "free",
          }}
          durationInFrames={durationInFrames}
          compositionWidth={1080}
          compositionHeight={1920}
          fps={fps}
          style={{ width: "100%", height: "100%" }}
          controls={false}
          clickToPlay
          muted={isMuted}
        />
      </div>
    </div>
  );
});

export default RemotionPreview;
