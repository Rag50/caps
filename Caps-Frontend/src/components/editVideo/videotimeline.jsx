// import React, { useRef, forwardRef, useState, useEffect, useMemo } from "react";
// import videojs from "video.js";
// import "video.js/dist/video-js.css";
// import { motion, AnimatePresence, Reorder } from "framer-motion";
// import { Slider } from "../ui/slider";
// import { GripVertical } from "lucide-react";

// const VideoTimeline = forwardRef(
//   ({ videoUrl, videoRef, currentTime, captions, onTimeChange }) => {
//     const [frames, setFrames] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [zoom, setZoom] = useState(1);
//     const timelineRef = useRef(null);
//     const isDragging = useRef(false);
//     const frameCount = captions.length;
//     let duration;

    // useEffect(() => {
    //   if (!videoRef.current) return;
    //   const player = videojs(videoRef.current, {
    //     controls: false,
    //     autoplay: false,
    //     preload: "auto",
    //     html5: {
    //       crossOrigin: "anonymous",
    //     },
    //   });
    //   const captureFrames = async () => {
    //     const interval = duration / frameCount;
    //     const frameData = [];
    //     duration = player.duration();
    //     if (!duration) {
    //       console.error("Video duration is not available.");
    //       return;
    //     }
    //     for (let i = 0; i < frameCount; i++) {
    //       player.currentTime(i * interval);
    //       await new Promise((resolve) => {
    //         player.one("seeked", () => {
    //           const canvas = document.createElement("canvas");
    //           canvas.width = 160;
    //           canvas.height = 90;
    //           const context = canvas.getContext("2d");
    //           const videoElement = player.el().querySelector("video");

    //           if (videoElement) {
    //             context.drawImage(
    //               videoElement,
    //               0,
    //               0,
    //               canvas.width,
    //               canvas.height
    //             );
    //             frameData.push(canvas.toDataURL("image/jpeg"));
    //           }
    //           resolve();
    //         });
    //       });
    //     }

    //     setFrames(frameData);
    //     setIsLoading(false);
    //   };

    //   player.on("loadedmetadata", captureFrames);

    //   return () => {
    //     if (player) {
    //       player.dispose();
    //     }
    //   };
    // }, [videoUrl, videoRef]);

//     const handleMouseDown = (e) => {
//       isDragging.current = true;
//       updateTimeFromMouse(e);
//     };

//     const handleMouseMove = (e) => {
//       if (isDragging.current) {
//         updateTimeFromMouse(e);
//       }
//     };

//     const handleMouseUp = () => {
//       isDragging.current = false;
//     };

//     const updateTimeFromMouse = (e) => {
//       if (timelineRef.current) {
//         const rect = timelineRef.current.getBoundingClientRect();
//         const x = e.clientX - rect.left;
//         const percentage = Math.min(Math.max(x / rect.width, 0), 1);
//         onTimeChange(percentage * duration);
//       }
//     };

//     const timeMarkers = useMemo(() => {
//       return Array.from(
//         { length: Math.ceil(duration / 5) },
//         (_, i) => (i + 1) * 5
//       );
//     }, [duration]);

//     const pixelsPerSecond = 100 * zoom;
//     const totalWidth = duration * pixelsPerSecond;

//     return (
//       <div className="flex flex-col gap-2 bg-background border rounded-lg p-4">
//         <div className="flex items-center justify-between px-4">
//           <span className="text-sm">Zoom</span>
//           <Slider
//             value={[zoom]}
//             min={0.1}
//             max={2}
//             step={0.1}
//             onValueChange={(value) => setZoom(value[0])}
//             className="w-32"
//           />
//         </div>

//         <div className="relative h-6 border-b">
//           {timeMarkers.map((time) => (
//             <div
//               key={time}
//               className="absolute h-full border-l text-xs"
//               style={{ left: time * pixelsPerSecond }}
//             >
//               <span className="ml-1">{time}s</span>
//             </div>
//           ))}
//         </div>

//         <div
//           ref={timelineRef}
//           className="relative"
//           style={{ width: totalWidth }}
//           onMouseDown={handleMouseDown}
//           onMouseMove={handleMouseMove}
//           onMouseUp={handleMouseUp}
//           onMouseLeave={handleMouseUp}
//         >
//           <div
//             className="absolute top-0 bottom-0 w-px bg-primary z-50"
//             style={{ left: currentTime * pixelsPerSecond }}
//           />

//           {isLoading ? (
//             <div className="flex justify-center items-center h-full">
//               <span>Loading...</span>
//             </div>
//           ) : (
//             <div className="absolute inset-0 flex">
//               {frames.map((frame, index) => (
//                 <img
//                   key={index}
//                   src={frame}
//                   alt={`Frame ${index + 1}`}
//                   className="h-full object-cover flex-shrink-0"
//                   style={{ width: `${100 / frames.length}%` }}
//                 />
//               ))}
//             </div>
//           )}

//           <AnimatePresence>
//             <Reorder.Group
//               axis="y"
//               values={captions}
//               onReorder={() => {}}
//               className="relative"
//             >
//               {captions.map((caption, index) => (
//                 <Reorder.Item
//                   key={caption.id}
//                   value={caption}
//                   dragListener={false}
//                 >
//                   <motion.div
//                     className="absolute h-16 rounded-md flex items-center gap-2 p-2 select-none bg-accent border border-border"
//                     style={{
//                       left: (caption.timeStart / duration) * totalWidth,
//                       width:
//                         ((caption.timeEnd - caption.timeStart) / duration) *
//                         totalWidth,
//                     }}
//                   >
//                     <GripVertical className="w-4 h-4 text-muted-foreground" />
//                     <span className="text-sm font-medium truncate">
//                       {caption.value}
//                     </span>
//                   </motion.div>
//                 </Reorder.Item>
//               ))}
//             </Reorder.Group>
//           </AnimatePresence>
//         </div>
//       </div>
//     );
//   }
// );

// export default VideoTimeline;
