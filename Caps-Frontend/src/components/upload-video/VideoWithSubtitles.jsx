import React, { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import srtParser2 from 'srt-parser-2';

const VideoWithSubtitles = ({ videoUrl, srtUrl, style, color, position }) => {
    videoUrl = `https://prod.capsaibackend.top/${videoUrl}`;
    srtUrl = srtUrl.replace('/home/ubuntu/aws-deploy/whisper-backend', 'https://prod.capsaibackend.top')
    console.log(srtUrl, "srttttttttttttt", videoUrl, "vid");
    const [subtitles, setSubtitles] = useState([]);
    const [currentSubtitle, setCurrentSubtitle] = useState('');
    const playerRef = useRef(null);

    useEffect(() => {
        const fetchSubtitles = async () => {
            try {
                const response = await fetch(srtUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.text();
                console.log('SRT data:', data);  // Log the raw SRT data

                const parser = new srtParser2();
                const parsedSubtitles = parser.fromSrt(data);
                console.log('Parsed subtitles:', parsedSubtitles);  // Log parsed subtitles

                setSubtitles(parsedSubtitles);
            } catch (error) {
                console.error('Error fetching or parsing SRT file:', error);
            }
        };

        fetchSubtitles();
    }, [srtUrl]);

    const handleProgress = ({ playedSeconds }) => {
        if (!subtitles.length) return;

        // Debugging: Log played seconds and available subtitles
        console.log('Played seconds:', playedSeconds);
        console.log('Available subtitles:', subtitles);

        const current = subtitles.find(
            (sub) =>
                playedSeconds >= sub.startSeconds &&
                playedSeconds <= sub.endSeconds
        );

        // Debugging: Log the current subtitle found
        console.log('Current subtitle found:', current);
        setCurrentSubtitle(current ? current.text : '');
    };

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <ReactPlayer
                url={videoUrl}
                controls
                ref={playerRef}
                onProgress={handleProgress}
                width="100%"
                height="100%"
                progressInterval={1}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: position.y,
                    textAlign: 'center',
                    width: '100%',
                    color: color,
                    fontFamily: style,
                    textShadow: '2px 2px 4px black',
                    fontSize: '30px',
                }}
            >
                {currentSubtitle}
            </div>
        </div>
    );
};

export default VideoWithSubtitles;
