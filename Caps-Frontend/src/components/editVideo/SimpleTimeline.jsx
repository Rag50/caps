import React, { useRef, useState, useEffect } from 'react';
import { useCurrentPlayerFrame } from '../../hooks/useCurrentPlayerFrame';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const SimpleTimeline = ({ playerRef, durationInFrames, fps, isMuted, setIsMuted }) => {
    const frame = useCurrentPlayerFrame(playerRef);
    const progressBarRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    // Sync play state with player
    useEffect(() => {
        const player = playerRef.current;
        if (!player) return;

        const onPlay = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);

        player.addEventListener('play', onPlay);
        player.addEventListener('pause', onPause);

        return () => {
            player.removeEventListener('play', onPlay);
            player.removeEventListener('pause', onPause);
        };
    }, [playerRef]);

    const togglePlay = () => {
        if (!playerRef.current) return;
        if (isPlaying) {
            playerRef.current.pause();
        } else {
            playerRef.current.play();
        }
    };

    const handleSeek = (e) => {
        if (!progressBarRef.current || !playerRef.current) return;
        const rect = progressBarRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = x / rect.width;
        const targetFrame = Math.round(percent * durationInFrames);
        playerRef.current.seekTo(targetFrame);
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        handleSeek(e);
    };

    const handleMouseMove = (e) => {
        if (isDragging) {
            handleSeek(e);
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    const progress = durationInFrames > 0 ? (frame / durationInFrames) * 100 : 0;

    const formatTime = (f) => {
        const seconds = f / fps;
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="w-full p-4 flex flex-col gap-2 bg-white dark:bg-black rounded-lg shadow-sm border border-gray-100 dark:border-gray-800">
             <div className="flex justify-between items-center">
                {/* Empty space on left for balance */}
                <div className="w-10"></div>
                
                {/* Time Display with Play/Pause in center */}
                <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{formatTime(frame)}</span>
                    <button 
                        onClick={togglePlay}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                    >
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <span className="text-lg font-bold text-gray-600 dark:text-gray-400">{formatTime(durationInFrames)}</span>
                </div>
                
                {/* Volume Control on right end */}
                <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
            </div>
            <div
                ref={progressBarRef}
                onMouseDown={handleMouseDown}
                className="relative h-6 cursor-pointer flex items-center group"
            >
                {/* Track */}
                <div className="absolute w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full" />
                
                {/* Progress */}
                <div 
                    className="absolute h-1 bg-black dark:bg-white rounded-full" 
                    style={{ width: `${progress}%` }} 
                />
                
                {/* Thumb */}
                <div 
                    className="absolute w-4 h-4 bg-white border-4 border-black dark:border-gray-500 dark:border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-transform group-hover:scale-110"
                    style={{ left: `${progress}%` }}
                />
            </div>
        </div>
    );
};

export default SimpleTimeline;
