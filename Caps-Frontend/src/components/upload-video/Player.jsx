"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
import VideoCaptionComponents from "../../components/video/common/VideoCaptionComponents";
import fontDella from "../../assets/video/font_della.png";
import fontGilroy from "../../assets/video/font_gilroy.png";
import fontClashD from "../../assets/video/font_clashD.png";
import fontClashG from "../../assets/video/font_clashG.png";
import fontWorksans from "../../assets/video/font_worksans.png";
import fontThiccboi from "../../assets/video/font_thiccboi.png";
import rgbImage from "../../assets/video/rgb.png";
import VideoPreview from "../video/videoPreview";
import useAppStore from "@/store";
import VideoWithSubtitles from "./VideoWithSubtitles";
import styled from "styled-components";
import axios from "axios";
const captionsData = [
  { start: "0.00", end: "0.15", value: "Success is everywhere" },
  { start: "0.16", end: "0.31", value: "Success is everywhere" },
  { start: "0.32", end: "0.47", value: "Success is everywhere" },
  { start: "0.48", end: "1.03", value: "Success is everywhere" },
  { start: "1.04", end: "1.19", value: "Success is everywhere" },
  { start: "1.20", end: "1.35", value: "Success is everywhere" },
];
const Slider = styled.input`
  width: 100%;
`;

const Player = ({ transcriptions, inputVideo, srt, raw }) => {
  const [captions, setCaptions] = useState(transcriptions || captionsData);
  const [currentCaption, setCurrentCaption] = useState(0);
  const videoStyle = {
    maxWidth: "100%",
    height: "363px",
    width: "204px",
  };
  const videoStyleDesktop = {
    height: "564px",
    width: "317px",
  };
  const [videoOptionSession, setVideoOptionSession] = useState(
    sessionStorage.getItem("videoOption") || addOptions[0]
  );

  const [selectedFont, setSelectedFont] = useState(null);
  const [color, setColor] = useState("#ffffff");
  const [selectedStyle, setSelectedStyle] = useState({});

  const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    console.log("Selected Style:", style);
    setSelectedStyle(style);
    console.log(style);
  };
  console.log("Selected Style State:", JSON.stringify(selectedStyle, null, 2));
  const handleColorChange = (color) => {
    console.log(color, "sel color");
    setColor(color);
  };

  const handleDelete = (index) => {
    const updatedCaptions = captions.filter((_, i) => i !== index);
    setCaptions(updatedCaptions);
  };
  const handleEdit = (index) => {
    const newvalue = prompt("Edit caption value:", captions[index].value);
    if (newvalue !== null) {
      const updatedCaptions = captions.map((caption, i) =>
        i === index ? { ...caption, value: newvalue } : caption
      );
      setCaptions(updatedCaptions);
    }
  };
  const handleAdd = () => {
    const start = prompt("Enter start time (e.g., 1.36):");
    const end = prompt("Enter end time (e.g., 1.51):");
    const value = prompt("Enter caption value:");
    if (start && end && value) {
      const newCaption = { start, end, value };
      setCaptions([...captions, newCaption]);
    }
  };
  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };
  const handleClick = () => {
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.style.display = "none";
    colorInput.addEventListener("input", handleColorChange);
    document.body.appendChild(colorInput);
    colorInput.click();
  };
  const fonts = [
    fontDella,
    fontGilroy,
    fontClashD,
    fontClashG,
    fontWorksans,
    fontThiccboi,
  ];
  const captionColors = [
    { color: "#ffffff" },
    { color: "#f44336" },
    { color: "#e91e62" },
    { color: "#9b27b0" },
    { color: "#683ab7" },
    { color: "#3f51b5" },
    { color: "#2194f3" },
    { color: "#03A9F4" },
    { color: "#00BCD4" },
    { color: "#009688" },
    { color: "#4CAF50" },
    { color: "#8BC34A" },
    { color: "#FFEB3B" },
    { color: "#FFC107" },
    { color: "#FF9800" },
    { color: "#FF5722" },
    { color: "#795548" },
    { color: "#9E9E9E" },
    { color: "#607D8B" },
    { color: "#000000" },
  ];
  const captionStyles = [
    {
      tempNo: 1,
      style: {
        fontFamily: "var(--robotoblack)",
        fontSize: "25px",
        color: "#ffff00",
        transform: "translate(-50%, -50%) scale(1.2)",
        textShadow: "2px 2px 0px rgba(0,0,0)",
        WebkitTextStrokeWidth: "0.03em",
        WebkitTextStrokeColor: "black",
      },
    },
    {
      tempNo: 2,
      style: {
        fontFamily: "var(--robotoblack)",
        fontSize: "18px",
        color: "#FFFFFF",
        borderRadius: "2px",
        transform: "translate(-50%, -50%) scale(1)",
        opacity: 1,
        letterSpacing: "1px",
        textShadow: "0px 0px 2px rgba(0, 0, 0, 0)",
        WebkitTextStrokeWidth: "0px",
        WebkitTextStrokeColor: "rgba(0, 0, 0, 0)",
      },
    },
    {
      tempNo: 3,
      style: {
        fontFamily: "var(--komika)",
        fontSize: "24px",
        color: "#FFFFFF",
        textShadow:
          "-0.06em 0 black, 0 0.06em black, 1px 0 black, 0 -0.06em black",
        WebkitTextStrokeWidth: "1px",
        WebkitTextStrokeColor: "black",
      },
    },
    {
      tempNo: 4,
      style: {
        fontFamily: "var(--robotoblack)",
        fontSize: "18px",
        color: "#000000",
        backgroundColor: "#FFD100",
        paddingTop: "10px",
        paddingBottom: "10px",
        borderRadius: "1px",
        transform: "translate(-50%, -50%) scale(1.2)",
        opacity: 1,
        letterSpacing: "1px",
        WebkitTextStrokeWidth: "0px",
      },
    },
    {
      tempNo: 5,
      style: {
        fontFamily: "var(--thebold)",
        fontSize: "18px",
        color: "#ffffff",
        transform: "translate(-50%, -50%) scale(1.8)",
        opacity: 1,
        WebkitTextStroke: "0.02em black ",
        textShadow:
          "-0.05em -0.05em 0 black, 0.05em -0.05em 0 black, -0.05em 0.05em 0 black, 0.05em 0.05em 0 black",
      },
    },
    {
      tempNo: 6,
      style: {
        fontFamily: "var(--theopinionpro)",
        fontSize: "24px",
        textShadow: " 0.09em 0.09em 0 #000",
        transform: "translate(-50%, -50%) scale(1.5)",
        WebkitTextStroke: "0.01em black ",
      },
    },
  ];
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleSliderChange = (axis, event) => {
    // const value = parseInt(event.target.value, 10);
    // setPosition((prevPosition) => ({
    //   ...prevPosition,
    //   [axis]: value,
    // }));
    const sliderValue = parseInt(event.target.value, 10);
    const scaledValue = (sliderValue / 100) * 550; // Scale from 0-100 to 0-550
    setPosition({ ...position, y: scaledValue });
  };
  const handleExportClick = async (event) => {
    event.preventDefault();
    const xPosition = '45.6';
    const yPosition = position.y;
    const font = "Arial";
    try {
      const response = await axios.post('https://prod.capsaibackend.top/api/change-style', {
        inputVideo,
        raw,
        font,
        color,
        xPosition,
        yPosition
      });
      console.log(response, "HIT HUI")
      let vid = response.data.videoUrl;

      let playvid = vid.replace(
        "http://localhost:3000",
        "https://prod.capsaibackend.top"
      );
      inputVideo = playvid
      console.log(response, "style");
      alert("Subtitles customized successfully!");
      // Create a download link and trigger the download
      const link = document.createElement("a");
      link.href = inputVideo;
      link.download = "customized_video.mp4"; // The desired name for the downloaded file
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      console.error("Error customizing subtitles:");
      alert("Failed to customize subtitles");
    }
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const xPosition = position.x;
  //   const yPosition = position.y;
  //   const font = "Arial";
  //   try {
  //     const response = await axios.post('http://localhost:3000/api/change-style', {
  //       videoUrl,
  //       raw,
  //       font,
  //       color,
  //       xPosition,
  //       yPosition
  //     });
  //     let vid = response.data.videoUrl;



  //     let playvid = vid.replace(
  //       "http://localhost:3000",
  //       "https://prod.capsaibackend.top"
  //     );
  //     setVideo(vid);
  //     console.log(response, "style");
  //     alert('Subtitles customized successfully!');
  //   } catch (error) {
  //     console.error('Error customizing subtitles:', error);
  //     alert('Failed to customize subtitles');
  //   }
  // };
  const sliderValue = (position.y / 550) * 100;
  return (
    <div className="flex relative w-full h-full justify-center  items-center">
      <div className=" w-80 sm:w-[600px] md:w-[650px] lg:w-[900px]">
        <div
          className={`md:pb-5 ${inputVideo ? "flex" : "hidden"
            } items-center justify-center md:gap-10 text-sm sm:text-base`}
        >
          {/* { (
            <> */}
          <div className=" hidden md:flex justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2 md:min-w-52">
            {addOptions?.map((item, index) => (
              <div
                key={index}
                onClick={() => handleOptionClick(item)}
                className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${item === videoOptionSession
                  ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-stone-900"
                  : "font-medium text-stone-800"
                  } `}
              >
                {item}
              </div>
            ))}
          </div>
          <div className=" hidden md:flex items-center gap-2">
            <Link
              href=""
              className=" py-2 px-4 rounded-full text-stone-700 bg-white border border-stone-300 font-medium"
            >
              Upload new
            </Link>
            <Link
              href=""
              onClick={handleExportClick}
              className=" flex items-center gap-1.5 py-2 px-4 rounded-full text-white bg-stone-900 border border-stone-800 font-semibold"
            >
              <Image src={videoIcon} alt="video" className=" w-4" />
              <span>Export</span>
            </Link>
          </div>
          {/* </>
          )} */}
        </div>
        {/* made */}
        <div className={`grid ${" md:grid-cols-2"} gap-3 items-center`}>
          <div className="inline-flex justify-center md:justify-center">
            {/* <div className={`relative w-fit `}> */}
            {/* <video
              style={{
                ...videoStyle,
                ...(window.innerWidth >= 768 ? videoStyleDesktop : {}),
              }}
              className="px-1 object-cover rounded-3xl"
              controls
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video> */}
            {/* <VideoPreview
              caption={transcriptions}
              video={video}
              inputVideo={inputVideo}
              style={selectedStyle}
              color={color}
              position={position}
            /> */}
            <VideoWithSubtitles videoUrl={inputVideo} srtUrl={srt} style={selectedStyle}
              color={color}
              position={position} />
            {/* </div> */}
          </div>
          {
            <>
              <div className="flex md:hidden justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2">
                {addOptions?.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(item)}
                    className={`w-24 flex justify-center rounded-full font-semibold cursor-pointer ${item === videoOptionSession
                      ? "bg-white shadow py-1.5 px-3 rounded-full font-semibold text-stone-900"
                      : "font-medium text-stone-800"
                      }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="gap-2 overflow-y-scroll border border-stone-300 rounded-3xl max-h-96 sm:max-h-[564px] p-3">
                {videoOptionSession === "Style" ? (
                  <>
                    <label>
                      Y Position:
                      <Slider
                        type="range"
                        min="10"
                        max="100"
                        value={sliderValue}
                        onChange={(e) => handleSliderChange("y", e)}
                      />
                      {position.y}
                    </label>
                    <div className="grid grid-cols-2 gap-5">
                      {fonts.map((font, index) => (
                        <div
                          key={index}
                          className={`w-26 cursor-pointer border-4 p-0.5 rounded-md ${selectedFont === index
                            ? "border-stone-900"
                            : "border-white"
                            }`}
                          onClick={() => handleFontClick(index)}
                        >
                          <Image src={font} alt={`font${index}`} />
                        </div>
                      ))}
                    </div>
                  </>
                ) : videoOptionSession === "Shade" ? (
                  <div className=" space-y-3">
                    <div
                      className="h-14 w-full rounded-md bg-white flex items-center justify-center"
                      style={{
                        position: "relative",
                        cursor: "pointer",
                        backgroundColor: "#ffffff",
                      }}
                    // onClick={handleClick}
                    >
                      <Image
                        src={rgbImage}
                        alt="rgbImage"
                        width={300} // Adjust width as per your design
                        height={200} // Adjust height as per your design
                        layout="responsive"
                      />
                    </div>
                    <div className="pt-2 grid grid-cols-2 gap-5">
                      {captionColors.map(({ color }, index) => (
                        <div
                          key={color}
                          className={`w-full h-14 rounded-md cursor-pointer ${color === color ? "border-4 border-stone-400" : ""
                            }`}
                          style={{ backgroundColor: color }}
                          onClick={() => handleColorChange(color)}
                        ></div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {captions?.map((caption, index) => (
                      <VideoCaptionComponents
                        key={index}
                        indexValue={index}
                        setCurrentCaption={setCurrentCaption}
                        current={currentCaption}
                        item={caption}
                        handleEdit={(newValue) => handleEdit(index, newValue)}
                        addCaption={() => handleAdd(index)}
                        deleteCaption={() => handleDelete(index)} // Pass the deleteCaption function
                      />
                    ))}
                  </>
                )}
              </div>
            </>
          }
        </div>
      </div>
    </div>
  );
};

export default Player;

const addOptions = ["Captions", "Style", "Shade"];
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
