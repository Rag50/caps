import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import foldericon from "../../assets/icon/folderImage.png";
import iIcon from "../../assets/icon/iIcon.png";
import { IoClose } from "react-icons/io5";
import DownloadIcon from "@/icons/DownloadIcon";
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
import rgbImage from "../../assets/video/rgb.png";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import SuccessToast from "./common/donetoast";
import useUserData from "@/hooks/useUserData";
import { sidebarContext } from "@/app/layout";
import { useRouter } from "next/navigation";
import useAppStore from "@/store";
import VideoCaptionComponents from "./VideoCaptionComponents";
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
const EditVideoPlayer = ({ videoData }) => {
  console.log("videoData.transcriptions", videoData.transcriptions);
  const [showExportpopup, setshowExportpopup] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);
  const isMobile = useIsMobile();
  const [captions, setCaptions] = useState(
    videoData.transcriptions || captionsData
  );
  const [currentCaption, setCurrentCaption] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  //   const router = useRouter();
  //   const { setOpen, loggedIn, setLoggedIn, user, video } =
  //     useContext(sidebarContext);
  //   console.log(user);
  //   const { userData, loading, error } = useUserData(user?.uid);
  //   console.log(userData);
  const [videoOptionSession, setVideoOptionSession] = useState(
    sessionStorage.getItem("videoOption") || addOptions[0]
  );
  const [styleoption, setstyleoption] = useState(
    sessionStorage.getItem("styleoption") || addoptionsStyle[0]
  );
  const [position, setPosition] = useState({ x: 0, y: isMobile ? 166 : 110 });
  const [Fontsize, setFontsize] = useState(isMobile ? 24 : 20);
  const captionStyles = useAppStore((state) => state?.captionStyles);
  const captionColors = useAppStore((state) => state.captionColors);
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
  //   const handelExportType = (condition) => {
  //     console.log("IN IT");
  //     console.log(condition, "COND");
  //     if (condition) {
  //       handleExportClick(true);
  //     } else {
  //       handleExportClick(false);
  //     }
  //   };
  const handelePopupForFreeuser = ({}) => {
    setshowfreepopup(false);
  };
  const handleColorChange = (color) => {
    // console.log(color, "set color");
    setColor(color);
  };
  const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
  };
  //   const handleChangeComplete = (color) => {
  //     handleColorChange(color.hex);
  //   };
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
  const handleProgress = ({ playedSeconds }) => {
    setCurrentTime(playedSeconds);
    const currentIndex = captions.findIndex(
      (caption) =>
        playedSeconds >= caption.startSeconds &&
        playedSeconds <= caption.endSeconds
    );
    if (currentIndex !== -1) {
      setCurrentCaption(currentIndex);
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
  return (
    <div>
      {showExportpopup && (
        <div>
          <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
            <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
            <div class="w-[346px] h-[286px] rounded-[14px] bg-white shadow-md p-5 z-50">
              <div className=" flex flex-col items-center">
                <div className="flex items-center justify-center text-sm font-semibold ">
                  <div className="flex items-center text-[20px]">
                    <Image src={foldericon} width={22} height={22} />
                    <h1 className="ml-[10px]">Save Your Video</h1>
                  </div>
                  <button onClick={() => setshowExportpopup(false)}>
                    <IoClose className="ml-[70px] w-[33px] h-[33px]" />
                  </button>
                </div>
                <div className="flex flex-col items-center text-[14px] mt-2 w-full">
                  <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px] text-[#757575]">
                    Your video will be stored for 24 hours in your folders so
                    you can make any edits later.
                  </div>
                </div>
                <div className="border-b-[2px] border-[#ECECEC] mx-[10px] w-full"></div>
                <div className="flex gap-3.5 items-center mt-3 text-sm">
                  <button onClick={() => handelExportType(true)}>
                    <div className="self-stretch px-4 py-3 my-auto font-medium text-black bg-white border border-[#A8A8A8] rounded-[32px]">
                      Save & Export
                    </div>
                  </button>
                  <button onClick={() => handelExportType(false)}>
                    <div className="self-stretch px-4 py-3 my-auto font-semibold text-center text-white bg-black rounded-[32px] w-[135px]">
                      Export Anyway
                    </div>
                  </button>
                </div>
                <div class="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] text-blue-900 text-[14px] rounded-lg p-1 mt-1 text-[#276EF1] ">
                  <Image src={iIcon} width={30} height={30} />
                  <span>
                    This video includes a watermark. To remove it, switch to{" "}
                    <a
                      href="#"
                      class="text-blue-500 font-semibold hover:underline"
                    >
                      CapsAI Premium
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {showfreepopup && (
        <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
          <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
          <div class="w-[332px] h-[308px] rounded-[14px] bg-white shadow-md p-5 z-50">
            <div className=" flex flex-col items-center">
              <Image src={freeuserPopupImg} width={100} height={90} />
              <div className="flex flex-col items-center mt-5 w-full">
                <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px]">
                  <div className="self-stretch w-full text-xl font-semibold text-zinc-800">
                    Unlock with CapsAI Premium
                  </div>
                  <div className="mt-3.5 text-sm text-center text-black">
                    Plans starting at just Rs{" "}
                    <span className="text-lg font-semibold text-black">
                      29{" "}
                    </span>
                    no monthly <br />
                    subscription burden Pay as you Go!
                  </div>
                </div>
              </div>

              <div className="flex gap-3.5 items-center mt-5 text-sm">
                <button onClick={handelePopupForFreeuser}>
                  <div className="gap-1.5 self-stretch px-10 py-3 my-auto font-medium text-black bg-white border border-[#A8A8A8] rounded-[32px]">
                    Use free
                  </div>
                </button>
                <button>
                  <div className="gap-1.5 self-stretch px-6 py-3 my-auto font-semibold text-center text-white bg-black rounded-[32px] w-[135px]">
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
            <ChromePicker color={color} onChange={handleChangeComplete} />
          </div>
        ) : null}

        <div className="w-[337px] sm:w-[337px] md:w-[337px] lg:w-[900px]">
          <div
            className={`md:pb-5 ${
              videoData.videoUrl ? "flex" : "hidden"
            } items-center justify-center md:gap-10 text-sm sm:text-base`}
          >
            <div className="hidden md:flex justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2 md:min-w-52">
              {addOptions?.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleOptionClick(item)}
                  className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${
                    item === videoOptionSession
                      ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-[#007BFF]"
                      : "font-semibold text-[#757575}"
                  } `}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className=" hidden md:flex items-center gap-2">
              <Link
                href=""
                onClick={() => toast("My first toast")}
                className=" py-2 px-4 rounded-full text-stone-700 bg-white border border-stone-300 font-medium"
              >
                Upload new
              </Link>
              <Link
                href=""
                onClick={handleExportPopup}
                className=" flex items-center gap-1.5 py-2 px-4 rounded-full text-white bg-stone-900 border border-stone-800 font-semibold"
              >
                <Image src={videoIcon} alt="video" className=" w-4" />
                <span>Export</span>
              </Link>
            </div>
          </div>
          <div className={`grid ${" md:grid-cols-2"} gap-3 items-center`}>
            <div className="inline-flex justify-center md:justify-center">
              <VideoWithSubtitles
                videoUrl={videoData.videoUrl}
                srtUrl={videoData.srt}
                captions={captions}
                style={selectedStyle}
                color={color}
                position={position}
                fontsize={Fontsize}
                onProgress={handleProgress}
              />
            </div>
            {
              <>
                {/* bottomappbar */}
                <div className="fixed flex flex-col md:hidden bottom-0 left-0 right-0">
                  {/* Gradient */}
                  <div
                    className="absolute top-0 left-0 right-0 h-4 opacity-30"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255, 205, 131, 0.65) 24.07%, rgba(0, 255, 209, 0.66) 46.29%, #A9A4FF 96.44%)",
                      filter: "blur(5px)",
                      transform: "translateY(-50%)",
                    }}
                  />

                  <div className="bg-white h-17 flex justify-center items-center shadow-lg py-4">
                    <div className="w-[350px] flex gap-4">
                      <div
                        className="flex justify-center items-center gap-1 bg-[#F0F0F0] rounded-full py-2 px-2"
                        style={{ width: "258px" }}
                      >
                        {addOptions?.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleOptionClick(item)}
                            className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold cursor-pointer ${
                              item === videoOptionSession
                                ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-[#007BFF]"
                                : "font-normal text-[#757575]"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-center items-center m-1 py-2 px-7 bg-[#000000] rounded-[22px]">
                        <DownloadIcon />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="gap-2 overflow-y-scroll border border-stone-300 rounded-3xl max-h-96 sm:max-h-[564px] p-3">
                  {/* pop up for the free user  */}

                  {videoOptionSession === "Style" ? (
                    <>
                      {/* for desktopview */}
                      <div className="flex gap-2 bg-[#F6F6F6] rounded-full py-2 px-2 w-42 item-center">
                        {addoptionsStyle.map((item, index) => (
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

                      <div className="grid sm:grid-cols-2 gap-1 grid-cols-3">
                        {fonts.map((font, index) => (
                          <div
                            key={index}
                            className={`cursor-pointer p-0.5 rounded-md ${
                              selectedFont === index
                                ? "border-stone-900"
                                : "border-white"
                            }`}
                            onClick={() => handleFontClick(index)}
                          >
                            <Image
                              src={font}
                              alt={`font${index}`}
                              className="w-28 h-12 sm:w-36 sm:h-16 object-cover"
                            />

                            {/* <div className="relative w-28 h-12 sm:w-36 sm:h-16">
                              <Image
                                src={font}
                                alt={`font${index}`}
                                className="w-28 h-12 sm:w-36 sm:h-16 object-cover"
                              />
                              {userData.usertype === "free" &&
                                index >= fonts.length - 6 && (
                                  <Image
                                    src={LockClosedIcon}
                                    alt={`font${index}`}
                                    className="absolute "
                                  />
                                )}
                            </div> */}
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
                      <div className="pt-2 grid sm:grid-cols-2 gap-5 grid-cols-3">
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
                      <div className="overflow-y-auto max-h-[500px]"></div>
                      {captions?.map((caption, index) => (
                        <VideoCaptionComponents
                          key={index}
                          indexValue={index}
                          setCurrentCaption={setCurrentCaption}
                          current={currentCaption}
                          item={caption}
                          handleEdit={(newValue) => handleEdit(index, newValue)}
                          addCaption={() => handleAdd(index)}
                          deleteCaption={() => handleDelete(index)}
                          currentTime={currentTime}
                        />
                      ))}
                      <div />
                    </>
                  )}
                </div>
              </>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditVideoPlayer;
const addOptions = ["Captions", "Style", "Shade"];
const addoptionsStyle = ["Position", "Font Size"];
