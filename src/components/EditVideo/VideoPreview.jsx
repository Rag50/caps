import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';
import useAppStore from '../../store';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';





const StyledVideo = styled.video`
 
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

const OverlayText = styled.span`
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




const VideoPreview = () => {
    const inputVideo = useAppStore(({ inputVideo }) => inputVideo)
    const captionStyles = useAppStore((state) => state?.captionStyles);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();
    const videoRef = useRef(null);
    const [currentText, setCurrentText] = useState(null);
    const textItems=inputVideo?.transcript
    const [showControls, setShowControls] = useState(false);
    const editControls = useAppStore((state) => state?.editControls);


    // useEffect(() => {
    //     setCurrentText(inputVideo?.transcript[0]?.text);
    // }, [inputVideo.transcript])

    useEffect(() => {
        const videoElement = videoRef.current;

        const parseTime = (timeString) => {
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