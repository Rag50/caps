// Utility to normalize segments and compute widths consistently
export function measureTextWidth(text, font = "11px Inter") {
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) return 0;
  const ctx = canvas.getContext("2d");
  ctx.font = font;
  return ctx.measureText(text || "").width;
}

export function buildSegments(raw = [], pixelsPerSecond = 60, opts = {}) {
  // Use consistent minimum width and padding for better visual spacing
  const { parseSrtTimeToSeconds = null, minWidth = 60, font = "11px Inter", textPadding = 16 } = opts;

  const parseTime = (val) => {
    if (val == null) return undefined;
    if (typeof val === "number") return val;
    if (parseSrtTimeToSeconds) return parseSrtTimeToSeconds(val);
    const n = Number(val);
    return isFinite(n) ? n : undefined;
  };

  const arr = (raw || []).map((it) => {
    const start = it.start ?? it.startSeconds ?? parseTime(it.startTime) ?? 0;
    const end = it.end ?? it.endSeconds ?? parseTime(it.endTime) ?? (Number(start) + 1 || 1);
    const word = it.word ?? it.text ?? it.value ?? it.caption ?? "";
    const segDuration = Math.max(0, Number(end) - Number(start));
    const videoWidth = segDuration * pixelsPerSecond;
    const textWidth = measureTextWidth(word, font) + textPadding;
    // compute ideal width and then round to integer pixels for pixel-perfect layout
    const idealWidth = Math.max(videoWidth, textWidth, minWidth);
    const width = Math.max(1, Math.round(idealWidth));
    return {
      start: Number(start),
      end: Number(end),
      word,
      width,
    };
  });

  // compute cumulative left positions (integers) to avoid floating point drift
  let left = 0;
  return arr.map((seg) => {
    const segWithLeft = { ...seg, left };
    left += seg.width;
    return segWithLeft;
  });
}
