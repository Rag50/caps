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
import { ChromePicker } from "react-color";
import axios from "axios";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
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
  const [videoOptionSession, setVideoOptionSession] = useState(
    sessionStorage.getItem("videoOption") || addOptions[0]
  );
  const [styleoption, setstyleoption] = useState(
    sessionStorage.getItem("styleoption") || adoptionsStyle[0]
  );

  const [selectedFont, setSelectedFont] = useState(null);
  const [color, setColor] = useState("#ffffff");
  const [selectedStyle, setSelectedStyle] = useState({
    color: "#FFF",
    textShadow:
      "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
    fontFamily: "Dela Gothic One",
    fontSize: "36px",
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "normal",
  });
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    console.log("Selected Style:", style);
    setSelectedStyle(style);
    // console.log(style);
  };
  //console.log("Selected Style State:", JSON.stringify(selectedStyle, null, 2));
  const handleColorChange = (color) => {
    // console.log(color, "set color");
    setColor(color);
  };
  const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
  };
  const handleChangeComplete = (color) => {
    handleColorChange(color.hex);
  };
  const handleClose = () => {
    setDisplayColorPicker(false);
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
  const handleOptionchangeforstyle = (item) => {
    setstyleoption(item);
    sessionStorage.setItem("styleoption", item);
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
        color: "#FFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Dela Gothic One",
        fontSize: "36px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
      },
    },
    {
      tempNo: 2,
      style: {
        color: "#FFE305",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Poppins Black",
        fontSize: "36px",
        fontStyle: "normal",
        fontWeight: 900,
        lineHeight: "normal",
      },
    },
    {
      tempNo: 3,
      style: {
        color: "#FFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Son Of A Glitch",
        fontSize: "36px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
    {
      tempNo: 4,
      style: {
        color: "#FFE305",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "THICCCBOI",
        fontSize: "36px",
        fontStyle: "normal",
        fontWeight: 900,
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
    {
      tempNo: 5,
      style: {
        color: "#FFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "The Bold Font",
        fontSize: "36px",
        fontStyle: "normal",
        fontWeight: 700,
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
  ];

  const [position, setPosition] = useState({ x: 0, y: isMobile ?166:110 });
  const [Fontsize, setFontsize] = useState(isMobile ? 24 : 20);
  const handleSliderChange = (axis, event) => {
    const sliderValue = parseInt(event.target.value, 10);
    const scaleMax = isMobile ? 280 : 480;
    const scaledValue = (sliderValue / 100) * scaleMax;
    setPosition({ ...position, [axis]: scaledValue });
  };
  const handleFontSizeSliderChange = (event) => {
    const fontsizeslidervalue = parseInt(event.target.value, 10);
    const SizeValue = (fontsizeslidervalue / 100) * 42;
    setFontsize(SizeValue);
  };
  const handleExportClick = async (event) => {
    event.preventDefault();
    const xPosition = "45.6";
    const yPosition = position.y;
    const font = "Arial";
    let srtUrl = srt.replace("/home/ubuntu/aws-deploy/whisper-backend/", "");
    try {
      const response = await axios.post(
        "https://prod.capsaibackend.top/api/change-style",
        {
          inputVideo,
          Fontsize,
          srtUrl,
          font,
          color,
          xPosition,
          yPosition,
        }
      );

      let vid = response.data.videoUrl;

      let playvid = vid.replace(
        "http://localhost:3000",
        "https://prod.capsaibackend.top"
      );
      inputVideo = playvid;
      downloadMp4FileFromUrl(inputVideo);

      alert("Subtitles customized successfully!");
    } catch {
      console.error("Error customizing subtitles:");
      alert("Failed to customize subtitles");
    }
  };

  const downloadMp4FileFromUrl = async (url) => {
    try {
      const response = await fetch(url);
      const mp4Data = await response.arrayBuffer();
      const file = new Blob([mp4Data], { type: "video/mp4" });

      const element = document.createElement("a");
      element.href = URL.createObjectURL(file);
      element.download = "video-" + Date.now() + ".mp4";

      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error("Error downloading the MP4 file:", error);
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
  const PositionsliderValue = isMobile
    ? (position.y / 280) * 100
    : (position.y / 480) * 100;
  const FontSizesliderValue = (Fontsize / 42) * 100;
  return (
    <div className="flex relative w-full h-full justify-center  items-center">
      {displayColorPicker ? (
        <div style={{ position: "absolute", zIndex: "2" }}>
          <div
            style={{
              position: "fixed",
              top: "0px",
              right: "0px",
              bottom: "0px",
              left: "0px",
            }}
            onClick={handleClose}
          />
          <ChromePicker color={color} onChange={handleChangeComplete} />
        </div>
      ) : null}
      <div className=" w-80 sm:w-[600px] md:w-[650px] lg:w-[900px]">
        <div
          className={`md:pb-5 ${
            inputVideo ? "flex" : "hidden"
          } items-center justify-center md:gap-10 text-sm sm:text-base`}
        >
          {/* { (
            <> */}
          <div className=" hidden md:flex justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2 md:min-w-52">
            {addOptions?.map((item, index) => (
              <div
                key={index}
                onClick={() => handleOptionClick(item)}
                className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${
                  item === videoOptionSession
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
            <VideoWithSubtitles
              videoUrl={inputVideo}
              srtUrl={srt}
              style={selectedStyle}
              color={color}
              position={position}
              fontsize={Fontsize}
            />
            {/* </div> */}
          </div>
          {
            <>
              <div className="flex md:hidden justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2">
                {addOptions?.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(item)}
                    className={`w-24 flex justify-center rounded-full font-semibold cursor-pointer ${
                      item === videoOptionSession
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
                    {/* for desktopview */}
                    <div className="flex gap-2 bg-[#F6F6F6] rounded-full py-2 px-2 w-42 item-center">
                      {adoptionsStyle.map((item, index) => (
                        <div
                          key={index}
                          onClick={() => handleOptionchangeforstyle(item)}
                          className={`rounded-full justify-center font-semibold cursor-pointer ${
                            item === styleoption
                              ? "bg-white shadow px-2 rounded-full font-semibold text-stone-900"
                              : "font-medium text-stone-800"
                          }`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>

                    {styleoption === "Position" ? (
                      <label>
                        <Slider
                          type="range"
                          min="10"
                          max="100"
                          value={PositionsliderValue}
                          onChange={(e) => handleSliderChange("y", e)}
                        />
                      </label>
                    ) : (
                      <div>
                        <label>
                          <Slider
                            type="range"
                            min="40"
                            max="100"
                            value={FontSizesliderValue}
                            onChange={(e) => handleFontSizeSliderChange(e)}
                          />
                        </label>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-5">
                      {fonts.map((font, index) => (
                        <div
                          key={index}
                          className={`w-26 cursor-pointer border-4 p-0.5 rounded-md ${
                            selectedFont === index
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
                      onClick={handleClickd}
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
                          className={`w-full h-14 rounded-md cursor-pointer ${
                            color === color ? "border-4 border-stone-400" : ""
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
const adoptionsStyle = ["Position", "Font Size"];
