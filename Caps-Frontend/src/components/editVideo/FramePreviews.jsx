// Updated FramePreviews.js
import React, { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import useTimelineControls from "../../hooks/useTimelineControls";
import { useFrames } from "./FrameContext";
import { buildSegments, measureTextWidth } from "./segmentUtils";
import { uploadProjectThumbnail } from "../../utils/projectThumbnail";

function FramePreviews({
  videoSrc,
  duration,
  currentTime,
  pixelsPerSecond,
  setCurrentTime,
  raw,
  centerFrameIndex,
  projectId,
}) {

  console.log("FramePreviews props:", {
    videoSrc,
    duration,
    currentTime,
    pixelsPerSecond,
    setCurrentTime,
    raw,
    centerFrameIndex,
  });
  const containerRef = useRef(null);
  const { setFrames, frames } = useFrames();
  const frameHeight = 40;
  const [isLoading, setIsLoading] = useState(true);

  useTimelineControls(containerRef, {
    currentTime,
    duration,
    pixelsPerSecond,
    setCurrentTime,
  });

  // Calculate active frame index based on currentTime (same logic as VideoCaptionComponents)
  const activeFrameIndex = React.useMemo(() => {
    if (!frames.length) return -1;
    
    const index = frames.findIndex(frame => {
      const timeStart = frame.startTime;
      const timeEnd = frame.endTime;
      return currentTime >= timeStart && currentTime <= timeEnd;
    });
    
    console.log("Active frame calculation:", {
      currentTime,
      activeFrameIndex: index,
      totalFrames: frames.length,
      sampleFrame: frames[0] ? {
        startTime: frames[0].startTime,
        endTime: frames[0].endTime,
        word: frames[0].word
      } : null
    });
    
    return index;
  }, [currentTime, frames]);

  // console.log("Frames are : " , frames);

  // local text measurement uses shared util for parity with CaptionTrack
  // parse helper will be passed into buildSegments if needed

  // Build integer-positioned segments using shared util (includes left and width)
  const segments = buildSegments(raw || [], pixelsPerSecond, {
    parseSrtTimeToSeconds: (t) => {
      if (t == null) return 0;
      if (typeof t === "number") return t;
      try {
        const parts = t.split(":");
        if (parts.length !== 3) return Number(t) || 0;
        const [hh, mm, ssMs] = parts;
        const [ss, ms] = (ssMs || "").includes(",") ? ssMs.split(",") : (ssMs || "").split(".");
        const hours = parseInt(hh || 0, 10);
        const minutes = parseInt(mm || 0, 10);
        const seconds = parseInt(ss || 0, 10);
        const millis = parseInt(ms || 0, 10) || 0;
        return hours * 3600 + minutes * 60 + seconds + millis / 1000;
      } catch (e) {
        return Number(t) || 0;
      }
    },
    font: "11px Inter",
    minWidth: 40,
    textPadding: 16,
  });

  const extractFramesWithSubtitles = async (videoUrl, rawWords) => {
    const video = document.createElement("video");
    // help with seeking/autoplay policies
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;
    video.src = videoUrl;
    video.preload = "metadata";

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    return new Promise((resolve, reject) => {
      const handleError = (error) => {
        console.error("Error in extractFramesWithSubtitles:", error);
        reject(error);
      };

      video.onerror = handleError;

      video.onloadedmetadata = async () => {
        try {
          const frameData = [];

          // Use shared builder so widths match caption boxes exactly
          const normalized = buildSegments(rawWords, pixelsPerSecond, {
            parseSrtTimeToSeconds: (t) => {
              if (t == null) return 0;
              if (typeof t === "number") return t;
              try {
                const parts = t.split(":");
                if (parts.length !== 3) return Number(t) || 0;
                const [hh, mm, ssMs] = parts;
                const [ss, ms] = (ssMs || "").includes(",") ? ssMs.split(",") : (ssMs || "").split(".");
                const hours = parseInt(hh || 0, 10);
                const minutes = parseInt(mm || 0, 10);
                const seconds = parseInt(ss || 0, 10);
                const millis = parseInt(ms || 0, 10) || 0;
                return hours * 3600 + minutes * 60 + seconds + millis / 1000;
              } catch (e) {
                return Number(t) || 0;
              }
            },
            font: "11px Inter",
            minWidth: 40,
            textPadding: 16,
          });

          for (let i = 0; i < normalized.length; i++) {
            const { start, end, word, width, left } = normalized[i];
            
            // Skip invalid time ranges
            if (!isFinite(start) || !isFinite(end) || start < 0 || end <= start) {
              console.warn(`Skipping invalid time range: ${start} - ${end}`);
              continue;
            }

            // width already computed by buildSegments

              canvas.width = width;
            canvas.height = frameHeight;

            try {
              // Ensure the time is within video duration and use a more precise seek
              const safeTime = Math.max(0, Math.min(start, video.duration || 0));
              video.currentTime = safeTime;
              
              await new Promise((res, rej) => {
                const timeout = setTimeout(() => {
                  video.removeEventListener("seeked", res);
                  rej(new Error("Seek timed out"));
                }, 1000); // Reduced timeout for better performance

                const handleSeeked = () => {
                  clearTimeout(timeout);
                  video.removeEventListener("seeked", handleSeeked);
                  res();
                };

                video.addEventListener("seeked", handleSeeked, { once: true });
              });

              ctx.clearRect(0, 0, width, frameHeight);
              ctx.drawImage(video, 0, 0, width, frameHeight);

              frameData.push({
                src: canvas.toDataURL("image/jpeg", 0.6),
                width,
                left,
                word,
                startTime: start,
                endTime: end,
              });
            } catch (error) {
              console.error(`Error processing frame ${i}:`, error);
              // Continue with next frame even if one fails
              continue;
            }
          }

          resolve(frameData);
        } catch (error) {
          handleError(error);
        }
      };
    });
  };

  useEffect(() => {
    if (videoSrc && segments.length) {
      setIsLoading(true);
      extractFramesWithSubtitles(videoSrc, segments).then((data) => {
        setFrames(data);
        setIsLoading(false);
        
        // console.log("[FramePreviews] Frames extracted:", data?.length, "frames");
        // console.log("[FramePreviews] ProjectId:", projectId);
        
        // Upload thumbnail when frames are generated
        // if (projectId && data && data.length > 0) {
        //   //  console.log("[FramePreviews] Starting thumbnail upload...");
        //   uploadProjectThumbnail(projectId, data)
        //     .then((thumbnailUrl) => {
        //       console.log("[FramePreviews] ✅ Thumbnail uploaded successfully:", thumbnailUrl);
        //     })      
        //     .catch((error) => {
        //       console.error("[FramePreviews] ❌ Failed to upload thumbnail:", error);
        //     });
        // } else {
        //   console.warn("[FramePreviews] ⚠️ Skipping thumbnail upload:", {
        //     hasProjectId: !!projectId,
        //     hasData: !!data,
        //     dataLength: data?.length
        //   });
        // }
      });
    }
  }, [videoSrc, duration, pixelsPerSecond, raw?.length, projectId]);

  // total width derived from last segment left+width (segments use integer px)
  const totalWidth = segments.length > 0 ? Math.max(duration * pixelsPerSecond, segments[segments.length - 1].left + segments[segments.length - 1].width) : 1000;

  return (
    <div
      ref={containerRef}
      className="w-full"
      style={{ height: `${frameHeight}px`, userSelect: "none" }}
    >
      <div
        className="relative dark:bg-[#1D1C20] bg-[#F5F5F5]"
        style={{
          width: `${totalWidth}px`,
          height: `${frameHeight}px`,
          boxSizing: 'border-box',
        }}
      >
        {isLoading ? (
          Array(10)
            .fill()
            .map((_, index) => (
              <div
                key={index}
                className="absolute bg-gray-300 rounded animate-pulse"
                style={{
                  left: `${index * pixelsPerSecond}px`,
                  width: `${pixelsPerSecond}px`,
                  height: `${frameHeight}px`,
                  boxSizing: "border-box",
                }}
              />
            ))
        ) : (
          // Absolutely position frames using the identical `left` and `width` from segments/frames
          frames.map((frame, index) => {
            const isActive = index === activeFrameIndex;
            return (
              <div
                key={index}
                style={{
                  position: "absolute",
                  left: `${frame.left}px`,
                  width: `${frame.width}px`,
                  height: `${frameHeight}px`,
                  boxSizing: "border-box",
                  margin: 0,
                  padding: 0,
                  border: isActive ? "2px solid #007BFF" : "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "4px",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: isActive ? "0 0 10px rgba(0, 123, 255, 0.8)" : "none",
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.2s ease",
                  zIndex: isActive ? 10 : 1,
                }}
                onClick={() => setCurrentTime(frame.startTime)}
                title={frame.word}
              >
                <img
                  src={frame.src}
                  alt={`Frame ${index}`}
                  className="object-cover w-full h-full"
                  style={{ imageRendering: "crisp-edges", display: "block" }}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

FramePreviews.propTypes = {
  videoSrc: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  pixelsPerSecond: PropTypes.number.isRequired,
  setCurrentTime: PropTypes.func.isRequired,
  raw: PropTypes.array.isRequired,
  centerFrameIndex: PropTypes.number,
};

export default FramePreviews;
