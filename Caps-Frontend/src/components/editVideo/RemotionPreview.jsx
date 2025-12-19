"use client";

import React, { useRef, useEffect } from "react";
import { Player } from "@remotion/player";
import { SubtitleRenderer } from "../../remotion/SubtitleRenderer";
import { staticFile } from "remotion";
import SimpleTimeline from "./SimpleTimeline";

// Helper to parse SRT time string to seconds
const parseTime = (time) => {
    if (typeof time === 'number') return time;
    if (typeof time !== 'string') return 0;
    const [h, m, s] = time.split(':');
    const [sec, ms] = s.split(',');
    return Number(h) * 3600 + Number(m) * 60 + Number(sec) + Number(ms) / 1000;
};

const RemotionPreview = React.forwardRef(({
    subtitles,
    style,
    durationInFrames,
    fps,
    videoSrc,
    setDuration,
    isMuted,
    watermarkType,
    isBottomSheetOpen
}, ref) => {
    // Load video metadata to get duration
    // console.log("RemotionPreview style", style);
    useEffect(() => {
        if (!videoSrc) return;
        const video = document.createElement('video');
        video.src = videoSrc;
        video.onloadedmetadata = () => {
            if (setDuration) {
                setDuration(video.duration);
            }
        };
    }, [videoSrc, setDuration]);

    // Ensure subtitles have numeric start/end times
    const normalizedSubtitles = React.useMemo(() => {
        return (subtitles || []).map(s => ({
            ...s,
            startTime: typeof s.startSeconds === 'number' ? s.startSeconds : parseTime(s.startTime),
            endTime: typeof s.endSeconds === 'number' ? s.endSeconds : parseTime(s.endTime)
        }));
    }, [subtitles]);

    return (
        <div 
        // className="border-4 border-green-500"
        style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: isBottomSheetOpen ? 'none' : 'auto',
        }}>
            <div
            // className="border-4 border-red-500"
            style={{
                width: 'auto',
                height: '100%',
                aspectRatio: '9/16',
                borderRadius: 8,
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                overflow: 'hidden'
            }}>
                <Player
                    // className="border-4 border-blue-500"
                    ref={ref}
                    component={SubtitleRenderer}
                    inputProps={{
                        videoSrc: videoSrc || staticFile("test.mp4"),
                        subtitles: normalizedSubtitles,
                        style: style,
                        watermarkType: watermarkType || 'free'
                    }}
                    durationInFrames={durationInFrames}
                    compositionWidth={1080}
                    compositionHeight={1920}
                    fps={fps}
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                    controls={false}
                    clickToPlay={!isBottomSheetOpen}
                    muted={isMuted}
                />
            </div>
        </div>
    );
});

export default RemotionPreview;
