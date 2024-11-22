// import React, { forwardRef, useState, useEffect } from "react";
// import videojs from "video.js";
// import "video.js/dist/video-js.css";

// const VideoTimeline = forwardRef(({ videoUrl, videoRef,currentTime }) => {
//   const [frames, setFrames] = useState([]);
//   const frameCount = 30;
//   console.log("currentTime :",currentTime)
//   useEffect(() => {
//     if (!videoRef.current) return;

//     const player = videojs(videoRef.current, {
//       controls: false,
//       autoplay: false,
//       preload: "auto",
//       html5: {
//         crossOrigin: "anonymous",
//       },
//     });

//     const captureFrames = async () => {
//       const duration = player.duration();

//       if (!duration) {
//         console.error("Video duration is not available.");
//         return;
//       }
//       const interval = duration / frameCount;
//       const frameData = [];

//       for (let i = 0; i < frameCount; i++) {
//         player.currentTime(i * interval);
//         await new Promise((resolve) => {
//           player.one("seeked", () => {
//             const canvas = document.createElement("canvas");
//             canvas.width = 160;
//             canvas.height = 90;
//             const context = canvas.getContext("2d");
//             const videoElement = player.el().querySelector("video");

//             if (videoElement) {
//               context.drawImage(
//                 videoElement,
//                 0,
//                 0,
//                 canvas.width,
//                 canvas.height
//               );
//               frameData.push(canvas.toDataURL("image/jpeg"));
//             }
//             resolve();
//           });
//         });
//       }

//       setFrames(frameData);
//     };

//     player.on("loadedmetadata", captureFrames);

//     return () => {
//       if (player) {
//         player.dispose();
//       }
//     };
//   }, [videoUrl, videoRef]);

//   return (
//     <div>
//       <video ref={videoRef} className="video-js hidden" crossOrigin="anonymous">
//         <source src={videoUrl} type="video/mp4" />
//       </video>
//       <div className="flex overflow-x-auto items-center gap-1 p-2 border border-gray-300 rounded-lg bg-gray-100">
//         {frames.map((frame, index) => (
//           <img
//             key={index}
//             src={frame}
//             alt={`Frame ${index}`}
//             className="w-15 h-12 object-cover cursor-pointer border border-gray-200 rounded"
//           />
//         ))}
//       </div>
//     </div>
//   );
// });

// export default VideoTimeline;
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { cn } from "../../utils/cnUtils";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { Slider } from "../ui/slider";
import { GripVertical, Play, Pause } from "lucide-react";

export default function VideoTimeline({
  clips = [],
  currentTime = 0,
  duration = 0,
  zoom = 1,
  onClipMove = () => {},
  onTimeUpdate = () => {},
  isPlaying = false,
  onPlayPause = () => {},
}) {
  const [draggingClip, setDraggingClip] = useState(null);
  const timelineRef = useRef(null);
  const isDragging = Boolean(draggingClip);

  const pixelsPerSecond = 100 * zoom;
  const totalWidth = duration * pixelsPerSecond;

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleTimelineClick = (e) => {
    if (!timelineRef.current) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickedTime = x / pixelsPerSecond;
    onTimeUpdate(Math.max(0, Math.min(clickedTime, duration)));
  };

  return (
    <div
      id="dropWrapper-timeline"
      className="flex flex-col gap-2 bg-background border rounded-lg p-4"
    >
      {/* Timeline Header */}
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onPlayPause}
            className="p-2 rounded-full hover:bg-muted"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>
          <span className="text-sm font-medium">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">Zoom</span>
          <Slider
            value={[zoom]}
            min={0.1}
            max={2}
            step={0.1}
            onValueChange={(value) => onTimeUpdate(value[0])}
            className="w-32"
          />
        </div>
      </div>

      {/* Timeline Ruler */}
      <div className="relative h-6 border-b">
        {Array.from({ length: Math.ceil(duration) }).map((_, i) => (
          <div
            key={i}
            className="absolute h-full border-l text-xs"
            style={{ left: i * pixelsPerSecond }}
          >
            <span className="ml-1">{formatTime(i)}</span>
          </div>
        ))}
      </div>

      {/* Timeline Content */}
      <ScrollArea>
        <div
          ref={timelineRef}
          className="relative"
          style={{ width: totalWidth, height: clips.length * 64 }}
          onClick={handleTimelineClick}
        >
          {/* Playhead */}
          <div
            className="absolute top-0 bottom-0 w-px bg-primary z-50"
            style={{ left: currentTime * pixelsPerSecond }}
          />

          <AnimatePresence>
            <Reorder.Group
              axis="y"
              values={clips}
              onReorder={onClipMove}
              className="relative"
            >
              {clips.map((clip, index) => (
                <Reorder.Item
                  key={clip.id}
                  value={clip}
                  dragListener={false}
                  onDragStart={() => setDraggingClip(clip.id)}
                  onDragEnd={() => setDraggingClip(null)}
                >
                  <motion.div
                    className={cn(
                      "absolute h-16 rounded-md flex items-center gap-2 p-2 select-none",
                      "bg-accent border border-border",
                      isDragging && "cursor-grabbing",
                      !isDragging && "cursor-grab",
                      draggingClip === clip.id && "z-50 shadow-lg"
                    )}
                    style={{
                      top: index * 64,
                      left: clip.start * pixelsPerSecond,
                      width: clip.duration * pixelsPerSecond,
                    }}
                    animate={{ y: index * 64 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                    {clip.thumbnail ? (
                      <img
                        src={clip.thumbnail}
                        alt=""
                        className="h-full aspect-video rounded object-cover"
                      />
                    ) : (
                      <div className="h-full aspect-video rounded bg-muted" />
                    )}
                    <span className="text-sm font-medium truncate">
                      {clip.name}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {formatTime(clip.duration)}
                    </span>
                  </motion.div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </AnimatePresence>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
