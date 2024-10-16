"use client";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { ChromePicker } from "react-color";
import { SketchPicker } from "react-color";
import Image from "next/image";
import freeuserPopupImg from "../../assets/Isolation_Mode.png";
import videoIcon from "../../assets/video/video-icon.png";
import VideoWithSubtitles from "./VideoWithSubtitles";
import flexi from "../../assets/video/fontsImages/1.png";

import solar from "../../assets/video/fontsImages/2.png";
import glitz from "../../assets/video/fontsImages/3.png";
import glow from "../../assets/video/fontsImages/4.png";
import frost from "../../assets/video/fontsImages/5.png";
import aqua from "../../assets/video/fontsImages/6.png";
import italic from "../../assets/video/fontsImages/7.png";
import lush from "../../assets/video/fontsImages/8.png";
import drips from "../../assets/video/fontsImages/9.png";
import sunny from "../../assets/video/fontsImages/10.png";
import anime from "../../assets/video/fontsImages/11.png";
import rgal from "../../assets/video/fontsImages/12.png";
import flare from "../../assets/video/fontsImages/17.png";
import chill from "../../assets/video/fontsImages/14.png";
import CREAM from "../../assets/video/fontsImages/15.png";
import Galaxy from "../../assets/video/fontsImages/16.png";
//D:\capsai\main\caps\Caps-Frontend\src\assets\video\fontsImages\13.png

import shine from "../../assets/video/fontsImages/6.png";
// import  rush from "../../assets/video/fontsImages/4.png";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";

import useUserData from "@/hooks/useUserData";
import { sidebarContext } from "@/app/layout";
import DownloadIconAsset from "../../assets/icon/Download.png";
import useAppStore from "@/store";
import VideoCaptionComponents from "./VideoCaptionComponents";
import CaptionStack from "./VerticalScrollingCards";
import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import SuccessToast from "./common/donetoast";
import { useTheme } from "next-themes";
import axios from "axios";
import rgbImage from "../../assets/video/rgb.png";
const Slider = styled.input`
  width: 90%;
`;
const EditVideoPlayer = ({ videoData }) => {
  const { theme } = useTheme();
  // console.log("videoData.transcriptions", videoData.transcriptions);
  const [showExportpopup, setshowExportpopup] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);
  const isMobile = useIsMobile();
  const [showDone, setShowDone] = useState(false);
  const [captions, setCaptions] = useState(videoData.transcriptions);
  const [currentCaption, setCurrentCaption] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  //   const router = useRouter();
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  //   console.log(user);
  const { userData, loading, error } = useUserData(user?.uid);
  //   console.log(userData);
  const [videoOptionSession, setVideoOptionSession] = useState(
    sessionStorage.getItem("videoOption") || addOptions[0]
  );
  const [styleoption, setstyleoption] = useState(
    sessionStorage.getItem("styleoption") || addoptionsStyle[0]
  );
  const [color, setColor] = useState("#FFFFFF");
  const [position, setPosition] = useState({ x: 0, y: isMobile ? 166 : 140 });
  const [Fontsize, setFontsize] = useState(isMobile ? 24 : 30);
  const captionStyles = useAppStore((state) => state?.captionStyles);
  const captionColors = useAppStore((state) => state.captionColors);
  const [selectedfontcolor, setselectedfontcolor] = useState(
    captionStyles[10]["style"]["color"]
  );
  const [selectedStyle, setSelectedStyle] = useState({
    color: "#FFE23B",
    textShadow:
      "1px -1px 0px #000, 1px -1px 0px #000, 1px -1px 0px #000, 1px -3px 0px rgba(0, 0, 0, 0.25), -1px 2px 0px #000, -1px 1px 10px rgba(0, 0, 0, 0.25), -1px 1px 0px rgba(0, 0, 0, 0.25), -1px 1px 10px #000",
    fontFamily: "Bangers",
    fontSize: "24px", // Updated font size
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: "normal",
  });
  const [showWelcome, setShowWelcome] = useState(false);
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const handelExportType = (condition) => {
    // console.log("IN IT");
    // console.log(condition, "COND");
    if (condition) {
      handleExportClick(true);
    } else {
      handleExportClick(false);
    }
  };

  const handelePopupForFreeuser = ({}) => {
    setshowfreepopup(false);
  };
  // const handleColorChange = (color) => {
  //   console.log(color, "set color");
  //   setselectedfontcolor(color);
  // };
  const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
  };
  const handleChangeComplete = (color) => {
    // console.log(color, "set hex");
    setselectedfontcolor(color.hex);
  };
  const handleClose = () => {
    setDisplayColorPicker(false);
  };
  //   const handleDelete = (index) => {
  //     const updatedCaptions = captions.filter((_, i) => i !== index);
  //     setCaptions(updatedCaptions);
  //   };
  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };
  const handleExportPopup = ({}) => {
    setshowExportpopup(true);
  };
  const handleColorChange = (color) => {
    // console.log(color, "set color");
    setselectedfontcolor(color);
    setColor(color);
  };
  // const handleProgress = ({ playedSeconds }) => {
  //   setCurrentTime(playedSeconds);
  //   const currentIndex = captions.findIndex(
  //     (caption) =>
  //       playedSeconds >= caption.startSeconds &&
  //       playedSeconds <= caption.endSeconds
  //   );
  //   if (currentIndex !== -1) {
  //     setCurrentCaption(currentIndex);
  //   }
  // };
  const handleExportClick = async (saveCond) => {
    setshowExportpopup(false);
    setShowWelcome(true);
    let save = saveCond;
    // event.preventDefault();
    const xPosition = "45.6";
    const yPosition = position.y;
    const font = selectedStyle;
    const uid = user?.uid;
    let keyS3 = videoData.key;
    let userdata;
    if (userData) {
      userdata = userData;
    }
    if (userData.videomins <= 0) {
      router.push("/");
      return;
    }

    let srtUrl = videoData.srt;
    let inputVideo = videoData.videoUrl;

    let transcriptions = video.transcriptions;
    const captionsToSend = captions || transcriptions;
    const loadingToastId = toast.custom(<CustomToast />, {
      duration: Infinity,
    });
    try {
      const response = await axios.post(
        //`${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}change-style`,

        `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style`,
        {
          inputVideo,
          Fontsize,
          srtUrl,
          font,
          color,
          xPosition,
          yPosition,
          userdata,
          uid,
          save,
          keyS3,
          captionsToSend,
        }
      );

      // console.log(response, "naya ayaya");

      let vid = response.data.videoUrl;

      // console.log("setShowWelcome(true)", showWelcome);
      let playvid = vid.replace(
        "http://localhost:3000",
        "https://captioncraftbackend.lol"
      );
      inputVideo = playvid;

      await downloadMp4FileFromUrl(inputVideo);

      // const loadingToastId = toast.custom(<CustomToast />, {
      //   id: loadingToastId,
      // });
      toast.dismiss(loadingToastId);
      toast.custom(<SuccessToast />);
      setShowDone(true);
    } catch (error) {
      console.error("Error customizing subtitles:", error);
      setShowWelcome(false);
      toast.error("Error customizing subtitles");
      // const loadingToastId = toast.custom(<CustomToast />, {
      //   id: loadingToastId,
      // });
    } finally {
      setShowWelcome(false);
      toast.dismiss();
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
      setShowWelcome(false);
    }
  };
  const PositionsliderValue = isMobile
    ? (position.y / 280) * 100
    : (position.y / 480) * 100;
  const fonts = [
    flexi,
    solar,
    glitz,
    glow,
    frost,
    aqua,
    italic,
    lush,
    drips,
    sunny,
    anime,
    rgal,
  ];

  const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    console.log("Selected Style:", style);
    setSelectedStyle(style);
    setColor(null);
    setselectedfontcolor(null);
    // console.log(style);
  };
  const handleSliderChange = (axis, event) => {
    const sliderValue = parseInt(event.target.value, 10);
    const scaleMax = isMobile ? 280 : 480;
    const scaledValue = (sliderValue / 100) * scaleMax;
    setPosition({ ...position, [axis]: scaledValue });
  };
  const handleOptionchangeforstyle = (item) => {
    setstyleoption(item);
    sessionStorage.setItem("styleoption", item);
  };
  const handleFontSizeSliderChange = (event) => {
    const fontsizeslidervalue = parseInt(event.target.value, 10);
    const SizeValue = (fontsizeslidervalue / 100) * 42;
    setFontsize(SizeValue);
  };
  const FontSizesliderValue = (Fontsize / 42) * 100;

  const handleEdit = (index, newValue, type) => {
    // console.log("index, newValue",index, newValue)
    const updatedCaptions = captions.map((caption, i) => {
      if (i === index) {
        if (type === "text") {
          return { ...caption, value: newValue };
        }
        // Add logic for handling timeStart and timeEnd if needed
      }
      return caption;
    });
    console.log("updatedCaptions", updatedCaptions);
    setCaptions(updatedCaptions);
  };

  return (
    <div>
      {showfreepopup && (
        <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
          <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
          <div class="w-[332px] h-[308px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50">
            <div className=" flex flex-col items-center">
              <Image src={freeuserPopupImg} width={100} height={90} />
              <div className="flex flex-col items-center mt-5 w-full">
                <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px]">
                  <div className="self-stretch w-full text-xl font-semibold text-zinc-800 dark:text-zinc-200">
                    Unlock with CapsAI Premium
                  </div>
                  <div className="mt-3.5 text-sm text-center text-black dark:text-white">
                    Plans starting at just Rs{" "}
                    <span className="text-lg font-semibold text-black dark:text-white">
                      29{" "}
                    </span>
                    no monthly <br />
                    subscription burden Pay as you Go!
                  </div>
                </div>
              </div>

              <div className="flex gap-3.5 items-center mt-5 text-sm">
                <button onClick={handelePopupForFreeuser}>
                  <div className="gap-1.5 self-stretch px-10 py-3 my-auto font-medium text-black dark:text-white bg-white dark:bg-[#1D1C20] border border-[#A8A8A8] rounded-[32px]">
                    Use free
                  </div>
                </button>
                <button>
                  <div className="gap-1.5 self-stretch px-6 py-3 my-auto font-semibold text-center text-white bg-black dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] rounded-[32px] w-[135px]">
                    Get Premium
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* player */}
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
            <SketchPicker
              color={selectedfontcolor || "#ffffff"}
              onChange={handleChangeComplete}
            />
          </div>
        ) : null}

        <div className="w-[337px] sm:w-[337px] md:w-[337px] lg:w-[900px]">
          <div
            className={`md:pb-5 ${
              videoData.videoUrl ? "flex" : "hidden"
            } items-center justify-center md:gap-10 text-sm sm:text-base`}
          >
            <div className="hidden md:flex justify-around items-center gap-3 bg-stone-200 dark:bg-[#1D1C20] rounded-full py-2 px-2 md:min-w-52">
              {addOptions?.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleOptionClick(item)}
                  className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${
                    item === videoOptionSession
                      ? "bg-white dark:bg-[#FFFFFF08] shadow dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] py-1.5 px-4 rounded-full font-semibold text-[#007BFF] dark:text-white"
                      : "font-semibold text-[#757575] dark:text-[#9898A8]"
                  } `}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className=" hidden md:flex items-center gap-2">
              <Link
                href="/upload-video"
                className=" py-2 px-4 rounded-full text-stone-700 dark:text-white bg-white dark:bg-[#1D1C20] border border-stone-300 dark:border-[#1D1C20] font-medium"
              >
                Upload new
              </Link>
              <Link
                href=""
                onClick={() => handelExportType(false)}
                className=" flex items-center gap-1.5 py-2 px-4 rounded-full text-white dark:text-black bg-stone-900 dark:bg-white border border-stone-800 font-semibold"
              >
                <Image
                  src={videoIcon}
                  alt="video"
                  className=" w-4"
                  style={{ filter: theme === "dark" ? "invert(1)" : "" }}
                />
                <span>Export</span>
              </Link>
            </div>
          </div>

          <div
            className={`grid md:grid-cols-2  jsutify-center  md:gap-12 gap-[10px] items-center`}
          >
            <div className="inline-flex justify-center md:justify-end">
              <VideoWithSubtitles
                videoUrl={videoData.videoUrl}
                srtUrl={videoData.srt}
                captions={captions}
                style={selectedStyle}
                selectedfontcolor={selectedfontcolor}
                position={position}
                fontsize={Fontsize}
                onProgress={(currentTime) => {
                  setCurrentCaption(currentTime);
                  setCurrentTime(currentTime);
                }}
              />
            </div>
            {
              <>
                {/* bottomappbar */}
                <div className="fixed flex  flex-col md:hidden bottom-0 left-0 right-0">
                  {/* Gradient */}
                  <div className="h-[5.5rem] fixed bottom-0 left-0 w-full -z-10">
                    <div
                      style={{
                        opacity: "32%",
                        content: '""',
                        position: "absolute",
                        top: "-10px",
                        left: "-10px",
                        right: "-10px",
                        bottom: "-10px",
                        background:
                          "linear-gradient(90deg, rgba(255, 205, 131, 0.65) 24.07%, rgba(0, 255, 209, 0.66) 46.29%, #A9A4FF 96.44%)",
                        borderRadius: "12px",
                        filter: "blur(4px)",
                      }}
                    />
                  </div>

                  <div className="bg-white dark:bg-[#121214] h-17 flex justify-center items-center shadow-lg py-4">
                    <div className="w-[350px] flex gap-4">
                      <div
                        className="flex justify-center items-center gap-1 bg-[#F0F0F0] dark:bg-[#1D1C20] rounded-full py-2 px-2"
                        style={{ width: "258px" }}
                      >
                        {addOptions?.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleOptionClick(item)}
                            className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold cursor-pointer ${
                              item === videoOptionSession
                                ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29]"
                                : "font-normal text-[#757575]"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <button onClick={() => handelExportType(false)}>
                        <div
                          className="flex justify-center items-center py-3 px-6 bg-black rounded-[30px]"
                          style={{
                            filter: theme === "dark" ? "invert(1)" : "",
                          }}
                        >
                          <Image
                            src={DownloadIconAsset}
                            className="w-[26px] h-[26px]"
                          />
                        </div>{" "}
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className=" md:p-4 p-3 overflow-y-scroll dark:bg-[#1D1C20] border border-stone-300 md:dark:border-[#1D1C20] rounded-xl max-h-[200px] sm:max-h-[564px]  w-[350px] md:w-[360px]"
                  style={{
                    scrollbarWidth: "none" /* For Firefox */,
                    msOverflowStyle:
                      "none" /* For Internet Explorer and Edge */,
                  }}
                >
                  {/* pop up for the free user  */}

                  {videoOptionSession === "Style" ? (
                    <>
                      {/* for desktopview */}
                      <div className="w-full ">
                      <div className="md:flex hidden gap-2 ml-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
                          {addoptionsStyle.map((item, index) => (
                            <div
                              key={index}
                              onClick={() => handleOptionchangeforstyle(item)}
                              className={`rounded-full justify-center py-0.5 font-semibold cursor-pointer ${
                                item === styleoption
                                  ? "bg-white dark:bg-[#FFFFFF12] dark:border-[#373739] shadow dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] px-2 py-2 rounded-full font-semibold text-stone-900 dark:text-white"
                                  : "font-medium py-2 px-2 text-stone-800 dark:text-[#9898A8]"
                              }`}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                        <div className="ml-2 hidden md:block  w-full mb-2">
                          {styleoption === "Position" ? (
                            <>
                              <Slider
                                type="range"
                                min="30"
                                max="100"
                                value={PositionsliderValue}
                                onChange={(e) => handleSliderChange("y", e)}
                              />
                              {/* <SliderNew
                                value={PositionsliderValue}
                                onChange={(newValue) =>
                                  handleSliderChange("y", newValue)
                                } // Use the new value directly
                                min={30}
                                max={100}
                              /> */}
                            </>
                          ) : (
                            <>
                              <Slider
                                type="range"
                                min="40"
                                max="100"
                                value={FontSizesliderValue}
                                onChange={(e) => handleFontSizeSliderChange(e)}
                              />
                              {/* <SliderNew
                                value={FontSizesliderValue}
                                onChange={(newValue) =>
                                  handleFontSizeSliderChange(newValue)
                                }
                                min="40"
                                max="100"
                              /> */}
                            </>
                          )}
                        </div>

                        <div className="grid sm:grid-cols-2 grid-cols-3  gap-2">
                          {fonts.map((font, index) => (
                            <div
                              key={index}
                              onClick={() => handleFontClick(index)}
                            >
                              <Image
                                src={font}
                                alt={`font${index}`}
                                className="w-28 h-12 sm:w-36 sm:h-16 object-cover  md:ml-2"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : videoOptionSession === "Shade" ? (
                    <div className="space-y-1">
                      <div className="md:hidden flex gap-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
                        {addoptionsStyle.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleOptionchangeforstyle(item)}
                            className={`rounded-full justify-center py-0.5 font-semibold cursor-pointer ${
                              item === styleoption
                                ? "bg-white dark:bg-[#FFFFFF12] dark:border-[#373739] shadow dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] px-2 py-2 rounded-full font-semibold text-stone-900 dark:text-white"
                                : "font-medium py-2 px-2 text-stone-800 dark:text-[#9898A8]"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="md:hidden ">
                        {styleoption === "Position" ? (
                          <>
                            <Slider
                              type="range"
                              min="30"
                              max="100"
                              value={PositionsliderValue}
                              onChange={(e) => handleSliderChange("y", e)}
                            />
                          </>
                        ) : (
                          <>
                            <Slider
                              type="range"
                              min="40"
                              max="100"
                              value={FontSizesliderValue}
                              onChange={(e) => handleFontSizeSliderChange(e)}
                            />
                          </>
                        )}
                      </div>
                      <div
                        className="hidden md:flex mt-[4px] h-14 w-[310px] m-2 rounded-md bg-white  items-center justify-center"
                        style={{
                          cursor: "pointer",
                          backgroundColor: "#ffffff",
                        }}
                        onClick={handleClickd}
                      >
                        <Image
                          src={rgbImage}
                          alt="rgbImage"
                          className="w-full object-cover"
                        />
                      </div>
                      <div className="justify-end items-end ">
                        <div className="grid w-full gap-2 mx-auto sm:grid-cols-2 grid-cols-3 ">
                          {captionColors
                            .slice(0, isMobile ? 3 : captionColors.length)
                            .map(({ color }) => (
                              <div
                                key={color}
                                className="w-[105px] md:w-[140px] h-[30px] md:h-[50px] rounded-md md:ml-2"
                                style={{ backgroundColor: color }}
                                onClick={() => handleColorChange(color)}
                              />
                            ))}
                        </div>
                      </div>
                      <div
                        className="flex h-14 w-full rounded-md bg-white items-center justify-center cursor-pointer lg:hidden  md:hidden"
                        style={{
                          backgroundColor: "#ffffff",
                        }}
                        onClick={handleClickd}
                      >
                        <Image src={rgbImage} alt="rgbImage" />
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
                          updateCaptionValue={(newValue) => {
                            console.log(index);
                            handleEdit(index, newValue, "text");
                          }}
                          currentTime={currentTime}
                        />
                      ))}
                      {/* <div className="h-[200px]">
                        <CaptionStack
                          captions={captions}
                          currentCaptionIndex={currentCaption}
                          setCurrentCaption={setCurrentCaption}
                          updateCaptionValue={(id, newValue) => {
                            const index = captions.findIndex(
                              (cap) => cap.id === id
                            );
                            handleEdit(index, newValue, "text");
                          }}
                          currentTime={currentTime}
                        />
                      </div> */}
                    </>
                  )}
                </div>
              </>
            }
            <div className="h-[90px] w-full "></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditVideoPlayer;
const addOptions = ["Captions", "Style", "Shade"];
const addoptionsStyle = ["Position", "Font Size"];
