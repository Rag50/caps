import React, { forwardRef, useState, useEffect } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";

const VideoTimeline = forwardRef(({ videoUrl, videoRef,currentTime }) => {
  const [frames, setFrames] = useState([]);
  const frameCount = 30;
  console.log("currentTime :",currentTime)
  useEffect(() => {
    if (!videoRef.current) return;
    
    const player = videojs(videoRef.current, {
      controls: false,
      autoplay: false,
      preload: "auto",
      html5: {
        crossOrigin: "anonymous",
      },
    });

    const captureFrames = async () => {
      const duration = player.duration();
      
      if (!duration) {
        console.error("Video duration is not available.");
        return;
      }
      const interval = duration / frameCount;
      const frameData = [];

      for (let i = 0; i < frameCount; i++) {
        player.currentTime(i * interval);
        await new Promise((resolve) => {
          player.one("seeked", () => {
            const canvas = document.createElement("canvas");
            canvas.width = 160;
            canvas.height = 90;
            const context = canvas.getContext("2d");
            const videoElement = player.el().querySelector("video");

            if (videoElement) {
              context.drawImage(
                videoElement,
                0,
                0,
                canvas.width,
                canvas.height
              );
              frameData.push(canvas.toDataURL("image/jpeg"));
            }
            resolve();
          });
        });
      }

      setFrames(frameData);
    };

    player.on("loadedmetadata", captureFrames);

    return () => {
      if (player) {
        player.dispose();
      }
    };
  }, [videoUrl, videoRef]);

  return (
    <div>
      <video ref={videoRef} className="video-js hidden" crossOrigin="anonymous">
        <source src={videoUrl} type="video/mp4" />
      </video>
      <div className="flex overflow-x-auto items-center gap-1 p-2 border border-gray-300 rounded-lg bg-gray-100">
        {frames.map((frame, index) => (
          <img
            key={index}
            src={frame}
            alt={`Frame ${index}`}
            className="w-15 h-12 object-cover cursor-pointer border border-gray-200 rounded"
          />
        ))}
      </div>
    </div>
  );
});

export default VideoTimeline;
