"use client";
import Link from "next/link";
import React, { useContext, useEffect, useState, useRef } from "react";
import videoIcon from "../../assets/video/video-icon.png";
import googleIcon from "../../assets/auth/googleIcon.svg";
import Image from "next/image";
import LoginFooter from "../auth/LoginFooter";
import VideoCaptionComponents from "./VideoCaptionComponents";
import CaptionStack from "./VerticalScrollingCards";
import DownloadIconAsset from "../../assets/icon/Download.png";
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
import rgbImage from "../../assets/video/rgb.png";
import { useTheme } from "next-themes";
import VideoWithSubtitles from "./VideoWithSubtitles";
import styled from "styled-components";
import { ChromePicker } from "react-color";
import { SketchPicker } from "react-color";
import axios from "axios";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import doneanimation from "../../assets/doneanimation.json";
import useUserData from "@/hooks/useUserData";
import { sidebarContext } from "@/app/layout";
import { useRouter } from "next/navigation";
import useAppStore from "@/store";
import FontStyleComponent from "../video/common/FontStyleComp";
import freeuserPopupImg from "../../assets/Isolation_Mode.png";

import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import SuccessToast from "./common/donetoast";
import { BiCloset } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import { app } from "../../utils/firebaseConfig";
import {
  getAdditionalUserInfo,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import BottomAppBar from "./bottomAppBar";

const Slider = styled.input`
  width: 90%;
`;

const Player = ({ transcriptions, inputVideo, srt, raw, keyS3, isOneword }) => {
  const [captions, setCaptions] = useState(transcriptions);
  const [currentCaption, setCurrentCaption] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const router = useRouter();
  let { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  // console.log(user);
  let { userData, loading, error } = useUserData(user?.uid);
  // console.log(userData);
  const [videoOptionSession, setVideoOptionSession] = useState(addOptions[1]);
  const [styleoption, setstyleoption] = useState(addoptionsStyle[0]);

  const captionStyles = useAppStore((state) => state?.captionStyles);
  const captionColors = useAppStore((state) => state.captionColors);
  const [selectedFont, setSelectedFont] = useState(null);
  // const [color, setColor] = useState("#FFFFFFFF");
  const [selectedfontcolor, setselectedfontcolor] = useState(
    captionStyles[9]["style"]["color"]
  );
  // console.log("captionstyle color", captionStyles[10]['style']['color'])
  const [selectedStyle, setSelectedStyle] = useState(captionStyles[9]["style"]);
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { theme } = useTheme();

  //{ x: 0, y: isMobile ? 120 : 130 }
  const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    console.log("Selected Style:", style);
    setSelectedStyle(style);
    setselectedfontcolor(captionStyles[index]["style"]["color"]);

    // console.log(style);
  };
  //console.log("Selected Style State:", JSON.stringify(selectedStyle, null, 2));
  const handleColorChange = (color) => {
    // console.log(color, "set color");
    setselectedfontcolor(color);
    // setColor(color);
  };

  const reloadPage = () => {
    window.location.reload();
  };

  const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
  };
  const handleChangeComplete = (color) => {
    // console.log(color, "set hex");
    setselectedfontcolor(color.hex);
    handleColorChange(color.hex);
  };
  const handleClose = () => {
    setDisplayColorPicker(false);
  };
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
  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };
  const handleOptionchangeforstyle = (item) => {
    setstyleoption(item);
    sessionStorage.setItem("styleoption", item);
  };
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
    // flare,
    // chill,
    // Galaxy,
    // CREAM,
  ];

  const [position, setPosition] = useState({ x: 0, y: isMobile ? 120 : 130 });
  const [Fontsize, setFontsize] = useState(isMobile ? 30 : 22);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);
  const [showExportpopup, setshowExportpopup] = useState(false);
  const [showRefresh, setshowRefresh] = useState(false);
  const [ispremium, setIspremium] = useState(false);

  const handleSliderChange = (axis, event) => {
    const sliderValue = parseInt(event.target.value, 10);
    const scaleMax = isMobile ? 280 : 400;
    const scaledValue = (sliderValue / 100) * scaleMax;

    setPosition({ ...position, [axis]: scaledValue });
  };

  const PositionsliderValue = isMobile
    ? (position.y / 280) * 100
    : (position.y / 400) * 100;

  const FontSizesliderValue = (Fontsize / 42) * 100;
  const handleFontSizeSliderChange = (event) => {
    const fontsizeslidervalue = parseInt(event.target.value, 10);
    const SizeValue = (fontsizeslidervalue / 100) * 42;
    setFontsize(SizeValue);
  };
  const auth = getAuth(app);
  const db = getFirestore(app);
  const handelExportType = (condition) => {
    // console.log("IN IT");
    // console.log(condition, "COND");
    if (condition) {
      handleExportClick(true);
    } else {
      handleExportClick(false);
    }
  };

  const handleExportPopup = ({}) => {
    setshowExportpopup(true);
  };

  const convertRange = (value, oldMin, oldMax, newMin, newMax) => {
    return ((value - oldMin) / (oldMax - oldMin)) * (newMax - newMin) + newMin;
  };
  const handleExportClick = async (saveCond) => {
    if (!user) {
      const provider = new GoogleAuthProvider();
      try {
        const result = await signInWithPopup(auth, provider);
        user = result.user;
        const additionalUserInfo = getAdditionalUserInfo(result);
        userData = useUserData(user.uid);

        if (additionalUserInfo.isNewUser) {
          const userDoc = await setDoc(doc(db, "users", user.uid), {
            name: user.displayName,
            email: user.email,
            username: user.email.split("@")[0],
            image: user.photoURL,
            usertype: "free",
            videomins: 3,
          });
          sendWelcomeEmail(user.displayName, user.email);
        }
      } catch (error) {
        console.error("Error signing up with Google: ", error);
        return;
      }
    }
    // setColor(selectedfontcolor)
    setshowExportpopup(false);
    setShowWelcome(true);
    let save = saveCond;
    // event.preventDefault();
    const xPosition = "45.6";
    let positionY = position.y;
    let yPosition = convertRange(positionY, 0, 400, 20, 270);
    //let yPosition = position.y;
    const font = selectedStyle;
    // console.log("font", font);
    const uid = user?.uid;
    let userdata;
    if (userData) {
      userdata = userData;
    }
    if (userData.videomins <= 0) {
      router.push("/");
      return;
    }
    // console.log(yPosition, "position");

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
        //`${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}change-style`,
        `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style`,
        {
          inputVideo,
          Fontsize,
          srtUrl,
          font,
          color: selectedfontcolor,
          xPosition,
          yPosition,
          userdata,
          uid,
          save,
          keyS3,
          transcriptions: captionsToSend,
          isOneword,
        }
      );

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
  // const hadleUploadNewClick = async (event) => toast("Here is your toast.");
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDone(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const sendWelcomeEmail = async (userName, email) => {
    try {
      const response = await axios.post(
        "https://captioncraftbackend.lol/api/send-welcome-email",
        {
          email,
          userName,
        }
      );
    } catch (error) {
      console.error("There was an error sending the email!", error);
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
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.text();
        // console.log("SRT data:", data); // Log the raw SRT data

        const parser = new srtParser2();
        const parsedSubtitles = parser.fromSrt(data);
        // console.log("Parsed subtitles:", parsedSubtitles); // Log parsed subtitles

        setCaptions(parsedSubtitles);
      } catch (error) {
        console.error("Error fetching or parsing SRT file:", error);
      }
    };

    fetchSubtitles();
  }, [srt]);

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
    // console.log("updatedCaptions", updatedCaptions);
    setCaptions(updatedCaptions);
  };
  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const additionalUserInfo = getAdditionalUserInfo(result);

      if (additionalUserInfo.isNewUser) {
        const userDoc = await setDoc(doc(db, "users", user.uid), {
          name: user.displayName,
          email: user.email,
          username: user.email.split("@")[0],
          image: user.photoURL,
          usertype: "free",
          videomins: 3,
        });
        sendWelcomeEmail(user.displayName, user.email);
      }
      handelExportType(false);
      // router.push("/upload-video");
    } catch (error) {
      console.error("Error signing up with Google: ", error);
    }
  };
  useEffect(() => {
    if (userData) {
      if (userData.usertype == "premium") {
        setIspremium(true);
      }
    }

    if (showExportpopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Clean up function to reset the overflow when the component unmoclassNameunts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showExportpopup]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [videoResolution, setVideoResolution] = useState("9:16"); // Default resolution
  const resolutions = ["9:16", "16:9"]; // List of resolutions

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectResolution = (resolution) => {
    setVideoResolution(resolution);
    setIsDropdownOpen(false);
  };

  const canvasRef = useRef(null); // Reference to the canvas for capturing frames
  const [clips, setClips] = useState([]); // State to store clip information with thumbnails
  const videoRef = useRef(null);
  // Define the clip data (start times and durations)
  const clipDefinitions = [
    { id: 1, startTime: 5, label: "Clip 1" },
    { id: 2, startTime: 15, label: "Clip 2" },
    { id: 3, startTime: 25, label: "Clip 3" },
  ];

  // Generate thumbnails dynamically from the video
  useEffect(() => {
    const generateThumbnails = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      // Generate a thumbnail for each clip
      const generatedClips = await Promise.all(
        clipDefinitions.map((clip) => {
          return new Promise((resolve) => {
            // Set the video's current time to the clip's start time
            video.currentTime = clip.startTime;

            // Wait for the video to update its frame
            video.onseeked = () => {
              // Draw the current frame to the canvas
              context.drawImage(video, 0, 0, canvas.width, canvas.height);

              // Convert the canvas content to a thumbnail URL
              const thumbnail = canvas.toDataURL("image/jpeg");

              // Resolve the clip with the generated thumbnail
              resolve({ ...clip, thumbnail });
            };
          });
        })
      );

      setClips(generatedClips); // Update the clips state with thumbnails
    };

    generateThumbnails();
  }, []);

  // Handle clip click to seek the video
  const handleClipClick = (startTime) => {
    if (videoRef.current) {
      videoRef.current.currentTime = startTime;
      videoRef.current.play();
    }
  };

  return (
    <div>
      {showRefresh && (
        <>
          <div className="flex justify-center items-center absolute inset-0 w-full h-full z-50">
            <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
            <div className="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
              <div className=" flex flex-col items-center">
                <div className="flex justify-between items-center  text-sm font-semibold ">
                  <div className="flex items-center justify-between text-[20px] ">
                    <Image src={foldericon} width={22} height={22} />
                    <h1 className="ml-[10px]">Save Your Video</h1>
                  </div>
                  <button onClick={() => setshowRefresh(false)}>
                    <IoClose className="ml-[70px] w-[33px] h-[33px]" />
                  </button>
                </div>
                <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
                  <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
                    Your video will be stored for 24 hours in your folders so
                    you can make any edits later.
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
                <div className="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg p-1 mt-1 text-[#276EF1] ">
                  <Image src={iIcon} width={30} height={30} />
                  <span>
                    This video includes a watermark. To remove it, switch to{" "}
                    <a
                      href="/pricing"
                      className="text-blue-500 font-semibold hover:underline"
                    >
                      CapsAI Premium
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {showExportpopup && (
        <div className="flex justify-center items-center absolute inset-0 w-full h-full bg-black bg-opacity-50 z-50">
          <div className="fixed inset-0 w-full h-full bg-black bg-opacity-0 z-50"></div>
          {!user ? (
            <div
              className="p-4 sm:p-6 border-2 shadow-md bg-white dark:bg-[#1D1C20] rounded-[14px] sm:w-[450px] w-[352px] md:w-[453px] lg:w-[453px]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              <div
                className="text-center mt-3 text-[28px] font-bold text-gray-700 dark:text-white"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                One Click Away
              </div>
              <div className="text-center mt-4 md:text-[18px] text-[16px] text-gray-700 dark:text-white">
                Sign in to export your video and enjoy free subtitle
                customization!
              </div>
              <div className="flex flex-col gap-5 mt-4 mb-4 w-full">
                <div className="flex justify-center">
                  <button
                    onClick={handleGoogleSignIn()} // Correctly call the function here
                    className="border border-[#1F87FC] rounded-full flex gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold px-8 sm:px-12 py-3 duration-300"
                  >
                    {" "}
                    <Image src={googleIcon} width={22} height={22} />
                    Continue with Google
                  </button>
                </div>
              </div>
              <LoginFooter />
            </div>
          ) : (
            <div className="w-[346px] h-auto rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
              <div className="flex flex-col items-center justify-center">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <div className="flex items-center justify-between text-[20px]">
                    <Image src={foldericon} width={22} height={22} />
                    <h1 className="ml-[10px]">Save Your Video</h1>
                  </div>
                  <button onClick={() => setshowExportpopup(false)}>
                    <IoClose className="ml-[70px] w-[33px] h-[33px]" />
                  </button>
                </div>
                <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
                  <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
                    Your video will be stored for{" "}
                    {ispremium ? "24 hours" : "07 days"} in your folders so you
                    can make any edits later.
                  </div>
                </div>
                <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>
                <div className="flex justify-between item-center gap-[20px] mt-3 text-sm">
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
              </div>
            </div>
          )}
        </div>
      )}
      {showfreepopup && (
        <div className="flex justify-center items-center absolute inset-0 w-full h-full z-50">
          <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
          <div className="w-[332px] h-[308px] rounded-[14px] bg-white shadow-md p-5 z-50">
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

      {/* {showWelcome && (
        <div className="min-h-8 sm:min-h-12 mb-5">
          <div className="flex justify-center rounded-full ">
            <div
              className="flex gap-3 p-5 items-center text-stone-900 font-bold py-3 px-4"
              style={{
                border: "1px solid #f6ccf7",
                borderImageSlice: 1,
                borderWidth: "1px",
                boxShadow: "0px 16px 32px -12px rgba(45, 54, 67, 0.07)",
                padding: "10px",
                borderRadius: "12px",
                background: "white",
              }}
            >
              <Lottie
                options={{
                  loop: true,
                  autoplay: true,
                  animationData: animationData,
                  rendererSettings: {
                    preserveAspectRatio: "xMidYMid slice",
                  },
                }}
                height={33}
                width={33}
              />
              Generating Video Subtitles
            </div>
          </div>
        </div>
      )} */}
      {/* {showDone && (
        <div className="min-h-8 sm:min-h-12 mb-5">
          <div className="flex justify-center rounded-full ">
            <div
              className="flex gap-3 p-5 items-center text-stone-900 font-bold py-3 px-4"
              style={{
                border: "1px solid #f6ccf7",
                borderImageSlice: 1,
                borderWidth: "1px",
                boxShadow: "0px 16px 32px -12px rgba(45, 54, 67, 0.07)",
                padding: "10px",
                borderRadius: "12px",
                background: "white",
              }}
            >
              <Lottie
                options={{
                  loop: true,
                  autoplay: true,
                  animationData: doneanimation,
                  rendererSettings: {
                    preserveAspectRatio: "xMidYMid slice",
                  },
                }}
                height={33}
                width={33}
              />
              Done
            </div>
          </div>
        </div>
      )} */}

      {/* player */}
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
          <div
            className={`md:pb-5 ${
              inputVideo ? "flex" : "hidden"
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
              <button
                onClick={reloadPage}
                className=" py-2 px-4 rounded-full text-stone-700 dark:text-white bg-white dark:bg-[#1D1C20] border border-stone-300 dark:border-[#1D1C20] font-medium"
              >
                Upload new
              </button>
              <Link
                href=""
                onClick={handleExportPopup}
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
              <div className="relative inline-block">
                <div
                  className="border rounded-full p-2 flex items-center cursor-pointer"
                  onClick={toggleDropdown}
                >
                  <span>{videoResolution}</span>
                  {/* Dropdown Arrow */}
                  <svg
                    className={`w-4 h-4 ml-2 transform transition-transform ${
                      isDropdownOpen ? "rotate-180" : "rotate-0"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                {isDropdownOpen && (
                  <ul className="absolute left-0 mt-2 w-full bg-white border rounded-lg shadow-lg z-10">
                    {resolutions.map((res) => (
                      <li
                        key={res}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => selectResolution(res)}
                      >
                        {res}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
          {/* made */}
          <div
            className={`grid md:grid-cols-2  jsutify-center  md:gap-12 gap-[10px]  items-center`}
          >
            {/* <div className="absolute inset-0 flex items-center justify-center">
              <LottieAnimation />
            </div> */}
            <div className="inline-flex justify-center md:justify-end">
              <VideoWithSubtitles
                ref={videoRef}
                videoUrl={inputVideo}
                srtUrl={srt}
                captions={captions}
                style={selectedStyle}
                selectedfontcolor={selectedfontcolor}
                position={position}
                fontsize={Fontsize}
                onProgress={(currentTime) => {
                  // console.log("time in player", currentTime);
                  setCurrentCaption(currentTime);
                  setCurrentTime(currentTime);
                }}
                videoResolution={videoResolution}
              />
              {/* </div> */}
            </div>
            {
              <>
                {/* bottomappbar */}
                {/* <BottomAppBar
                  isMobile={isMobile}
                  videoOptionSession={videoOptionSession}
                  handleOptionClick={handleOptionClick}
                  handleExportPopup={handleExportPopup}
                  theme={theme}
                /> */}
                <div className="fixed flex flex-col md:hidden bottom-0 left-0 right-0">
                  <div className="h-20 fixed bottom-0 left-0 w-full -z-10">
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
                            className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold   ${
                              item === videoOptionSession
                                ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29]"
                                : "font-normal text-[#757575] py-1.5 px-4"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>

                      <button onClick={handleExportPopup}>
                        <div
                          className="flex justify-center items-center py-3 px-6 bg-black rounded-[30px]"
                          style={{
                            filter: theme === "dark" ? "invert(1)" : "",
                          }}
                        >
                          <Image
                            src={DownloadIconAsset}
                            className="w-[26px] h-[26px] object-fill"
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
                      <div className="w-full">
                        <div className="flex gap-2 ml-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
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
                        <div className="ml-2  w-full mb-2">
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
                      {/* <div className="md:hidden flex gap-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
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
                      </div> */}
                      {/* <div className="md:hidden ">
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
                      </div> */}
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
                      {/* <div className=" max-h-[500px]"></div> */}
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
                      {/* <div className="md:hidden overflow-hidden h-[200px] w-full flex flex-row">
                        <CaptionStack
                          captions={captions}
                          currentCaptionIndex={currentCaption}
                          setCurrentCaption={setCurrentCaption}
                          updateCaptionValue={(id, newValue) => {
                            const index = captions.findIndex(
                              (cap) => cap.id === id
                            );
                            console.log(index + 3);
                            handleEdit(index + 3, newValue, "text");
                          }}
                          currentTime={currentTime}
                        />
                      </div> */}
                    </>
                  )}
                </div>
              </>
            }

            

            <div className="md:h-20"></div>
          </div>{" "}
          {/* Hidden canvas for generating thumbnails */}
          <canvas
              ref={canvasRef}
              width="160"
              height="90"
              style={{ display: "none" }}
            ></canvas>

            {/* Clip list with generated thumbnails */}
            <div style={{ display: "flex", marginTop: "20px", gap: "10px" }}>
            asdda
              {clips.map((clip) => (
                <div
                  key={clip.id}
                  onClick={() => handleClipClick(clip.startTime)}
                  style={{
                    cursor: "pointer",
                    textAlign: "center",
                    width: "100px",
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    padding: "5px",
                  }}
                >
                  <img
                    src={clip.thumbnail}
                    alt={clip.label}
                    style={{ width: "100%", borderRadius: "5px" }}
                  />
                  <p style={{ fontSize: "33px", marginTop: "5px" }}>
                    {clip.label}
                  </p>
                </div>
              ))}
              =
            </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
const addOptions = ["Captions", "Style", "Shade"];
const addoptionsStyle = ["Position", "Font Size"];

const PrettoSlider = styled(Slider)(() => ({
  color: "#000000",
  height: 10,

  "& .MuiSlider-track": {
    border: "none",
    backgroundColor: "#E8E8E8", // Set a light gray color for the selected track
  },
  "& .MuiSlider-thumb": {
    height: 24,
    width: 24,
    backgroundColor: "#fff", // White thumb
    border: "4px solid #000", // Black border for the thumb
    borderRadius: "50%", // Make the thumb circular
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "0 0 0 0.3rem rgba(0, 0, 0, 0.3)", // Shadow for focus/hover states
    },
    "&::before": {
      display: "none", // Hide the default browser tooltip
    },
  },
}));

const SliderNew = ({ value, onChange, min, max }) => {
  return (
    <PrettoSlider
      track={false}
      value={value}
      min={min}
      max={max}
      step={1}
      onChange={(e, newValue) => onChange(newValue)} // Pass newValue directly
    />
  );
};
