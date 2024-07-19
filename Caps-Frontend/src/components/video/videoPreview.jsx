import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import useAppStore from "@/store";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { Hidden } from "@mui/material";

const StyledVideo = styled.video`
  ${
    "" /* border: none;
  border-radius: 20px;
  height: ${(props) =>
    props.isMobile ? "480px" : props.isTablet ? "500px" : "600px"};
  max-width: 350px;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &::-webkit-media-controls-fullscreen-button,
  &::-webkit-media-controls-more-button {
    display: none;
  } */
  }
  border: none;
  border-radius: 20px;
  height: ${(props) =>
    props.isMobile ? "480px" : props.isTablet ? "500px" : "600px"};
  max-width: 350px;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &::-webkit-media-controls-fullscreen-button,
  &::-webkit-media-controls-more-button {
    display: none;
  }
`;

const OverlayText = styled.span`
  position: absolute;
  top: 70%;
  left: 50%;
  margin: 0px;
  /* border:1px solid black; */
  width: ${(props) =>
    props.isMobile ? "150px" : props.isTablet ? "170px" : "170px"};
  text-align: center;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 24px;
  box-sizing: border-box;
  color: ${(props) => props.color || "white"};
`;
const array = [
  {
    number: 1,
    startTime: "00:00:00,570",
    endTime: "00:00:03,040",
    text: "It's so much.",
  },
  {
    number: 2,
    startTime: "00:00:04,370",
    endTime: "00:00:05,902",
    text: "We never tried to",
  },
  {
    number: 3,
    startTime: "00:00:05,956",
    endTime: "00:00:08,202",
    text: "make it the male",
  },
  {
    number: 4,
    startTime: "00:00:08,266",
    endTime: "00:00:09,562",
    text: "version of a female",
  },
  {
    number: 5,
    startTime: "00:00:09,626",
    endTime: "00:00:10,974",
    text: "type of thing. She",
  },
  {
    number: 6,
    startTime: "00:00:11,012",
    endTime: "00:00:12,366",
    text: "is who she is for",
  },
  {
    number: 7,
    startTime: "00:00:12,388",
    endTime: "00:00:13,422",
    text: "good and for bad.",
  },
  {
    number: 8,
    startTime: "00:00:13,556",
    endTime: "00:00:14,894",
    text: "Layered and all",
  },
  {
    number: 9,
    startTime: "00:00:14,932",
    endTime: "00:00:15,646",
    text: "these things that",
  },
  {
    number: 10,
    startTime: "00:00:15,668",
    endTime: "00:00:16,750",
    text: "I'm afraid to say.",
  },
  {
    number: 11,
    startTime: "00:00:16,820",
    endTime: "00:00:17,854",
    text: "Let's let you watch",
  },
  {
    number: 12,
    startTime: "00:00:17,892",
    endTime: "00:00:18,766",
    text: "it and you tell me",
  },
  {
    number: 13,
    startTime: "00:00:18,788",
    endTime: "00:00:19,710",
    text: "what you thought.",
  },
  {
    number: 14,
    startTime: "00:00:19,860",
    endTime: "00:00:20,860",
    text: "But it's been.",
  },
];

const VideoPreview = ({
  inputVideo,
  caption,
  style,
  color,
  video,
  position,
}) => {
  console.log("Received Style in VideoPreview:", position);

  const captionStyles = useAppStore((state) => state?.captionStyles);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const videoRef = useRef(null);
  const [currentText, setCurrentText] = useState(null);
  const textItems = caption;
  const [showControls, setShowControls] = useState(false);
  const editControls = useAppStore((state) => state?.editControls);
  const captionColors = useAppStore((state) => state?.captionColors);
  useEffect(() => {
    const videoElement = videoRef.current;
    // const parseTime = (timeString) => {
    //   const [minutes, seconds] = timeString.split(".").map(parseFloat);
    //   return minutes * 60 + seconds;
    // };
    // const parseTime = (timeString) => {
    //   return parseFloat(timeString);
    // };
    // const handleTimeUpdate = () => {
    //   const currentTime = videoRef?.current?.currentTime;
    //   if (currentTime !== undefined && currentTime !== null) {
    //     const activeText = textItems.find((item) => {
    //       const startTimeInSeconds = parseTime(item.timeStart);
    //       const endTimeInSeconds = parseTime(item.timeEnd);
    //       return (
    //         currentTime >= startTimeInSeconds && currentTime <= endTimeInSeconds
    //       );
    //     });

    //     //console.log("Active text found:", activeText);

    //     if (activeText) {
    //       setCurrentText(activeText?.value || null);
    //     } else {
    //       setCurrentText("");
    //     }
    //   }
    // };
    // Function to parse time in the format 'HH:MM:SS,mmm' to seconds
    const parseTime = (timeString) => {
      const [hours, minutes, secondsMillis] = timeString.split(":");
      const [seconds, millis] = secondsMillis.split(",");
      return (
        parseInt(hours, 10) * 3600 +
        parseInt(minutes, 10) * 60 +
        parseInt(seconds, 10) +
        parseInt(millis, 10) / 1000
      );
    };

    const handleTimeUpdate = () => {
      const currentTime = videoRef?.current?.currentTime;
      if (currentTime !== undefined && currentTime !== null) {
        const activeText = textItems.find((item) => {
          const startTimeInSeconds = parseTime(item.timeStart);
          const endTimeInSeconds = parseTime(item.timeEnd);
          return (
            currentTime >= startTimeInSeconds && currentTime <= endTimeInSeconds
          );
        });

        console.log("Active text found:", activeText);

        if (activeText) {
          setCurrentText(activeText?.value || null);
        } else {
          setCurrentText("");
        }
      }
    };
    // videoElement?.addEventListener("timeupdate", handleTimeUpdate);

    // return () => {
    //   videoElement?.removeEventListener("timeupdate", handleTimeUpdate);
    // };

    if (videoElement) {
      videoElement.addEventListener("timeupdate", handleTimeUpdate);
    }

    return () => {
      if (videoElement) {
        videoElement.removeEventListener("timeupdate", handleTimeUpdate);
      }
    };
  }, [textItems]);

  const handleLoadedMetadata = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.play();
    }
  };

  useEffect(() => {
    if (inputVideo?.caption?.length !== 0) {
      handleLoadedMetadata();
    }
  }, [inputVideo?.caption]);

  let captionStyle = captionStyles[3 - 1]?.style;
  console.log(currentText);
  const handleMouseEnter = () => {
    setShowControls(true);
  };

  const handleMouseLeave = () => {
    setShowControls(false);
  };
  const [overlayPosition, setOverlayPosition] = useState({ top: 70, left: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Calculate max top and left values based on video dimensions
  const calculateMaxPosition = () => {
    if (!videoRef.current) return { maxWidth: 0, maxHeight: 0 };

    const video = videoRef.current;
    const videoRect = video.getBoundingClientRect();
    const maxWidth = videoRect.width - 170; // Adjust based on OverlayText width
    const maxHeight = videoRect.height - 50; // Adjust based on OverlayText height
    const maxLeft = maxWidth - 170; // Adjust based on OverlayText width
    const maxTop = maxHeight - 50; // Adjust based on OverlayText height
    return { maxWidth, maxHeight, maxLeft, maxTop };
  };

  const handleOverlayMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const { maxWidth, maxHeight, maxLeft, maxTop } = calculateMaxPosition();
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    let newLeft = overlayPosition.left + deltaX;
    let newTop = overlayPosition.top + deltaY;

    // Ensure overlay text stays within video bounds
    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));

    setOverlayPosition({ left: newLeft, top: newTop });
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const templateThemes = {
    0: {
      Theme:
        "Style: Default,Della,18,&H0000ffff,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,1,1.5,2,10,10,60,0",
    },
    1: {
      Theme:
        "Style: Default,Gilroy,18,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,10,10,60,0",
    },
    2: {
      Theme:
        "Style: Default,ClashD,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,60,0",
    },
    3: {
      Theme:
        "Style: Default,ClashG,18,&H00000000,&H00000000,&H0001DBFF,&H00A805A7,0,0,0,0,100,100,0,0,3,4,0,2,10,10,60,128",
    },
    4: {
      Theme:
        "Style: Default,WorkSans,25,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,28,28,67,0",
    },
    5: {
      Theme:
        "Style: Default,ThiccBoi,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.5,5.5,2,28,28,400,0",
    },
  };
  const fontStyles = [
    { fontFamily: "Della" },
    { fontFamily: "Gilroy" },
    { fontFamily: "ClashD" },
    { fontFamily: "ClashG" },
    { fontFamily: "WorkSans" },
    { fontFamily: "ThiccBoi" },
  ];

  const [videoDimensions, setVideoDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (videoRef.current) {
      const { clientWidth, clientHeight } = videoRef.current;
      setVideoDimensions({ width: clientWidth, height: clientHeight });
    }
  }, [video]);

  const textWidth = 100; // Approximate width of the text; adjust as needed
  const textHeight = 50; // Approximate height of the text; adjust as needed

  const centerX = (videoDimensions.width - textWidth) / 2; // Center the text horizontally
  const maxY = videoDimensions.height - textHeight; // Maximum Y position to keep text inside the video bounds
  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        transition: "transform 0.3s ease-out, scale 0.2s ease-out",
        overflow: Hidden,
        scale:
          editControls.selectedControl !== ("" || "downloadVideo")
            ? isMobile
              ? ".7"
              : "1"
            : "1",
        transform:
          editControls.selectedControl !== ("" || "downloadVideo")
            ? isMobile
              ? "translateY(-120px)"
              : "translateX(-10px)"
            : "none",
      }}
    >
      <StyledVideo
        ref={videoRef}
        isMobile={isMobile}
        isTablet={isTablet}
        controls={showControls}
        playsInline
        preload="auto"
        muted
        loop
        disablePictureInPicture
        controlsList="nodownload noplaybackrate"
        src={video}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
      {currentText && (
        <OverlayText
          isMobile={isMobile}
          isTablet={isTablet}
          style={{
            ...style,
            color,
            left: `155px`, // Center horizontally
            top: `${Math.min(Math.max(position.y, 0), maxY)}px`, // Adjust vertically with constraints
          }}
        >
          {currentText}
        </OverlayText>
      )}
    </div>
  );
};

export default VideoPreview;

const templateThemes = {
  0: {
    Theme:
      "Style: Default,Della,18,&H0000ffff,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,1,1.5,2,10,10,60,0",
  },
  1: {
    Theme:
      "Style: Default,Gilroy,18,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,10,10,60,0",
  },
  2: {
    Theme:
      "Style: Default,ClashD,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,60,0",
  },
  3: {
    Theme:
      "Style: Default,ClashG,18,&H00000000,&H00000000,&H0001DBFF,&H00A805A7,0,0,0,0,100,100,0,0,3,4,0,2,10,10,60,128",
  },
  4: {
    Theme:
      "Style: Default,WorkSans,25,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,28,28,67,0",
  },
  5: {
    Theme:
      "Style: Default,ThiccBoi,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.5,5.5,2,28,28,400,0",
  },
};

//   top={overlayPosition.top}
// left={overlayPosition.left}
// onMouseDown={handleOverlayMouseDown}
// onTouchStart={handleOverlayMouseDown}
