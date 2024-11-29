import React, { useRef, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { secondsToPixels } from '../../utils/time';

 function FramePreviews({ 
  videoSrc, 
  duration, 
  currentTime, 
  pixelsPerSecond, 
  onSeek 
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [frames, setFrames] = useState([]);
  const width = Math.max(duration * pixelsPerSecond, 1000);
  const frameHeight = 56;
  const frameInterval = 1; // Capture frame every second

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !duration || !videoSrc) return;

    const captureFrames = async () => {
      const newFrames = [];
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return;

      // Set canvas size to match desired frame size
      canvas.width = pixelsPerSecond;
      canvas.height = frameHeight;

      // Load video metadata
      await new Promise((resolve) => {
        video.addEventListener('loadedmetadata', () => resolve(), { once: true });
        video.src = videoSrc;
      });

      // Enable CORS for the video element
      video.crossOrigin = "anonymous";

      for (let time = 0; time < duration; time += frameInterval) {
        // Set video time and wait for it to be ready
        video.currentTime = time;
        await new Promise((resolve) => {
          video.addEventListener('seeked', () => resolve(), { once: true });
        });

        // Draw the current frame to canvas
        ctx.drawImage(video, 0, 0, pixelsPerSecond, frameHeight);
        
        try {
          // Convert canvas to data URL
          const frameDataUrl = canvas.toDataURL('image/jpeg', 0.5);
          newFrames.push(frameDataUrl);
        } catch (error) {
          console.error('Error capturing frame:', error);
        }
      }

      setFrames(newFrames);
    };

    captureFrames();

    return () => {
      if (video) {
        video.src = '';
        video.load();
      }
    };
  }, [videoSrc, duration, pixelsPerSecond, frameHeight]);

  const handlePreviewClick = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + containerRef.current.scrollLeft;
    const time = x / pixelsPerSecond;
    if (time >= 0 && time <= duration) {
      onSeek(time);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative overflow-x-auto" 
      style={{ height: `${frameHeight}px` }}
      onClick={handlePreviewClick}
    >
      <div 
        className="flex" 
        style={{ 
          width: `${width}px`, 
          height: `${frameHeight}px`,
          backgroundColor: '#1a1a1a'
        }}
      >
        {frames.map((frameDataUrl, index) => (
          <div
            key={index}
            style={{
              width: `${pixelsPerSecond}px`,
              height: `${frameHeight}px`,
              position: 'relative',
              borderRight: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <img 
              src={frameDataUrl}
              alt={`Frame ${index}`}
              className="w-full h-full object-cover"
              style={{ imageRendering: 'crisp-edges' }}
            />
            <span 
              className="absolute bottom-1 left-1 text-xs text-white bg-black bg-opacity-50 px-1 rounded"
              style={{ fontSize: '8px' }}
            >
              {index * frameInterval}s
            </span>
          </div>
        ))}
      </div>
      <div
        className="absolute top-0 w-0.5 h-full bg-black  pointer-events-none"
        style={{ left: `${secondsToPixels(currentTime, pixelsPerSecond)}px` }}
      />
      <video 
        ref={videoRef} 
        className="hidden"
        crossOrigin="anonymous"
      />
    </div>
  );
}
export default FramePreviews;
FramePreviews.propTypes = {
  videoSrc: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  currentTime: PropTypes.number.isRequired,
  pixelsPerSecond: PropTypes.number.isRequired,
  onSeek: PropTypes.func.isRequired
};
