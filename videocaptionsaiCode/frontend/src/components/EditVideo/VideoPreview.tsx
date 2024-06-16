import { useIsMobile, useIsTablet } from '@/hooks/useMediaQuery';
import useAppStore from '@/store';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';





const StyledVideo = styled.video<{ isSelected?: boolean, isMobile?: boolean, isTablet?: boolean }>`
 
  border:none;
  border-radius: 20px;
  height: ${(props) => (props.isMobile ? '480px' : props.isTablet ? '500px' : '600px')};
  max-width: 350px;
  cursor: pointer;
  transition: border-color 0.3s ease;

&::-webkit-media-controls-fullscreen-button,::-webkit-media-controls-more-button{
    display: none;
};
  
  `;

const OverlayText = styled.span<{isMobile?: boolean, isTablet?: boolean }>`
  position: absolute;
  top: 70%;
  left: 50%;
  margin:0px;
  /* border:1px solid black; */
  width: ${(props) => (props.isMobile ? '150px' : props.isTablet ? '170px' : '170px')};;
  text-align: center;
  transform: translate(-50%, -50%);
  color: white; 
  font-size: 24px; 
  box-sizing: border-box;
`;

interface TextItem {
    number: number;
    startTime: string;
    endTime: string;
    text: string;
}

const array = [{ number: 1, startTime: '00:00:00,570', endTime: '00:00:03,040', text: "It's so much." },
{ number: 2, startTime: '00:00:04,370', endTime: '00:00:05,902', text: 'We never tried to' },
{ number: 3, startTime: '00:00:05,956', endTime: '00:00:08,202', text: 'make it the male' },
{ number: 4, startTime: '00:00:08,266', endTime: '00:00:09,562', text: 'version of a female' },
{ number: 5, startTime: '00:00:09,626', endTime: '00:00:10,974', text: 'type of thing. She' },
{ number: 6, startTime: '00:00:11,012', endTime: '00:00:12,366', text: 'is who she is for' },
{ number: 7, startTime: '00:00:12,388', endTime: '00:00:13,422', text: 'good and for bad.' },
{ number: 8, startTime: '00:00:13,556', endTime: '00:00:14,894', text: 'Layered and all' },
{ number: 9, startTime: '00:00:14,932', endTime: '00:00:15,646', text: 'these things that' },
{ number: 10, startTime: '00:00:15,668', endTime: '00:00:16,750', text: "I'm afraid to say." },
{ number: 11, startTime: '00:00:16,820', endTime: '00:00:17,854', text: "Let's let you watch" },
{ number: 12, startTime: '00:00:17,892', endTime: '00:00:18,766', text: 'it and you tell me' },
{ number: 13, startTime: '00:00:18,788', endTime: '00:00:19,710', text: 'what you thought.' },
{ number: 14, startTime: '00:00:19,860', endTime: '00:00:20,860', text: "But it's been." }]

const VideoPreview = () => {
    const inputVideo = useAppStore(({ inputVideo }: any) => inputVideo)
    const captionStyles = useAppStore((state: any) => state?.captionStyles);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [currentText, setCurrentText] = useState<string | null>(null);
    const textItems: TextItem[] =inputVideo?.transcript
    const [showControls, setShowControls] = useState(false);
    const editControls = useAppStore((state: any) => state?.editControls);


    // useEffect(() => {
    //     setCurrentText(inputVideo?.transcript[0]?.text);
    // }, [inputVideo.transcript])

    useEffect(() => {
        const videoElement = videoRef.current;

        const parseTime = (timeString: string): number => {
            const [hours, minutes, seconds] = timeString.split(':').map(parseFloat);
            return hours * 3600 + minutes * 60 + seconds;
        };
        const handleTimeUpdate = () => {
            const currentTime = videoElement?.currentTime;

            if (currentTime) {
                const activeText = textItems?.find(
                    (item) =>
                        parseTime(item.startTime) <= currentTime &&
                        parseTime(item.endTime) >= currentTime
                );

                setCurrentText(activeText?.text || null);
            }
        };


        videoElement?.addEventListener('timeupdate', handleTimeUpdate);

        return () => {
            videoElement?.removeEventListener('timeupdate', handleTimeUpdate);
        };
    }, [textItems]);

    const handleLoadedMetadata = () => {
        const videoElement = videoRef.current;
        if (videoElement) {
            videoElement.play(); // Auto-play the video when metadata is loaded
        }
    };
    useEffect(() => {
        if (inputVideo?.transcript?.length !== 0) {

            handleLoadedMetadata()
        }
    }, [inputVideo?.transcript])

    const handleMouseEnter = () => {
        setShowControls(true);
    };

    const handleMouseLeave = () => {
        setShowControls(false);
    };

    let captionStyle = captionStyles[inputVideo?.template - 1]?.style
    return (
        <div
            style={{ position: 'relative',
                display: 'inline-block',
                transition: 'transform 0.3s ease-out, scale 0.2s ease-out',
                scale: editControls.selectedControl!==(''||'downloadVideo') ?isMobile?'.7': '1' : '1',
                transform: editControls.selectedControl!==(''||'downloadVideo') ?isMobile?'translateY(-120px)': 'translateX(-10px)' : 'none',
            //border: '1px solid black',
 }}
        >
            <StyledVideo
                ref={videoRef}
                isMobile={isMobile}
                isTablet={isTablet}
                controls={showControls}
                playsInline
                preload='auto'
                muted
                loop
                disablePictureInPicture
                controlsList="nodownload noplaybackrate"
                src={inputVideo?.url}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            />
            {currentText &&
                <OverlayText isMobile={isMobile}
                    isTablet={isTablet} style={{ ...captionStyle,color:inputVideo?.captionColor||captionStyle.color }} >
                    {currentText}
                </OverlayText>
            }
        </div>
    );
};

export default VideoPreview;