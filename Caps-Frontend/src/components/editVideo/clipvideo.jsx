"use client";
import Link from "next/link";
import ClipDropDown from "./clipDropDown"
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
import UploadSimple from '../upload-video/UploadSimple'
import UplooadUi from "../upload-video/UploadUi";



const ClipVideo = ({transcriptions,
  inputVideo,
  srt,
  raw,
  keyS3,
  isOneword,
  videourl,
  textPosition,}) => {
    const addOptions = ["Captions", "Style"];
    const [position, setPosition] = useState(300);
    const addoptionsStyle = ["Position", "Font Size"];
    const isMobile = useIsMobile();
    const [Fontsize, setFontsize] = useState(isMobile ? 30 : 22);
    const [ispremium, setIspremium] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);
    const [showExportpopup, setshowExportpopup] = useState(false);
    const [isexportDropdownOpen, setisexportDropdownOpen] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [showfreepopup, setshowfreepopup] = useState(false);
    const [showRefresh, setshowRefresh] = useState(false);
    const [captions, setCaptions] = useState(transcriptions);
    const  [styletempno, setStyletempno] = useState(10);
    const [currentCaption, setCurrentCaption] = useState(0);
    const [yPosition, setYPosition] = useState(50);
    const [videoOptionSession, setVideoOptionSession] = useState(addOptions[0]);
    const captionStyles = useAppStore((state) => state?.captionStyles);
    const [selectedStyle, setSelectedStyle] = useState(captionStyles[9]["style"]);
    const {currentTime,setCurrentTime,isPlaying,setIsPlaying,seek,duration,setDuration,volume,setVolume,} = useVideoState();
    const [selectedfontcolor, setselectedfontcolor] = useState(captionStyles[9]["style"]["color"]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [videoResolution, setVideoResolution] = useState("9:16"); // Default resolution
    const [isSliderVisible, setIsSliderVisible] = useState(false);
    



    const resolutions = ["9:16", "1:1", "16:9"];
    const buttonRef = useRef(null);
    let { user } = useContext(sidebarContext);
    let { userData, loading, error } = useUserData(user?.uid);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const isClicked = useRef(false);
    const router = useRouter();
    const { theme } = useTheme();
    const pixelsPerSecond = 60;
    
    

    


    const handleExportPopup = () => {
    setshowExportpopup(true);
    };

    const handleButtonClick = () => {
        router.push('/upload-video');
    };

    const handelePopupForFreeuser = () => {
    setshowfreepopup(false);
    };
    

    const handleChangeComplete = (color) => {
    // console.log(color, "set hex");
    setselectedfontcolor(color.hex);
    handleColorChange(color.hex);
    };


    const handleClickd = () => {
    setDisplayColorPicker(!displayColorPicker);
    };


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


    const handleFontClick = (index) => {
    const style = captionStyles.find(
      (style) => style.tempNo === index + 1
    )?.style;
    // console.log("Selected Style:", index);
    setStyletempno(index);
    setSelectedStyle(style);
    setselectedfontcolor(captionStyles[index]["style"]["color"]);
    };


    const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    };


    const handleColorChange = (color) => {
    setselectedfontcolor(color);
    };

    const handletimechange = (e) => {
        const newtime = e.target.value;
        setCurrentTime(newtime);
    };

    const toggleSlider = () => {
        setIsSliderVisible(!isSliderVisible);
    };

    const handleExportClick = async (saveCond) => {
  try {
    // 1. Sign in if user not logged in
    if (!user) {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const signedInUser = result.user;
      const additionalUserInfo = getAdditionalUserInfo(result);
      const userData = useUserData(signedInUser.uid);

      if (additionalUserInfo?.isNewUser) {
        await setDoc(doc(db, "users", signedInUser.uid), {
          name: signedInUser.displayName,
          email: signedInUser.email,
          username: signedInUser.email.split("@")[0],
          image: signedInUser.photoURL,
          usertype: "free",
          videomins: 3,
        });

        await sendWelcomeEmail(signedInUser.displayName, signedInUser.email);
      }

      user = signedInUser; // Set user after sign-in
    }

    // 2. If Shuffled Text mode, just download directly
    if (textPosition === "Shuffled text") {
      await downloadMp4FileFromUrl(inputVideo);
      return;
    }

    // 3. Begin Export Process
    setshowExportpopup(false);
    setShowWelcome(true);

    const payload = {
      inputVideo: videourl,
      Fontsize,
      srtUrl: srt,
      font: selectedStyle,
      color: selectedfontcolor,
      xPosition: "45.6",
      yPosition,
      userdata: userData,
      uid: user?.uid,
      save: saveCond,
      keyS3,
      transcriptions: captions,
      isOneword,
      videoResolution,
      soundEffects: captionSounds,
    };

    const toastId = toast.custom(<CustomToast />, { duration: Infinity });

    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style`,
      payload
    );

    let videoUrl = res.data.videoUrl.replace(
      "http://localhost:3000",
      "https://captioncraftbackend.lol"
    );

    inputVideo = videoUrl;
    await downloadMp4FileFromUrl(inputVideo);

    toast.dismiss(toastId);
    toast.custom(<SuccessToast />);
    setShowDone(true);

    // 4. Follow-ups
    if (userData?.videomins <= 1) {
      await sendCreditsRefuleemail(userData.name, userData.email);
    }

    if (userData?.usertype === "premium") {
      router.push("/workspace/projects");
    }
    } catch (error) {
        console.error("Export error:", error);
        setShowWelcome(false);
        toast.error("Failed to export the video.");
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




      
  return (
    
    // Wrapper div for positioning dropdown relative to this container
    <div className='relative'>

    {/* Invisible "Export" button shown only on mobile (md:hidden)
        Positioned above the component (top -10) and right-aligned.
        It toggles the dropdown or opens the premium export popup. */}
        <div
            className="absolute -top-10 right-5 z-50 md:hidden overflow-hidden text-transparent bg-transparent break-words"
            style={{ pointerEvents: "auto", userSelect: "none" }}
            onClick={(e) => {
            e.stopPropagation(); // Prevents click from bubbling to parent
            if (ispremium) {
                // If user is premium, open the export popup
                handleExportPopup();
            } else {
                // If not premium, toggle the export dropdown visibility
                setisexportDropdownOpen(!isexportDropdownOpen);
            }
            }}
        >
            Exportfffffffffff {/* Placeholder export button text */}
        </div>

        {/* Conditional dropdown - only appears if export dropdown is open */}
        {isexportDropdownOpen && (
            <div className="md:hidden flex absolute right-0 top-0 mb-2 w-[208px] bg-white border text-[14px] items-center rounded-lg shadow-lg z-10 p-2">
            
            {/* Export options list */}
            <div className="flex flex-col gap-[20px] text-center">

                {/* Option 1: Export with watermark */}
                <div
                className="border border-[#007BFF] px-[31px] py-[10px] text-[#007BFF] rounded-[6px] cursor-pointer"
                onClick={handleExportPopup}
                >
                With watermark
                </div>

                {/* Option 2: Show premium upgrade popup */}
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
            {/* Overlay container that centers the modal on screen */}
            <div className="flex justify-center items-center absolute inset-0 w-full h-full z-50">

            {/* Dimmed black background to focus on modal */}
            <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>

            {/* Modal box */}
            <div className="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">

                {/* Modal Content Wrapper */}
                <div className="flex flex-col items-center">

                {/* Header Section: Icon + Title + Close Button */}
                <div className="flex justify-between items-center text-sm font-semibold">
                    <div className="flex items-center justify-between text-[20px] ">
                    {/* Folder icon and title */}
                    <Image src={foldericon} width={22} height={22} />
                    <h1 className="ml-[10px]">Save Your Video</h1>
                    </div>

                    {/* Close button (cross icon) */}
                    <button onClick={() => setshowRefresh(false)}>
                    <IoClose className="ml-[70px] w-[33px] h-[33px]" />
                    </button>
                </div>

                {/* Informational message */}
                <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
                    <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
                    Your video will be stored for 24 hours in your folders so
                    you can make any edits later.
                    </div>
                </div>

                {/* Divider line */}
                <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>

                {/* Action Buttons */}
                <div className="flex justify-between item-center gap-[20px] mt-3 text-sm">
                    
                    {/* Save & Export button - calls handelExportType(true) */}
                    <button onClick={() => handelExportType(true)}>
                    <div className="self-stretch px-4 py-2.5 font-medium text-black dark:bg-[#29292B] dark:text-[#FFFFFF] bg-white border border-[#A8A8A8] rounded-[32px] w-[140px]">
                        Save & Export
                    </div>
                    </button>

                    {/* Export Anyway button - calls handelExportType(false) */}
                    <button onClick={() => handelExportType(false)}>
                    <div className="self-stretch px-4 py-2.5 font-semibold text-center text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] bg-black rounded-[32px] w-[140px]">
                        Export Anyway
                    </div>
                    </button>
                </div>

                {/* Bottom message about watermark and Premium upgrade */}
                <div className="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg text-[#276EF1]">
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
                    onClick={handleGoogleSignIn} // Correctly call the function here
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
        // Full-screen centered overlay container
        <div className="flex justify-center items-center absolute inset-0 w-full h-full z-50">

            {/* Background dimming overlay */}
            <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>

            {/* Main popup card */}
            <div className="w-[332px] h-[308px] rounded-[14px] bg-white shadow-md p-5 z-50">
            <div className="flex flex-col items-center">

                {/* Popup illustration */}
                <Image src={freeuserPopupImg} width={100} height={90} />

                {/* Title and description block */}
                <div className="flex flex-col items-center mt-5 w-full">
                <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px]">
                    
                    {/* Headline: encouraging user to upgrade */}
                    <div className="self-stretch w-full text-xl font-semibold text-zinc-800">
                    Unlock with CapsAI Premium
                    </div>

                    {/* Small text explaining premium pricing */}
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

                {/* Action buttons: Free and Premium */}
                <div className="flex gap-3.5 items-center mt-5 text-sm">

                {/* Button to continue with free plan */}
                <button onClick={handelePopupForFreeuser}>
                    <div className="gap-1.5 self-stretch px-10 py-3 my-auto font-medium text-black bg-white border border-[#A8A8A8] rounded-[32px]">
                    Use free
                    </div>
                </button>

                {/* Button to purchase premium plan (currently no onClick handler) */}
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
            
            {/* Header section - hidden on mobile (shown on md and up) */}
            <div className="hidden md:flex items-center justify-between p-3 bg-white border-b">
            
            {/* Logo section (left side) */}
            <div className="text-black flex justify-between items-center">
                <Link href="/">
                {/* Shows dark or light logo based on current theme */}
                <Image
                    width={120}
                    height={60}
                    src={theme === "dark" ? logoDark : logo}
                    alt="Logo"
                />
                </Link>
            </div>

            {/* Right-side action buttons */}
            <div className="flex gap-2">
                
                {/* Upload new video button */}
                <Link
                href="/upload-video"
                className="py-2 px-4 rounded-[10px] text-black dark:text-white bg-white dark:bg-[#1D1C20] border border-[#B0B0B0] dark:border-[#1D1C20] font-medium"
                >
                Upload new
                </Link>

                {/* Export dropdown trigger button */}
                <div
                ref={buttonRef} // reference to detect clicks outside (optional usage)
                onClick={() => {
                    if (ispremium) {
                    handleExportPopup(); // Premium: directly show export popup
                    } else {
                    setisexportDropdownOpen(!isexportDropdownOpen); // Free: toggle dropdown
                    }
                }}
                className="relative flex items-center gap-1.5 py-2 px-4 rounded-[10px] text-white dark:text-black bg-stone-900 dark:bg-white border border-stone-800 font-semibold"
                >
                {/* Icon for export button */}
                <Image
                    src={videoIcon}
                    alt="video"
                    className="w-4"
                    style={{ filter: theme === "dark" ? "invert(1)" : "" }}
                />

                Export

                {/* Arrow icon that rotates if dropdown is open */}
                <svg
                    className={`w-4 h-4 ml-2 transform transition-transform ${
                    isexportDropdownOpen ? "rotate-180" : "rotate-0"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>

                {/* Export dropdown options */}
                {isexportDropdownOpen && (
                    <div className="absolute right-0 top-12 mb-2 w-[208px] bg-white border text-[14px] items-center rounded-lg shadow-lg z-10 p-2">
                    <div className="flex flex-col gap-[20px] text-center">
                        {/* Export with watermark option */}
                        <div
                        className="border border-[#007BFF] px-[31px] py-[10px] text-[#007BFF] rounded-[6px] cursor-pointer"
                        onClick={handleExportPopup}
                        >
                        With watermark
                        </div>

                        {/* Export without watermark - prompts premium upgrade */}
                        <div
                        className="bg-[#2CC46D] px-[31px] py-[10px] text-white rounded-[6px] cursor-pointer"
                        onClick={() => setIsPopupOpen(true)}
                        >
                        Remove Watermark
                        </div>
                    </div>
                    </div>
                )}

                {/* Premium popup modal */}
                {isPopupOpen && (
                    <div className="fixed inset-0 z-50 flex flex-col gap-3 items-center justify-center bg-black/50 p-4">
                    <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-4 sm:w-[450px] sm:p-6 bg-white">
                        <div>
                        <div className="pt-0 pb-4 px-2 text-center text-[18px] font-bold">
                            Go premium and say goodbye to watermarks
                        </div>
                        {/* Subscription plans (component) */}
                        <Plan plandata={planData} />
                        </div>
                    </div>

                    {/* Close button for premium popup */}
                    <div
                        className="w-[102px] h-[45px] bg-black rounded-[6px] text-white p-2 flex gap-1 items-center justify-center text-xl border border-[#E5E5E5]"
                        onClick={() => setIsPopupOpen(false)}
                    >
                        Close
                        <Close className="pt-1" />
                    </div>
                    </div>
                )}
                </div>

                {/* Folder link to go to projects workspace */}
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

            <div className="flex flex-col items-center justify-center w-full md:pl-8 pl-0">
                
                <ClipDropDown/>

                {/* videoPreivew */}
                <div className="md:w-[800px] w-full flex flex-col mt-[10px] md:mb-[10px] mb-[0px] md:gap-3 gap-3">
                    <div className="flex min-h-[420px]  items-center justify-center">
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


                        <div className="relative flex items-center justify-center p-2">

                                <button onClick={handleButtonClick} className="absolute sm:left-7 left-1 bg-white sm:text-[16px] text-[10px] border border-[#F0F0F0] px-4 py-2 rounded-[6px] text-black hover:bg-[#F7F7F7] transition">Add Subtitles</button>
                                {/* Playback Controls */}
                                <div className="flex items-center justify-around gap-2">
                                    <div className="font-semibold">{currentTime.toFixed(1)}</div>
                                    <button
                                    type="button"
                                    onClick={() => {
                                        setIsPlaying(!isPlaying);
                                    }}
                                    className="bg-white/10 hover:bg-white/20 p-2 rounded-full cursor-pointer focus:outline-none"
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
                                <div className="absolute sm:right-9 right-4">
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
                            <TimelineComponent
                                captions={captions}
                                currentTime={currentTime}
                                duration={duration}
                                pixelsPerSecond={pixelsPerSecond}
                                setCurrentTime={setCurrentTime}
                                inputVideo={inputVideo}
                                isPlaying={isPlaying}
                            />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ClipVideo
