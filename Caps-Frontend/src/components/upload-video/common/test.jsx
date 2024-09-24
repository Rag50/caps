"use client";

import React, {
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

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
import foldericon from "../../assets/icon/folderImage.png";
import iIcon from "../../assets/icon/iIcon.png";

import styled from "styled-components";
import { SketchPicker } from "react-color";
import axios from "axios";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import useUserData from "@/hooks/useUserData";
import { sidebarContext } from "@/app/layout";
import { useRouter } from "next/navigation";
import useAppStore from "@/store";

import freeuserPopupImg from "../../assets/Isolation_Mode.png";
import { IoClose } from "react-icons/io5";
import VideoWithSubtitles from "../editVideo/VideoWithSubtitles";

import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import SuccessToast from "./common/donetoast";

import TopOptionsBar from "../editVideo/topoptionbar";
import BottomAppBar from "../editVideo/bottomAppBar";
import StyleOptions from "../editVideo/StyleOptions";
import ShadeOptions from "../editVideo/ShadeOptions";
import VideoCaptionComponents from "../editVideo/VideoCaptionComponents";
const captionsData = [
  { start: "0.00", end: "0.15", value: "Success is everywhere" },
  { start: "0.16", end: "0.31", value: "Success is everywhere" },
  { start: "0.32", end: "0.47", value: "Success is everywhere" },
  { start: "0.48", end: "1.03", value: "Success is everywhere" },
  { start: "1.04", end: "1.19", value: "Success is everywhere" },
  { start: "1.20", end: "1.35", value: "Success is everywhere" },
];
const Slider = styled.input`
  width: 90%;
`;

const Player = ({ transcriptions, inputVideo, srt, raw, keyS3 }) => {
  const [captions, setCaptions] = useState(transcriptions);
  const [currentCaption, setCurrentCaption] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const router = useRouter();
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  const { userData, loading, error } = useUserData(user?.uid);
  console.log("userData", userData);
  const [videoOptionSession, setVideoOptionSession] = useState(addOptions[1]);
  const [styleoption, setstyleoption] = useState(
    sessionStorage.getItem("styleoption") || addoptionsStyle[0]
  );
  const captionStyles = useAppStore((state) => state?.captionStyles);
  const captionColors = useAppStore((state) => state.captionColors);
  const [selectedfontcolor, setselectedfontcolor] = useState(
    captionStyles[9]["style"]["color"]
  );
  const [selectedStyle, setSelectedStyle] = useState(captionStyles[9]["style"]);
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const isMobile = useIsMobile();
  const { theme } = useTheme();
  const [position, setPosition] = useState({ x: 0, y: isMobile ? 140 : 170 });
  const [Fontsize, setFontsize] = useState(isMobile ? 24 : 30);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);
  const [showExportpopup, setshowExportpopup] = useState(false);
  const [showRefresh, setshowRefresh] = useState(false);

  const handleFontClick = useCallback(
    (index) => {
      const style = captionStyles.find(
        (style) => style.tempNo === index + 1
      )?.style;
      setSelectedStyle(style);
      setselectedfontcolor(captionStyles[index]["style"]["color"]);
    },
    [captionStyles]
  );

  const handleColorChange = useCallback((color) => {
    setselectedfontcolor(color);
  }, []);

  const reloadPage = () => {
    window.location.reload();
  };

  const handleClickd = useCallback(() => {
    setDisplayColorPicker((prev) => !prev);
  }, []);

  const handleChangeComplete = useCallback((color) => {
    setselectedfontcolor(color.hex);
  }, []);

  const handleClose = useCallback(() => {
    setDisplayColorPicker(false);
  }, []);
  // const handleDelete = (index) => {
  //   const updatedCaptions = captions.filter((_, i) => i !== index);
  //   setCaptions(updatedCaptions);
  // };
  // const handleEdit = (index) => {
  //   const newvalue = prompt("Edit caption value:", captions[index].value);
  //   if (newvalue !== null) {
  //     const updatedCaptions = captions.map((caption, i) =>
  //       i === index ? { ...caption, value: newvalue } : caption
  //     );
  //     setCaptions(updatedCaptions);
  //   }
  // };
  // const handleAdd = () => {
  //   const start = prompt("Enter start time (e.g., 1.36):");
  //   const end = prompt("Enter end time (e.g., 1.51):");
  //   const value = prompt("Enter caption value:");
  //   if (start && end && value) {
  //     const newCaption = { start, end, value };
  //     setCaptions([...captions, newCaption]);
  //   }
  // };
  const handleOptionClick = useCallback((item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  }, []);

  const handleOptionchangeforstyle = useCallback((item) => {
    setstyleoption(item);
    sessionStorage.setItem("styleoption", item);
  }, []);

  const fontsImages = [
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
    flare,
    chill,
    // Galaxy,
    // CREAM,
  ];

  const handleSliderChange = useCallback(
    (axis, event) => {
      const sliderValue = parseInt(event.target.value, 10);
      const scaleMax = isMobile ? 280 : 270;
      const scaledValue = (sliderValue / 100) * scaleMax;
      setPosition((prev) => ({ ...prev, [axis]: scaledValue }));
    },
    [isMobile]
  );

  const handleFontSizeSliderChange = useCallback((event) => {
    const fontsizeslidervalue = parseInt(event.target.value, 10);
    const SizeValue = (fontsizeslidervalue / 100) * 42;
    setFontsize(SizeValue);
  }, []);

  const handelExportType = useCallback((condition) => {
    handleExportClick(condition);
  }, []);

  const handleExportPopup = ({}) => {
    setshowExportpopup(true);
  };
  const handleExportClick = async (saveCond) => {
    // setColor(selectedfontcolor)
    setshowExportpopup(false);
    setShowWelcome(true);
    let save = saveCond;
    // event.preventDefault();
    const xPosition = "45.6";
    const yPosition = position.y - "75";
    const font = selectedStyle;
    console.log("font", font);
    const uid = user?.uid;
    let userdata;
    if (userData) {
      userdata = userData;
    }
    if (userData.videomins <= 0) {
      router.push("/");
      return;
    }
    let srtUrl = srt;
    // Show a loading toast
    const loadingToastId = toast.custom(<CustomToast />, {
      duration: Infinity,
    });
    try {
      // console.log("Captions:", captions);
      // console.log("Transcriptions:", transcriptions);

      const captionsToSend = captions;

      const response = await axios.post(
        // `${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}change-style`,
        `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style`,
        {
          inputVideo,
          Fontsize,
          srtUrl,
          font,
          color: selectedfontcolor,
          xPosition,
          yPosition,
          userData,
          uid,
          save,
          keyS3,
          transcriptions: captionsToSend,
        }
      );

      console.log(response, "naya ayaya");

      let vid = response.data.videoUrl;

      console.log(" setShowWelcome(true)", showWelcome);
      let playvid = vid.replace(
        "http://localhost:3000",
        "https://captioncraftbackend.lol"
      );
      inputVideo = playvid;
      await downloadMp4FileFromUrl(inputVideo);
      toast.dismiss(loadingToastId);
      toast.custom(<SuccessToast />);
      setShowDone(true);
      let userdata;

      if (userdata.videomins <= 1) {
        sendCreditsRefuleemail(userData.name, userData.email);
      }
    } catch (error) {
      console.error("Error customizing subtitles: ", error);
      setShowWelcome(false);
      // const loadingToastId = toast.custom(<CustomToast />, {
      //   id: loadingToastId,
      // });
      // alert("Failed to customize subtitles");
    } finally {
      setShowWelcome(false);
      toast.dismiss(loadingToastId);
    }
  };
  const hadleUploadNewClick = async (event) => toast("Here is your toast.");
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDone(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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

  const sendCreditsRefuleemail = async (userName, email) => {
    try {
      const response = await axios.post(
        "https://captioncraftbackend.lol/api/creds-refuel",
        {
          email,
          userName,
        }
      );
    } catch (error) {
      console.error("There was an error sending the email!", error);
    }
  };

  const handelePopupForFreeuser = ({}) => {
    setshowfreepopup(false);
  };
  const handlwnavigationtoPricing = ({}) => {
    setshowfreepopup(true);
  };

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      setshowRefresh(true);
      event.returnValue = ""; // Required for Chrome to show the confirmation dialog
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    const fetchSubtitles = async () => {
      try {
        const response = await fetch(srt);
        if (!response.ok)
          throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.text();
        const parser = new srtParser2();
        const parsedSubtitles = parser.fromSrt(data);
        setCaptions(parsedSubtitles);
      } catch (error) {
        console.error("Error fetching or parsing SRT file:", error);
      }
    };

    fetchSubtitles();
  }, [srt]);

  const handleEdit = useCallback((index, newValue, type) => {
    setCaptions((prevCaptions) =>
      prevCaptions.map((caption, i) =>
        i === index && type === "text"
          ? { ...caption, value: newValue }
          : caption
      )
    );
  }, []);

  const PositionsliderValue = isMobile
    ? (position.y / 280) * 100
    : (position.y / 270) * 100;
  const FontSizesliderValue = (Fontsize / 42) * 100;
  return (
    <div>
      {showRefresh && (
        <RefreshPopup
          onClose={() => setshowRefresh(false)}
          onExport={handelExportType(true)}
        />
      )}
      {showExportpopup && (
        <ExportPopup
          onClose={() => setshowExportpopup(false)}
          onExport={handelExportType(true)}
          userData={userData}
        />
      )}
      {showfreepopup && (
        <FreeUserPopup onClose={() => setshowfreepopup(false)} />
      )}

      <div className="flex scroll- relative w-full h-full justify-center  items-center">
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
          <TopOptionsBar
            inputVideo={inputVideo}
            videoOptionSession={videoOptionSession}
            handleOptionClick={handleOptionClick}
            reloadPage={() => window.location.reload()}
            handleExportPopup={() => setshowExportpopup(true)}
            theme={theme}
          />
          <div
            className={`grid md:grid-cols-2  jsutify-center  md:gap-12 gap-[10px]  items-center`}
          >
            <div className="inline-flex justify-center md:justify-end">
              <VideoWithSubtitles
                videoUrl={inputVideo}
                srtUrl={srt}
                captions={captions}
                style={selectedStyle}
                selectedfontcolor={selectedfontcolor}
                position={position}
                fontsize={Fontsize}
                onProgress={(currentTime) => {
                  console.log("time in player", currentTime);
                  setCurrentCaption(currentTime);
                  setCurrentTime(currentTime);
                }}
              />
            </div>

            <div className="gap-2 overflow-y-scroll dark:bg-[#1D1C20] border border-stone-300 dark:border-[#1D1C20] rounded-3xl max-h-96 sm:max-h-[564px] p-3 w-[340px] md:w-[360px]">
              {videoOptionSession === "Style" ? (
                <StyleOptions
                  styleoption={styleoption}
                  handleOptionchangeforstyle={handleOptionchangeforstyle}
                  PositionsliderValue={PositionsliderValue}
                  FontSizesliderValue={FontSizesliderValue}
                  handleSliderChange={handleSliderChange}
                  handleFontSizeSliderChange={handleFontSizeSliderChange}
                  fonts={fontsImages}
                  handleFontClick={handleFontClick}
                />
              ) : videoOptionSession === "Shade" ? (
                <ShadeOptions
                  handleClickd={handleClickd}
                  captionColors={captionColors}
                  isMobile={isMobile}
                  handleColorChange={handleColorChange}
                />
              ) : (
                <>
                  <div className=" max-h-[500px]"></div>
                  {captions?.map((caption, index) => (
                    <VideoCaptionComponents
                      key={index}
                      indexValue={index}
                      setCurrentCaption={setCurrentCaption}
                      current={currentCaption}
                      item={caption}
                      updateCaptionValue={(newValue) => {
                        handleEdit(index, newValue, "text");
                      }}
                      currentTime={currentTime}
                    />
                  ))}
                </>
              )}
            </div>
            {/* bottomappbar */}
            <BottomAppBar
              isMobile={isMobile}
              videoOptionSession={videoOptionSession}
              handleOptionClick={handleOptionClick}
              handleExportPopup={() => setshowExportpopup(true)}
              theme={theme}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
const addOptions = ["Captions", "Style", "Shade"];
const addoptionsStyle = ["Position", "Font Size"];

const RefreshPopup = ({ onClose, onExport }) => {
  return (
    <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
      <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
      <div class="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
        <div className=" flex flex-col items-center">
          <div className="flex justify-between items-center  text-sm font-semibold ">
            <div className="flex items-center justify-between text-[20px] ">
              <Image src={foldericon} width={22} height={22} />
              <h1 className="ml-[10px]">Save Your Video</h1>
            </div>
            <button onClick={() => setshowExportpopup(false)}>
              <IoClose className="ml-[70px] w-[33px] h-[33px]" />
            </button>
          </div>
          <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
            <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
              Your video will be stored for 24 hours in your folders so you can
              make any edits later.
            </div>
          </div>
          <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>
          <div className="flex justify-between item-center gap-[20px] mt-3 text-sm ">
            <button onClick={() => handelExportType(true)}>
              <div className="self-stretch px-4 py-2.5 font-medium text-black dark:bg-[#29292B] dark:text-[#FFFFFF] bg-white border border-[#A8A8A8] rounded-[32px] w-[140px]">
                Save & Export
              </div>
            </button>
            <button onClick={() => handelExportType(false)}>
              <div className="self-stretch px-4 py-2.5 font-semibold text-center text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] bg-black rounded-[32px] w-[140px]">
                Export Anyway
              </div>
            </button>
          </div>
          <div class="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg p-1 mt-1 text-[#276EF1] ">
            <Image src={iIcon} width={30} height={30} />
            <span>
              This video includes a watermark. To remove it, switch to{" "}
              <a
                href="/pricing"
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
  );
};

const ExportPopup = ({ onClose, onExport, userData }) => {
  return (
    <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
      <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
      <div class="w-[346px] h-auto rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
        <div className=" flex flex-col items-center justify-center">
          <div className="flex justify-between items-center  text-sm font-semibold ">
            <div className="flex items-center justify-between text-[20px] ">
              <Image src={foldericon} width={22} height={22} />
              <h1 className="ml-[10px]">Save Your Video</h1>
            </div>
            <button onClick={() => setshowExportpopup(false)}>
              <IoClose className="ml-[70px] w-[33px] h-[33px]" />
            </button>
          </div>
          <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
            <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
              Your video will be stored for 24 hours in your folders so you can
              make any edits later.
            </div>
          </div>
          <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>
          <div className="flex justify-between item-center gap-[20px] mt-3 text-sm ">
            <button onClick={() => onExport(true)}>
              <div className="self-stretch px-4 py-2.5 font-medium text-black dark:bg-[#29292B] dark:text-[#FFFFFF] bg-white border border-[#A8A8A8] rounded-[32px] w-[140px]">
                Save & Export
              </div>
            </button>
            <button onClick={() => onExport(false)}>
              <div className="self-stretch px-4 py-2.5 font-semibold text-center text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] bg-black rounded-[32px] w-[140px]">
                Export Anyway
              </div>
            </button>
          </div>
          {userData.usertype === "free" ? (
            <div class="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg text-[#276EF1] ">
              <Image src={iIcon} width={30} height={30} />
              <span>
                This video includes a watermark. To remove it, switch to{" "}
                <a
                  href="/pricing"
                  class="text-blue-500 font-semibold hover:underline"
                >
                  CapsAI Premium
                </a>
                .
              </span>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

const FreeUserPopup = ({ onClose }) => {
  return (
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
                <span className="text-lg font-semibold text-black">29 </span>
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
  );
};
