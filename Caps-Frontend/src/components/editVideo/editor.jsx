"use client";
import Link from "next/link";
import React, { useContext, useEffect, useState, useRef } from "react";
import videoIcon from "../../assets/video/video-icon.png";
import googleIcon from "../../assets/auth/googleIcon.svg";
import Image from "next/image";
import LoginFooter from "../auth/LoginFooter";
import { Close } from "@mui/icons-material";
import foldericon from "../../assets/icon/folderImage.png";
import iIcon from "../../assets/icon/iIcon.png";
import { FaClosedCaptioning } from "react-icons/fa";
import { useTheme } from "next-themes";
import VideoWithSubtitles from "./VideoWithSubtitles";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import BottomSheet from "./common/BottomSheet";
import CaptionContent from "./captionContent";
import TopOptionsBar from "./topptionBar";
import axios from "axios";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import useUserData from "@/hooks/useUserData";
import { sidebarContext } from "@/app/layout";
import { useRouter } from "next/navigation";
import useAppStore from "@/store";
import { SketchPicker } from "react-color";
import freeuserPopupImg from "../../assets/Isolation_Mode.png";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";

import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import SuccessToast from "./common/donetoast";
import { IoClose } from "react-icons/io5";
import { Palette } from "lucide-react";
import { app } from "../../utils/firebaseConfig";
import {
  getAdditionalUserInfo,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { useVideoState } from "../../hooks/useVideoState";

import Slider from "@mui/material/Slider";
import { secondsToPixels } from "../../utils/time";

import logoDark from "../../assets/logo-dark.svg";
import logo from "../../assets/logo.svg";
import TimelineComponent from "./timeline";

const Editor = ({
  transcriptions,
  inputVideo,
  srt,
  raw,
  keyS3,
  isOneword,
  videourl,
  textPosition,
}) => {
  const [captions, setCaptions] = useState(transcriptions);
  const [currentCaption, setCurrentCaption] = useState(0);
  const containerRef = useRef(null);
  const router = useRouter();
  const {
    currentTime,
    setCurrentTime,
    isPlaying,
    setIsPlaying,
    seek,
    duration,
    setDuration,
    volume,
    setVolume,
  } = useVideoState();

  let { user } = useContext(sidebarContext);
  //const { setHandleExportFunction } = useContext(ExportContext);

  let { userData, loading, error } = useUserData(user?.uid);

  const [videoOptionSession, setVideoOptionSession] = useState(addOptions[0]);
  const [styleoption, setstyleoption] = useState(addoptionsStyle[0]);

  const captionStyles = useAppStore((state) => state?.captionStyles);
  const captionColors = useAppStore((state) => state.captionColors);
  const [played, setPlayed] = useState(0); // Store the played progress
  const [selectedFont, setSelectedFont] = useState(null);

  // const [color, setColor] = useState("#FFFFFFFF");
  const [selectedfontcolor, setselectedfontcolor] = useState(
    captionStyles[9]["style"]["color"]
  );
  // console.log("captionstyle color", captionStyles[10]['style']['color'])
  const [selectedStyle, setSelectedStyle] = useState(captionStyles[9]["style"]);
  const  [styletempno, setStyletempno] = useState(10);
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const [isexportDropdownOpen, setisexportDropdownOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { theme } = useTheme();

  const pixelsPerSecond = 60;
  // console.log(userData);
  // const { handleExportFunctionRef } = useContext(ExportContext);

  const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    // console.log("Selected Style:", index);
    setStyletempno(index);
    setSelectedStyle(style);
    setselectedfontcolor(captionStyles[index]["style"]["color"]);
  };

  const handleColorChange = (color) => {
    setselectedfontcolor(color);
  };

  const reloadPage = () => {
    window.location.reload();
  };
  const handleClose = () => {
    setDisplayColorPicker(false);
  };

  const handleChangeComplete = (color) => {
    // console.log(color, "set hex");
    setselectedfontcolor(color.hex);
    handleColorChange(color.hex);
  };
  const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
  };
  // const handleChangeComplete = (color) => {
  //   // console.log(color, "set hex");
  //   setselectedfontcolor(color.hex);
  //   handleColorChange(color.hex);
  // };
  // const handleClose = () => {
  //   setDisplayColorPicker(false);
  // };
  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };
  // const handleOptionchangeforstyle = (item) => {
  //   setstyleoption(item);
  //   sessionStorage.setItem("styleoption", item);
  // };

  const [position, setPosition] = useState(300);
  const [yPosition, setYPosition] = useState(50);
  const [Fontsize, setFontsize] = useState(isMobile ? 30 : 22);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);
  const [showExportpopup, setshowExportpopup] = useState(false);
  const [showRefresh, setshowRefresh] = useState(false);
  const [ispremium, setIspremium] = useState(false);
  const [captionSounds, setCaptionSounds] = useState([]);
  const audioRef = useRef(null);
  const [lastPlayedTimestamp, setLastPlayedTimestamp] = useState(null);
  const buttonRef = useRef(null); // Ref to the button
  const isClicked = useRef(false); // Track whether the button was clicked
  // const handleSliderChange = (axis, event) => {
  //   const sliderValue = parseInt(event.target.value, 10);
  //   const scaleMax = isMobile ? 280 : 400;
  //   const scaledValue = (sliderValue / 100) * scaleMax;

  //   setPosition({ ...position, [axis]: scaledValue });
  // };

  const FontSizesliderValue = (Fontsize / 42) * 100;
  // const handleFontSizeSliderChange = (event) => {
  //   const fontsizeslidervalue = parseInt(event.target.value, 10);
  //   const SizeValue = (fontsizeslidervalue / 100) * 42;
  //   setFontsize(SizeValue);
  // };

  const auth = getAuth(app);
  const db = getFirestore(app);

  const handelExportType = (condition) => {
    // console.log("IN IT");
    // console.log(condition, "COND");
    isClicked.current = true;
    if (condition) {
      handleExportClick(true);
    } else {
      handleExportClick(false);
    }
  };

  const handleExportPopup = () => {
    setshowExportpopup(true);
  };

  // const convertRange = (value, oldMin, oldMax, newMin, newMax) => {
  //   return ((value - oldMin) / (oldMax - oldMin)) * (newMax - newMin) + newMin;
  // };
  useEffect(() => {
    captionSounds.forEach((sound) => {
      // console.log(sound.file);
      const audio = new Audio(sound.file); // Preload audio files
      audio.load();
    });
  }, [captionSounds]);

  const playSound = (file) => {
    if (audioRef.current) {
      audioRef.current.pause(); // Pause any previous audio
      audioRef.current.src = file; // Set new audio source
      audioRef.current.play(); // Play the sound
    } else {
      const audio = new Audio(file); // Fallback if no ref exists
      audio.play(); // Play the sound
    }
  };

  const updateCaptionSound = (timestamp, sound) => {
    const formattedFile = sound.endsWith(".mp3")
      ? sound
      : `MainSounds/${sound}.mp3`;

    setCaptionSounds((prev) => {
      const updatedCaptions = prev.map((item) =>
        item.timestamp === timestamp ? { ...item, file: formattedFile } : item
      );

      // If the timestamp doesn't exist, add a new entry
      if (!updatedCaptions.find((item) => item.timestamp === timestamp)) {
        updatedCaptions.push({ file: formattedFile, timestamp });
      }

      // Check if currentTime matches and play the sound if it's not already played
      if (currentTime === timestamp && timestamp !== lastPlayedTimestamp) {
        setLastPlayedTimestamp(timestamp);
        playSound(formattedFile); // Play the sound for this timestamp
      }

      return updatedCaptions;
    });
  };
  // console.log(captionSounds);
  useEffect(() => {
    // Check if currentTime matches any timestamp and play the associated sound
    const soundToPlay = captionSounds.find(
      (item) => Math.abs(item.timestamp - currentTime) < 0.5
    ); // Allowing a small tolerance
    if (soundToPlay) {
      setLastPlayedTimestamp(soundToPlay.timestamp);
      let file = soundToPlay.file.replace("MainSounds", "../../assets/sounds");
      playSound(file);
      // console.log("first", soundToPlay.file);
    }
  }, [currentTime, captionSounds, lastPlayedTimestamp]);

  const handleExportClick = async (saveCond) => {
    // console.log("clicked");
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
        console.error("Error   signing up with Google: ", error);
        return;
      }
    }

    if (textPosition == "Shuffled text") {
      await downloadMp4FileFromUrl(inputVideo);
    } else {
      // setColor(selectedfontcolor)
      setshowExportpopup(false);
      setShowWelcome(true);
      let save = saveCond;
      // event.preventDefault();
      const xPosition = "45.6";
      const font = selectedStyle;
      // console.log("font", font);
      const uid = user?.uid;
      let userdata;
      if (userData) {
        userdata = userData;
      }
      // if (userData.videomins <= 0) {
      //   router.push("/");
      //   return;
      // }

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
            inputVideo: videourl,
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
            videoResolution,
            soundEffects: captionSounds,
          }
        );

        let vid = response.data.videoUrl;

        // console.log(" setShowWelcome(true)", showWelcome);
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
        if (userdata.usertype === "premium") {
          router.push("/workspace/projects");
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
      if (userData.usertype === "premium") {
        setIspremium(true);
      }

      const timer = setTimeout(() => {
        if (!isClicked.current) {
          // console.log(
          //   "ButtonRef:",
          //   buttonRef.current,
          //   "isClicked:",
          //   isClicked.current
          // );
        }
        if (userData.usertype === "premium" && !isClicked.current) {
          // console.log("Triggering");
          buttonRef.current.click();
        }
      }, 1200000); // 20 minutes

      return () => clearTimeout(timer);
    }
  }, [userData]);
  useEffect(() => {
    if (userData) {
      if (userData.usertype === "premium") {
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
  const resolutions = ["9:16", "1:1", "16:9"]; // List of resolutions

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectResolution = (resolution) => {
    setVideoResolution(resolution);
    setIsDropdownOpen(false);
  };
  const scrollContainerRef = useRef(null);
  const timelineContainerRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const timelineContainer = timelineContainerRef.current;

    if (!scrollContainer || !timelineContainer) return;

    const containerWidth = scrollContainer.clientWidth;
    const totalWidth = timelineContainer.scrollWidth;
    const currentPosition = secondsToPixels(currentTime, pixelsPerSecond);
    const scrollPosition = currentPosition - containerWidth / 2;

    if (
      currentPosition > containerWidth / 2 &&
      currentPosition < totalWidth - containerWidth / 2
    ) {
      scrollContainer.scrollLeft = scrollPosition;
    }
  }, [currentTime, pixelsPerSecond]);

  const [isBottomSheetOpen, setBottomSheetOpen] = useState(false);

  const [isSliderVisible, setIsSliderVisible] = useState(false);
  // const [volume, setVolume] = useState(1); // Initial volume (1 is 100%)

  const toggleSlider = () => {
    setIsSliderVisible(!isSliderVisible);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);

    // if (videoRef?.current) {
    //   videoRef.current.volume = newVolume;
    // }
  };

  const handletimechange = (e) => {
    const newtime = e.target.value;
    // console.log("newtime", newtime);
    setCurrentTime(newtime);
  };
  const [isLoading, setIsLoading] = useState(true);
  const [Aiemoji, setAiemoji] = useState(false);
  const AIEmojiHadler = async () => {
    setAiemoji(true);
    const captionsToSend = captions;
    const response = await axios.post(
      // `${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}aiemoji-sync`,
      `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}aiemoji-sync`,
      {
        transcriptions: captionsToSend,
      }
    );

    let updatedtransciptions = response.data.transcriptions;

    setCaptions(updatedtransciptions);

    setAiemoji(false);
  };
  return (
    <div className="relative ">
      <div
        className="absolute z-50 overflow-hidden text-transparent break-words bg-transparent -top-10 right-5 md:hidden"
        style={{ pointerEvents: "auto", userSelect: "none" }}
        //onClick={() => handelExportType(true)}
        onClick={(e) => {
          e.stopPropagation();
          if (ispremium) {
          
            handleExportPopup();
            // console.log("ispremium");
          } else {
            setisexportDropdownOpen(!isexportDropdownOpen);
          }
        }}
      >
        Exportfffffffffff
      </div>
      {isexportDropdownOpen && (
        <div className="md:hidden flex absolute right-0 top-0 mb-2 w-[208px] bg-white border text-[14px] items-center rounded-lg shadow-lg z-10 p-2">
          <div className="flex flex-col gap-[20px] text-center">
            <div
              className="border border-[#007BFF] px-[31px] py-[10px] text-[#007BFF] rounded-[6px] cursor-pointer"
              onClick={handleExportPopup}
            >
              With watermark
            </div>
            <div
              className="bg-[#2CC46D] px-[31px] py-[10px] text-white rounded-[6px] cursor-pointer"
              onClick={() => setIsPopupOpen(true)}
            >
              Remove Watermark
            </div>
          </div>
        </div>
      )}

      {showRefresh && (
        <>
          <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full">
            <div className="fixed inset-0 z-40 w-full h-full bg-black bg-opacity-50"></div>
            <div className="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
              <div className="flex flex-col items-center ">
                <div className="flex items-center justify-between text-sm font-semibold ">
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
                      className="font-semibold text-blue-500 hover:underline "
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
        <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full bg-black bg-opacity-50">
          <div className="fixed inset-0 z-50 w-full h-full bg-black bg-opacity-0"></div>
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
              <div className="flex flex-col w-full gap-5 mt-4 mb-4">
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
                <div className="flex items-center justify-between text-sm font-semibold">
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
        <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full">
          <div className="fixed inset-0 z-40 w-full h-full bg-black bg-opacity-50"></div>
          <div className="w-[332px] h-[308px] rounded-[14px] bg-white shadow-md p-5 z-50">
            <div className="flex flex-col items-center ">
              <Image src={freeuserPopupImg} width={100} height={90} />
              <div className="flex flex-col items-center w-full mt-5">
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

      {/* editor */}

      <div className=" bg-[#F7F7F7] flex flex-col max-h-screen max-w-[1440px] mx-auto">
        {/* navbar */}

        <div className="items-center justify-between hidden p-3 bg-white border-b md:flex">
          <div className="flex items-center justify-between text-black">
            <Link href="/" className="">
              <Image
                width={120}
                height={60}
                src={theme === "dark" ? logoDark : logo}
                alt="Logo"
              />
            </Link>
          </div>

          <div className="flex gap-2">
            <Link
              href="/upload-video"
              // onClick={reloadPage}
              className=" py-2 px-4 rounded-[10px] text-black dark:text-white bg-white dark:bg-[#1D1C20] border border-[#B0B0B0] dark:border-[#1D1C20] font-medium"
            >
              Upload new
            </Link>
            <div
            ref={buttonRef}
              onClick={() => {
                if (ispremium) {
                  handleExportPopup();
                } else {
                  setisexportDropdownOpen(!isexportDropdownOpen);
                }
              }}
              className="relative flex items-center gap-1.5 py-2 px-4 rounded-[10px] text-white dark:text-black bg-stone-900 dark:bg-white border border-stone-800 font-semibold"
            >
              <Image
                src={videoIcon}
                alt="video"
                className="w-4 "
                style={{ filter: theme === "dark" ? "invert(1)" : "" }}
              />

              {/* <button ref={buttonRef} onClick={() => handelExportType(true)}>
                Export
              </button> */}
              Export
              <svg
                className={`w-4 h-4 ml-2 transform transition-transform ${
                  isexportDropdownOpen ? "rotate-180" : "rotate-0"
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
              {isexportDropdownOpen && (
                <div className="absolute right-0 top-12 mb-2 w-[208px] bg-white border text-[14px] items-center rounded-lg shadow-lg z-10 p-2">
                  <div className="flex flex-col gap-[20px] text-center">
                    <div
                      className="border border-[#007BFF] px-[31px] py-[10px] text-[#007BFF] rounded-[6px] cursor-pointer"
                      onClick={handleExportPopup}
                    >
                      With watermark
                    </div>
                    <div
                      className="bg-[#2CC46D] px-[31px] py-[10px] text-white rounded-[6px] cursor-pointer"
                      onClick={() => setIsPopupOpen(true)}
                    >
                      Remove Watermark
                    </div>
                  </div>
                </div>
              )}
              {isPopupOpen && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 p-4 bg-black/50">
                  <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-4 sm:w-[450px] sm:p-6 bg-white">
                    <div className="">
                      <div className="pt-0 pb-4 px-2 text-center text-[18px] font-bold">
                        Go premium and say goodbye to watermarks
                      </div>
                      <Plan plandata={planData} />
                    </div>
                  </div>
                  <div
                    className="w-[102px] h-[45px] bg-black rounded-[6px]  text-white p-2 flex gap-1 item-center justify-center text-xl border border-[#E5E5E5]"
                    onClick={() => setIsPopupOpen(false)}
                  >
                    Close
                    <Close className="pt-1" />
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/workspace/projects"
              className="p-[10px] rounded-[10px] text-white dark:text-black bg-white border border-[#F0F0F0] font-semibold"
            >
              <Image
                src="https://capsaistore.blob.core.windows.net/capsaiassets/FolderIcon.svg"
                alt="folder Icon"
                width={24}
                height={24}
              />
            </Link>
          </div>
        </div>

        <div className="flex justify-between pl-0 md:pl-8">
          {displayColorPicker ? (
            <div
              style={{
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: "90",
              }}
            >
              <div
                style={{
                  position: "fixed",
                  top: "1px",
                  right: "0px",
                  bottom: "0px",
                  left: "0px",
                }}
                onClick={handleClose}
              />{" "}
              <button
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  background: "black",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  fontSize: "16px",
                  cursor: "pointer",
                  zIndex: 91,
                }}
                onClick={handleClose}
              >
                ✕
              </button>
              <SketchPicker
                color={selectedfontcolor || "#ffffff"}
                onChange={handleChangeComplete}
              />
            </div>
          ) : null}
          {/* caption edit section*/}
          <div className="hidden md:flex flex-col md:w-[700px] w-full h-[calc(100vh-80px)] border-r border-border px-8 pt-8 bg-[#FFFFFF] mt-[10px] rounded-t-xl ">
            <TopOptionsBar
              addOptions={addOptions}
              videoOptionSession={videoOptionSession}
              handleOptionClick={handleOptionClick}
              isBottomSheetOpen={isBottomSheetOpen}
              AIEmojiHadler={AIEmojiHadler}
              Aiemoji={Aiemoji}
            />
            {Aiemoji ? (
              <div className="flex items-center justify-center h-full">
                <div className="px-4 py-6 flex flex-col w-[200px] text-center justify-center items-center bg-white border-[#F0F0F0] border-[1px] shadow-xl rounded-[10px]">
                  <div>
                    {" "}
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
                  </div>
                  <div>Smart Processing in Progress...</div>{" "}
                </div>{" "}
              </div>
            ) : (
              <>
                <CaptionContent
                  videoOptionSession={videoOptionSession}
                  handleFontClick={handleFontClick}
                  handleClickd={handleClickd}
                  handleColorChange={handleColorChange}
                  captions={captions}
                  setCurrentCaption={setCurrentCaption}
                  currentCaption={currentCaption}
                  handleEdit={handleEdit}
                  currentTime={currentTime}
                  updateCaptionSound={updateCaptionSound}
                />
              </>
            )}
          </div>

          {/* Mobile Bottom Sheet */}
          <BottomSheet
            isOpen={isBottomSheetOpen}
            onClose={() => setBottomSheetOpen(false)}
          >
            <div className="flex-1 px-3 w-full  h-full border-r border-border bg-[#FFFFFF] dark:bg-[#1D1C20] rounded-xl">
              <TopOptionsBar
                addOptions={addOptions}
                videoOptionSession={videoOptionSession}
                handleOptionClick={handleOptionClick}
                isBottomSheetOpen={isBottomSheetOpen}
                AIEmojiHadler={AIEmojiHadler}
              />
              {Aiemoji ? (
                <div className="flex items-center justify-center h-full">
                  <div className="px-4 py-6 flex flex-col w-[200px] text-center justify-center items-center bg-white border-[#F0F0F0] border-[1px] shadow-xl rounded-[10px]">
                    <div>
                      {" "}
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
                    </div>
                    <div>Smart Processing in Progress...</div>{" "}
                  </div>{" "}
                </div>
              ) : (
                <>
                  <CaptionContent
                    videoOptionSession={videoOptionSession}
                    handleFontClick={handleFontClick}
                    handleClickd={handleClickd}
                    handleColorChange={handleColorChange}
                    captions={captions}
                    setCurrentCaption={setCurrentCaption}
                    currentCaption={currentCaption}
                    handleEdit={handleEdit}
                    currentTime={currentTime}
                    updateCaptionSound={updateCaptionSound}
                  />
                </>
              )}
            </div>
          </BottomSheet>

          {/* bottom app bar */}
          <div
            className={`fixed flex flex-col md:hidden bottom-0 left-0 right-0 z-10 transition-transform duration-300 ${
              isBottomSheetOpen ? " translate-y-full" : "translate-y-0"
            }`}
          >
            {/* <div className="fixed bottom-0 left-0 z-40 w-full h-19">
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
            </div> */}

            <div className="py-2 bg-white h-17">
              <div className="h-[2px] w-full border border-[#F0F0F0] bg-[#F9F9F9]"></div>
              <div className="flex items-center justify-between px-6 py-2 rounded-full">
                {addOptions.map((option, index) => (
                  <React.Fragment key={index}>
                    <div
                      onClick={() => {
                        setBottomSheetOpen(true);
                        handleOptionClick(option);
                      }}
                      className="w-32 h-10 flex justify-center items-center gap-2 rounded-full font-semibold text-[#00000099]"
                    >
                      {index === 0 ? <FaClosedCaptioning /> : <Palette />}
                      {option}
                    </div>
                    {index === 0 && (
                      <div className="h-10 w-1 border-l border-[#F0F0F0] bg-[#F9F9F9]"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* videoPreivw */}

          <div className="md:w-[800px] w-full flex flex-col mt-[10px] md:mb-[10px] mb-[0px] md:gap-3 gap-3">
            <div className="items-center justify-center hidden md:flex">
              <div className="border rounded-[10px] p-1 gap-2 bg-white flex items-center justify-center cursor-pointer">
                {["9:16", "1:1", "16:9"].map((resolution) => (
                  <div
                    key={resolution}
                    className={`p-2 rounded ${
                      videoResolution === resolution
                        ? "bg-[#F0F0F0]"
                        : "bg-white"
                    }`}
                    onClick={() => selectResolution(resolution)}
                  >
                    <div
                      className={`rounded border-2 ${
                        videoResolution === resolution
                          ? "border-blue-500"
                          : "border-[#B0B0B0] hover:border-gray-300"
                      }`}
                      style={{
                        width:
                          resolution === "1:1"
                            ? "14px"
                            : resolution === "9:16"
                            ? "14px"
                            : "20px",
                        height:
                          resolution === "1:1"
                            ? "14px"
                            : resolution === "9:16"
                            ? "20px"
                            : "14px",
                      }}
                      aria-label={`${resolution} aspect ratio`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex min-h-[420px]  items-center justify-center">
              {/* {isLoading && (
                <div
                  className="m-1 bg-gray-300 rounded animate-pulse"
                  style={{
                    width: "220px",
                    height: "430px",
                    background:
                      "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
                    animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                  }}
                />
              )} */}
              <VideoWithSubtitles
                usertype={userData?.usertype}
                videoUrl={inputVideo}
                srtUrl={srt}
                captions={captions}
                style={selectedStyle}
                styletempno={styletempno}
                selectedfontcolor={selectedfontcolor}
                position={position}
                fontsize={Fontsize}
                setFontsize={setFontsize}
                onProgress={(currentTime) => {
                  setCurrentCaption(currentTime);
                }}
                videoResolution={videoResolution}
                setDuration={setDuration}
                setIsPlaying={setIsPlaying}
                isPlaying={isPlaying}
                setPosition={setPosition}
                volume={volume}
                setVolume={setVolume}
                onLoadedMetadata={() => setIsLoading(false)}
                onError={() => setIsLoading(false)}
                setCurrentTime={setCurrentTime}
                currentTime={currentTime}
                seek={seek}
                setYPosition={setYPosition}
              />
            </div>

            {/* controls */}
            <div className="relative h-full  bg-[#ffffff] md:pt-3 pt-0 px-2">
              {/* <div className="flex items-center w-full mt-4">
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.01}
                  value={currentTime}
                  onChange={(e) => handelseekbar(e)}
                  className="w-full cursor-pointer"
                />
                <span className="ml-2 text-sm">
                {Math.floor(played * duration)}/{Math.floor(duration)}s
              </span>
              </div> */}
              {/* Gradient overlay - only visible on mobile */}
              {/* <div className="relative md:hidden">
                <div
                  style={{
                    opacity: "32%",
                    content: '""',
                    position: "absolute",
                    top: "-10px",
                    left: "-10px",
                    right: "-10px",
                    height: "10px",
                    background:
                      "linear-gradient(90deg, rgba(255, 205, 131, 0.65) 24.07%, rgba(0, 255, 209, 0.66) 46.29%, #A9A4FF 96.44%)",
                    borderRadius: "12px",
                    filter: "blur(4px)",
                    zIndex: "10",
                  }}
                />
              </div> */}
              <div className="w-full p-2">
                <Slider
                  value={currentTime}
                  onChange={handletimechange}
                  min={0}
                  max={duration}
                  step={0.1}
                  disabled={isPlaying}
                  aria-labelledby="volume-slider"
                  sx={{
                    color: "#000000",
                    height: 10,
                    border: "none",
                    "& .MuiSlider-track": {
                      background: "#000000",
                      border: "none",
                    },
                    "& .MuiSlider-thumb": {
                      height: 18,
                      width: 18,
                      backgroundColor: "#000000",
                      border: "4px solid white",
                      boxShadow: "0px 4px 8px rgba(0,0,0,0.5)",
                    },
                    "& .MuiSlider-rail": {
                      backgroundColor: "#d3d3d3",
                    },
                  }}
                />
              </div>
              <div className="flex items-center justify-between gap-5 p-2 md:justify-around">
                {/* Resolution Dropdown */}
                <div className="relative inline-block">
                  <button
                    className="md:hidden border rounded-[4px] p-2 flex items-center cursor-pointer"
                    onClick={toggleDropdown}
                  >
                    {/* Selected Resolution Box */}
                    <div
                      className={`rounded border-2 ${
                        videoResolution === "1:1" || videoResolution === "9:16"
                          ? "border-blue-500"
                          : "border-[#B0B0B0]"
                      }`}
                      style={{
                        width:
                          videoResolution === "1:1" ||
                          videoResolution === "9:16"
                            ? "14px"
                            : "20px",
                        height:
                          videoResolution === "1:1"
                            ? "14px"
                            : videoResolution === "9:16"
                            ? "20px"
                            : "14px",
                        marginRight: "8px",
                      }}
                    />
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
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute left-0 z-10 items-center w-full mb-2 bg-white border rounded-lg shadow-lg bottom-full">
                      {resolutions.map((resolution) => (
                        <div
                          key={resolution}
                          className={`p-2 ${
                            videoResolution === resolution
                              ? "bg-[#F0F0F0]"
                              : "bg-white"
                          } cursor-pointer`}
                          onClick={() => selectResolution(resolution)}
                        >
                          <div
                            className={`rounded border-2 ${
                              videoResolution === resolution
                                ? "border-blue-500"
                                : "border-[#B0B0B0] hover:border-gray-300"
                            }`}
                            style={{
                              width:
                                resolution === "1:1" || resolution === "9:16"
                                  ? "14px"
                                  : "20px",
                              height:
                                resolution === "1:1"
                                  ? "14px"
                                  : resolution === "9:16"
                                  ? "20px"
                                  : "14px",
                            }}
                            aria-label={`${resolution} aspect ratio`}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Playback Controls */}
                <div className="flex items-center justify-around gap-2 ml-0 md:ml-10">
                  <div className="font-semibold">{currentTime.toFixed(1)}</div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(!isPlaying);
                    }}
                    className="p-2 rounded-full cursor-pointer bg-white/10 hover:bg-white/20 focus:outline-none"
                  >
                    {isPlaying ? (
                      <FaPause className="w-4 h-4" />
                    ) : (
                      <FaPlay className="w-4 h-4" />
                    )}
                  </button>
                  <div className="text-[#898B92]">{duration.toFixed(1)}</div>
                </div>

                {/* Volume Control */}
                <div className="relative">
                  <div
                    className="border p-[6px] md:ml-0 ml-0 rounded-[4px]  border-[#F0F0F0] bg-white  cursor-pointer "
                    onClick={toggleSlider}
                  >
                    <Image
                      src={
                        "https://capsaistore.blob.core.windows.net/capsaiassets/icons/volumeIcon.svg"
                      }
                      className="w-[17px] h-[17px]"
                      height={16}
                      width={24}
                      alt="volume icon"
                    />
                  </div>

                  {/* Slider */}
                  {isSliderVisible && (
                    <div className="absolute bottom-8 -right-1 md:right-0  w-30 h-[125px] border rounded  bg-white py-2  shadow-xl">
                      <Slider
                        value={volume}
                        onChange={handleVolumeChange}
                        orientation="vertical"
                        min={0}
                        max={1}
                        step={0.01}
                        aria-labelledby="volume-slider"
                        sx={{
                          "& .MuiSlider-track": {
                            background: "#000000",
                            height: 8,
                            border: "none",
                          },
                          "& .MuiSlider-thumb": {
                            backgroundColor: "#000000",
                            borderRadius: "50%",
                            width: 8,
                            height: 8,
                            border: "1px solid #000000",
                          },
                          "& .MuiSlider-rail": {
                            backgroundColor: "#4A494D",
                          },
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* <div className="bg-white ">
                <div className="overflow-x-hidden " ref={scrollContainerRef}>
                  <div
                    className="bg-transperant "
                    ref={timelineContainerRef}
                    style={{
                      width: `${Math.max(duration * pixelsPerSecond, 2000)}px`,
                    }}
                  >
                    <CaptionTrack
                      captions={captions}
                      currentTime={currentTime}
                      duration={duration}
                      pixelsPerSecond={pixelsPerSecond}
                      setCurrentTime={setCurrentTime}
                    />
                    <FramePreviews
                      videoSrc={inputVideo}
                      duration={duration}
                      currentTime={currentTime}
                      setCurrentTime={setCurrentTime}
                      pixelsPerSecond={pixelsPerSecond}
                      captionlength={captions.length}
                    />
                  </div>
                </div>
                <div
                  className="absolute bottom-0 w-[70px] h-[80px] right-0"
                  style={{
                    background: "linear-gradient(to right, transparent, white)",
                    pointerEvents: "none",
                  }}
                />
              </div> */}
              <TimelineComponent
                captions={captions}
                currentTime={currentTime}
                duration={duration}
                pixelsPerSecond={pixelsPerSecond}
                setCurrentTime={setCurrentTime}
                inputVideo={inputVideo}
                isPlaying={isPlaying}
                raw={raw}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;

const addOptions = ["Captions", "Style"];
const addoptionsStyle = ["Position", "Font Size"];

// const TimelineComponent = ({
//   captions,
//   setCurrentTime,
//   currentTime,
//   duration,
//   pixelsPerSecond,
//   inputVideo,
//   isPlaying,
// }) => {
//   // const scrollRef = useRef(null);
//   // const [containerWidth, setContainerWidth] = useState(0);

//   // // Update container width on mount and when the window resizes
//   // useEffect(() => {
//   //   const scrollContainer = scrollRef.current;

//   //   const updateContainerWidth = () => {
//   //     if (scrollContainer) {
//   //       setContainerWidth(scrollContainer.clientWidth);
//   //     }
//   //   };

//   //   updateContainerWidth();

//   //   window.addEventListener("resize", updateContainerWidth);

//   //   return () => {
//   //     window.removeEventListener("resize", updateContainerWidth);
//   //   };
//   // }, []);

//   // // Effect to update container width on mount and on window resize
//   // useEffect(() => {
//   //   const handleResize = () => {
//   //     if (scrollRef.current) {
//   //       setContainerWidth(scrollRef.current.offsetWidth);
//   //     }
//   //   };

//   //   handleResize(); // Set initial width
//   //   window.addEventListener("resize", handleResize);
//   //   return () => window.removeEventListener("resize", handleResize);
//   // }, []);

//   // // Scroll the timeline to keep the marker aligned with currentTime
//   // useEffect(() => {
//   //   const scrollContainer = scrollRef.current;
//   //   if (scrollContainer && containerWidth > 0) {
//   //     const markerPosition = currentTime * pixelsPerSecond * 2;
//   //     const timelineWidth = duration * pixelsPerSecond;
//   //     console.log(
//   //       "markerPosition  timelineWidth",
//   //       markerPosition,
//   //       timelineWidth
//   //     );
//   //     let scrollLeft = 0;

//   //     if (timelineWidth <= containerWidth) {
//   //       // Timeline is shorter than container width
//   //       // No need to scroll; center the timeline if you prefer
//   //       scrollLeft = 0;
//   //     } else {
//   //       // Timeline is wider than container width
//   //       // Scroll so that the marker is centered
//   //       scrollLeft = markerPosition - containerWidth / 2;

//   //       // Ensure scrollLeft is within scrollable bounds
//   //       const maxScrollLeft = timelineWidth - containerWidth;
//   //       scrollLeft = Math.min(Math.max(scrollLeft, 0), maxScrollLeft);
//   //     }
//   //     // console.log("scrollLeft", scrollLeft);
//   //     // Scroll the container smoothly
//   //     scrollContainer.scrollTo({
//   //       left: scrollLeft,
//   //       behavior: "smooth",
//   //     });
//   //   }
//   // }, [currentTime, duration, pixelsPerSecond, containerWidth]);
//   // // Handle manual scroll

//   // const timelineWidth = duration * pixelsPerSecond;

//   // // Style for the timeline bar
//   // const timelineStyle = {
//   //   position: "relative",
//   //   width: timelineWidth,
//   //   height: "150px",
//   // };

//   // if (timelineWidth <= containerWidth) {
//   //   timelineStyle.margin = "0 auto";
//   // }

//   // // Center the timeline if it's shorter than the container
//   // if (timelineWidth <= containerWidth) {
//   //   timelineStyle.margin = "0 auto";
//   // }
//   // const markerRef = useRef(null);

//   // // Generate an array of numbers from 0 to duration
//   // const numbers = Array.from({ length: duration + 1 }, (_, i) => i);

//   const scrollRef = useRef(null);
//   const [containerWidth, setContainerWidth] = useState(0);

//   // Automatically scroll the timeline based on current time
//   useEffect(() => {
//     if (scrollRef.current) {
//       // Calculate the scroll position based on current time
//       const scrollPosition = currentTime * pixelsPerSecond - containerWidth / 2;

//       // Smooth scroll to the calculated position
//       scrollRef.current.scrollTo({
//         left: scrollPosition,
//         behavior: "smooth",
//       });
//     }
//   }, [currentTime, containerWidth, pixelsPerSecond]);

//   // Resize observer to update container width
//   useEffect(() => {
//     const handleResize = () => {
//       if (scrollRef.current) {
//         setContainerWidth(scrollRef.current.clientWidth);
//       }
//     };

//     // Initial width calculation
//     handleResize();

//     // Add resize listener
//     window.addEventListener("resize", handleResize);

//     // Cleanup listener
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Update current time (simulated - replace with actual video time)
//   // useEffect(() => {
//   //   const timer = setInterval(() => {
//   //     setCurrentTime(prevTime => {
//   //       const newTime = prevTime + 0.1;
//   //       return newTime > duration ? 0 : newTime;
//   //     });
//   //   }, 100);

//   //   return () => clearInterval(timer);
//   // }, [duration]);

//   return (
//     <div className="relative w-full h-[150px] overflow-hidden">
//       {/* Scrollable timeline container */}
//       <div
//         ref={scrollRef}
//         style={{ overflowX: "auto", scrollbarWidth: "none" }}
//         className="bg-transparent custom-scrollbar"
//       >
//         <div
//           className="relative flex flex-col left-1/2"
//           style={{
//             minWidth: `${duration * pixelsPerSecond + containerWidth}px`,
//           }}
//         >
//           {/* Padding on both sides */}
//           <div
//             style={{ width: `${containerWidth / 2}px` }}
//             className="flex-shrink-0 "
//           />

//           {/* Caption Track */}
//           <CaptionTrack
//             captions={captions}
//             currentTime={currentTime}
//             duration={duration}
//             pixelsPerSecond={pixelsPerSecond}
//           />

//           {/* Frame Previews */}
//           <FramePreviews
//             videoSrc={inputVideo}
//             duration={duration}
//             currentTime={currentTime}
//             pixelsPerSecond={pixelsPerSecond}
//             captionlength={captions.length}
//           />

//           {/* Padding on both sides */}
//           <div
//             style={{ width: `${containerWidth / 2}px` }}
//             className="flex-shrink-0"
//           />
//         </div>
//       </div>

//       {/* Fixed marker */}
//       <div className="pointer-events-none absolute top-0 left-1/2 w-[2px] -translate-x-1/2 h-full bg-black" />
//     </div>
//   );
// };
// const TimelineComponent = ({
//   captions,
//   setCurrentTime,
//   currentTime,
//   duration,
//   pixelsPerSecond,
//   inputVideo,
//   isPlaying,
// }) => {
//   const scrollRef = useRef(null);
//   const [containerWidth, setContainerWidth] = useState(0);

//   // Automatically scroll the timeline based on current time
//   useEffect(() => {
//     if (scrollRef.current) {
//       // Calculate the scroll position based on current time
//       const scrollPosition = currentTime * pixelsPerSecond - containerWidth / 2;

//       // Smooth scroll to the calculated position
//       scrollRef.current.scrollTo({
//         left: scrollPosition,
//         behavior: "smooth",
//       });
//     }
//   }, [currentTime, containerWidth, pixelsPerSecond]);

//   // Resize observer to update container width
//   useEffect(() => {
//     const handleResize = () => {
//       if (scrollRef.current) {
//         setContainerWidth(scrollRef.current.clientWidth);
//       }
//     };

//     // Initial width calculation
//     handleResize();

//     // Add resize listener
//     window.addEventListener("resize", handleResize);

//     // Cleanup listener
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Handle manual scroll
//   const handleScroll = () => {
//     if (scrollRef.current) {
//       const scrollLeft = scrollRef.current.scrollLeft;
//       const newTime = (scrollLeft + containerWidth / 2) / pixelsPerSecond;
//       setCurrentTime(newTime);
//     }
//   };

//   return (
//     <div className="relative w-full h-[150px] overflow-hidden">
//       {/* Scrollable timeline container */}
//       <div
//         ref={scrollRef}
//         onScroll={handleScroll}
//         style={{ overflowX: "auto", scrollbarWidth: "none" }}
//         className="bg-transparent custom-scrollbar"
//       >
//         <div
//           className="relative flex flex-col left-1/2"
//           style={{
//             minWidth: `${duration * pixelsPerSecond + containerWidth}px`,
//           }}
//         >
//           {/* Padding on both sides */}
//           <div
//             style={{ width: `${containerWidth / 2}px` }}
//             className="flex-shrink-0"
//           />

//           {/* Caption Track */}
//           <CaptionTrack
//             captions={captions}
//             currentTime={currentTime}
//             duration={duration}
//             pixelsPerSecond={pixelsPerSecond}
//           />

//           {/* Frame Previews */}
//           <FramePreviews
//             videoSrc={inputVideo}
//             duration={duration}
//             currentTime={currentTime}
//             pixelsPerSecond={pixelsPerSecond}
//             captionlength={captions.length}
//           />

//           {/* Padding on both sides */}
//           <div
//             style={{ width: `${containerWidth / 2}px` }}
//             className="flex-shrink-0"
//           />
//         </div>
//       </div>

//       {/* Fixed marker */}
//       <div className="pointer-events-none absolute top-0 left-1/2 w-[2px] -translate-x-1/2 h-full bg-black" />
//     </div>
//   );
// };
