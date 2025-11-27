"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "../common/Button";
import LottieAnimation from "../common/LottieAnimation";
import { MdErrorOutline } from "react-icons/md";
import loader from "../../assets/loader.gif";
import loaderDark from "../../assets/loader-dark.gif";
import Link from "next/link";
import { useAppContext } from '@/context/AppContext';
import { useContext } from "react";
import toast from "react-hot-toast";
import { useTheme } from "../../context/ThemeContext";
import ErrorToast from "./common/failedToast";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import { IoIosArrowDown } from "react-icons/io";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { IoClose } from "react-icons/io5";
import GetPremium from "./popups/GetPremium"
import LimitExceeded from "./popups/LimitExceeded"
import FreeUserTimeLimit from "./popups/FreeUserTimeLimit"
import SizeLimit from "./popups/SizeLimit"
import Loader from "./popups/Loader"
import Demopopup from "./popups/Demopopup"
const UplooadUi = ({
  handleFileChange,
  confirmUpload,
  videoPreview,
  showVideo,
  showProgressDialog,
  userData,
  setisOneword,
  setselectedLanguage,
  selectedLanguage,
  showUploadError,
  setTextPosition,
  videoSize,
}) => {
  const { theme } = useTheme();
  const [count, setCount] = useState(1);
  const [isCounting, setIsCounting] = useState(true);
  const [getPremium, setgetPremium] = useState(false);
  const [usertype, setUsertype] = useState("free");
  const {loggedIn } =useAppContext();
  const [styleoption, setstyleoption] = useState(optionSubtitle[0]);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const [showFreeDurationPopup, setShowFreeDurationPopup] = useState(false);
  const [showFreeSizePopup, setShowFreeSizePopup] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [languageError, setLanguageError] = useState(""); // new for error handling
  const [isDragOver,setIsDragOver]=useState(false);
  const [showDemoPopup, setShowDemoPopup] = useState(false);

  const handleFileClick = () => {
    if (!loggedIn) {
      window.location.href = "/login"; // Adjust the URL based on your routing setup
      // toast.error('You must be logged in to upload a video.');
      return;
    }
  };

  const handleContinue = () => {
    if (!selectedLanguage) {
      setLanguageError("Please select a language before continuing");
      return false; // ⛔ invalid
    }

    setLanguageError(""); // ✅ valid
    return true;
  };

  const onProceedClick = () => {
    if (handleContinue()) {
      confirmUpload(); // only runs if language is selected
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('video/')) {
        const event = { target: { files: [file] } };
        checkLimit(event);
      }
    }
  };

  useEffect(() => {
    if (showProgressDialog) {
      if (count <= 90) {
        const interval = setInterval(() => {
          setCount((prevCount) => {
            if (prevCount < 90) {
              return prevCount + 1;
            } else {
              setIsCounting(false); // Stop counting after 90
              clearInterval(interval);
              return prevCount;
            }
          });
        }, 100); // Adjust the interval as needed

        return () => clearInterval(interval);
      }
    } else {
      setIsCounting(true); // Reset counting when dialog is hidden
      setCount(1); // Reset count
    }
  }, [showProgressDialog, count]);
  const reloadPage = () => {
    window.location.reload();
  };

  
const checkLimit = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // --- Define Limits for Free Users ---
    const FREE_USER_MAX_DURATION_SEC = 180; // 3 minutes
    const FREE_USER_MAX_SIZE_BYTES = 50 * 1000 * 1000; // 50 MB

    // --- Check if the user is a Free User ---
    // This condition triggers only for logged-in users who are not premium
    if (loggedIn && userData?.usertype !== "premium") {
      // 1. Check File Size first (it's fast)
      if (videoSize > FREE_USER_MAX_SIZE_BYTES) {
        setShowFreeSizePopup(true); // Show the size limit popup
        event.target.value = ""; // Clear the file input
        return; // Stop processing
      }

      // 2. Check Video Duration if size is okay
      const videoElement = document.createElement("video");
      videoElement.src = URL.createObjectURL(file);

      videoElement.onloadedmetadata = () => {
        URL.revokeObjectURL(videoElement.src); // Free up memory
        if (videoElement.duration > FREE_USER_MAX_DURATION_SEC) {
          setShowFreeDurationPopup(true); // Show the duration limit popup
          event.target.value = ""; // Clear the file input
        } else {
          // Both size and duration are OK for a free user
          handleFileChange(event);
        }
      };
      return; // End the function here for free users
    }

    // --- Existing Logic for Premium Users or Not Logged-In Users ---
    // This part remains unchanged and will run if the user is premium or not logged in.
    const videoElement = document.createElement("video");
    videoElement.src = URL.createObjectURL(file);

    videoElement.onloadedmetadata = () => {
      const { duration } = videoElement;
      URL.revokeObjectURL(videoElement.src); // Free memory

      const nonLoggedInLimit = 180;

      if (loggedIn) { // This block is now effectively for premium users only
        const allowedDuration = userData.videomins * 60;
        if (duration <= allowedDuration) {
          handleFileChange(event);
        } else {
          setgetPremium(true); // User has run out of their premium minutes
        }
      } else { // Not logged-in user logic
        if (duration <= nonLoggedInLimit) {
          handleFileChange(event);
        } else {
          handleLimitExceeded(event);
        }
      }
    };
  };

  const handleLimitExceeded = (event) => {
    event.target.value = "";
    toast.custom(<ErrorToast />);
  };

  const handleOptionSubtitleLength = (item) => {
    setstyleoption(item);
    if (item == "One Word") {
      setisOneword(true);
    } else {
      setisOneword(false);
    }
  };
  const hadleTextPosition = (item) => {
    setTextPosition(item);
  };
  useEffect(() => {
    if (userData?.usertype === "premium") {
      setUsertype("premium");
    }
  }, [userData]);
  const [videoWidth, setVideoWidth] = useState(0);
  const [videoHeight, setVideoHeight] = useState(0);
  const [ratio, setRatio] = useState("1:1");

  
  return (
    <>

      {showDemoPopup && <Demopopup onClose={() => setShowDemoPopup(false)} />}

      {getPremium && (<GetPremium/>)}
      
      {isLimitExceeded && (<LimitExceeded/> )}

      {showFreeDurationPopup && (<FreeUserTimeLimit/>)}
      
      {showFreeSizePopup && (<SizeLimit/>)}

      
      <div className="py-5 sm:py-15 flex flex-col gap-6 items-center w-full justify-center sm:w-[500px] md:mt-16 pb-[420px] md:py-15">
        {showVideo ? (
          <div className="flex flex-col gap-3 items-start w-[350px] md:w-[400px] px-0 ">
            <div className="relative flex items-center justify-center bg-[#F0F0F0] dark:bg-[#262729]  w-full rounded-[10px]">
              <video
                className="object-cover"
                style={{
                  width: videoWidth,
                  height: videoHeight,
                }}
                onLoadedMetadata={(e) => {
                  const video = e.target;
                  const ratio = video.videoWidth / video.videoHeight;
                  if (ratio === 9 / 16) {
                    setVideoWidth(108);
                    setVideoHeight(152);
                  } else if (ratio === 16 / 9) {
                    setVideoWidth(152);
                    setVideoHeight(108);
                  } else {
                    // Default size
                    setVideoWidth(108);
                    setVideoHeight(108);
                  }
                }}
              >
                <source src={videoPreview} type="video/mp4" />
                Your browser does not support the video tag .
              </video>
              <Link
                className="absolute top-1 right-1 bg-white dark:bg-black rounded-[6px] p-2 border-[#F7F7F7]"
                onClick={() => reloadPage()}
                href={"/upload-video"}
              >
                <IoClose />
              </Link>
            </div>

            <h1 className="font-bold dark:text-[#6C6C6D]">Choose Language</h1>

            <div
              className="relative flex justify-between items-center bg-[#F0F0F0] dark:bg-[#262729] border-[#F7F7F7] p-2 rounded-[10px] w-full cursor-pointer"
              onClick={() => setShowLanguage(!showLanguage)}
            >
              <div className="flex gap-2 items-center p-2 font-bold">
                {selectedLanguage &&
                  language.find((lang) => lang.id === selectedLanguage)?.img && (
                    <Image
                      src={language.find((lang) => lang.id === selectedLanguage).img}
                      className="w-6 h-6"
                      alt={selectedLanguage}
                    />
                  )}
                {selectedLanguage &&
                  language.find((lang) => lang.id === selectedLanguage)?.lottie && (
                    <Lottie
                      options={{ loop: true, autoplay: true, animationData }}
                      height={24}
                      width={24}
                      className="w-6 h-6"
                    />
                  )}
                {selectedLanguage ? (
                  language.find((lang) => lang.id === selectedLanguage)?.label
                ) : (
                  <span className="text-gray-400">Select</span>
                )}
              </div>

              <div className="p-2 bg-white rounded-lg dark:bg-black">
                <IoIosArrowDown
                  style={{
                    transform: showLanguage ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s",
                  }}
                />
              </div>

              {showLanguage && (
                <div className="absolute w-full flex flex-col p-2 gap-2 bg-white dark:bg-[#262729] top-16 shadow-lg rounded-[10px] left-0 border border-[#F7F7F7] dark:border-[#262729] h-[240px] scrollbar-hidden overflow-y-auto z-50">
                  {language.map((lang) => (
                    <div
                      key={lang.id}
                      onClick={() => {
                        setselectedLanguage(lang.id);
                        setLanguageError(""); // clear error on valid selection
                        setShowLanguage(false);
                      }}
                      className={`font-bold flex items-center gap-2 p-2 bg-[#F0F0F0] dark:bg-black rounded-[10px]
                        ${
                          lang.id === selectedLanguage
                            ? "border-2 border-black dark:border-l dark:border-r dark:border-gray-700"
                            : "border border-[#F7F7F7] dark:border-none"
                        }`}
                    >
                      {lang.lottie && (
                        <div className="w-6 h-6">
                          <Lottie
                            options={{
                              loop: true,
                              autoplay: true,
                              animationData,
                            }}
                            height={24}
                            width={24}
                            className="w-6 h-6"
                          />
                        </div>
                      )}
                      {lang.img && (
                        <Image src={lang.img} className="w-6 h-6" alt={lang.label} />
                      )}
                      {lang.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 👇 Error below dropdown */}
            {languageError && (
              <div className="flex gap-2 items-center mt-1 text-sm font-semibold text-red-600">
                <MdErrorOutline className="text-lg" />
                <span>{languageError}</span>
              </div>
            )}


            <div className="flex justify-between items-center mb-1 w-full">
              <h1 className="font-bold dark:text-[#6C6C6D]">Subtitle length</h1>
              <button 
                onClick={() => setShowDemoPopup(true)}
                className="text-blue-500 hover:text-blue-700 text-base font-semibold"
              >
                See Demo
              </button>
            </div>
            <div className=" flex py-1 bg-[#F0F0F0] dark:bg-[#262729]  rounded-[10px]  justify-between px-2 mb-2 w-full item-center md:text-[16px] text-[16px]">
              {optionSubtitle.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleOptionSubtitleLength(item)}
                  className={`rounded-[10px] justify-evenly py-2 items-start w-full text-center ${
                    item === styleoption
                      ? "bg-white text-blue-700 dark:text-white font-bold dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                      : "font-medium "
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
            <button
              onClick={onProceedClick}
              className={`
                w-full 
                py-3 
                px-5
                rounded-3xl 
                transition-colors 
                duration-300
                font-black
                ${theme === 'dark' 
                    ? 'bg-white text-black hover:bg-gray-200' 
                    : 'bg-black text-white hover:bg-gray-700'
                }
              `}
            >
              Proceed
            </button>
            {!showUploadError && showProgressDialog && (<Loader isCounting={isCounting} count={count}/>)}
          </div>
        ) : (
          <>
            <div className="px-3 space-y-3 text-center">
              <h1
                className="text-3xl font-semibold"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Upload your video
              </h1>
              <p className=" dark:text-[#6C6C6D] text-[15px]">
                {usertype === "premium"
                  ? " Ensure that video you upload shall match the selected language & has no bg noise"
                  : "Upload size limit 3min or less, ensure that video you upload shall match the selected language "}
              </p>
            </div>

            <div className="mt-1.5 w-full px-3 dark:bg-black pb-[270px] md:pb-0">
            {/* Hidden input for file upload */}
            <input
              type="file"
              accept="video/mp4,video/mov"
              onChange={checkLimit}
              style={{ display: "none" }}
              id="video-upload"
            />

            {/* Entire div is clickable and supports drag-drop */}
            <label
              htmlFor="video-upload"
              className={`flex justify-center items-center rounded-lg h-[355px] w-full max-w-[700px] border dark:border-2 dark:bg-[#1C1D1F] dark:border-[#262729] ${
                isDragOver ? 'bg-blue-50 border-blue-400' : 'border-dashed border-gray-900/25'
              } px-3 sm:px-6 py-20 bg-slate-50 dark:bg-[#1D1C20] m-auto mobile-only-styles cursor-pointer`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                handleDrop(e);
              }}
            >
              <div className="flex flex-col items-center w-full text-center pointer-events-none">
                <div className="flex justify-center items-center w-16 h-16">
                  {/* Light theme image */}
                  <img
                    src="../../assets/Vector.png"
                    alt="upload icon"
                    className="block object-contain w-10 h-10 dark:hidden"
                  />

                  {/* Dark theme image */}
                  <img
                    src="../../assets/vector1.png"
                    alt="upload icon"
                    className="hidden object-contain w-10 h-10 dark:block"
                  />
                </div>
                <p className="mt-3 text-lg font-[900] text-gray-900 dark:text-white">
                  Drag and drop video or{" "}
                  <span className="text-blue-600 font-[900]">browse</span>
                </p>
                <p className="mb-4 text-gray-500 md:px-8">
                  Accepted formats: MP4 and MOV, with a 9:16, <br className="hidden md:block" /> 16:9 & 1:1 aspect ratio supported only
                </p>
                <div
                  className="mt-4 md:mt-2 dark:bg-[#1C1D1F]"
                  style={{
                    display: "inline",
                    padding: "10px",
                    justifyContent: "center",
                    borderRadius: "6px",
                    border: "1px solid #6C6C6D",
                    width: "108px",
                    marginInline: "10px",
                  }}
                >
                  Select
                </div>
              </div>
            </label>
          </div>


          </>
        )} 
        
        <style jsx>{`
          .upload-button {
            margin-top: 20px;
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
          }

          .browse {
            color: #0a7bff;
          }
          .confirmation-dialog {
            top: px;
            width: 360px;

            border-radius: 18px;
            padding: 20px;
            background-color: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            z-index: 1000;
          }

          @media (max-width: 768px) {
            .mobile-only-styles {
              width: 333.47px;
              height: 427.11px;
              top: 112px;
              left: 0.76px;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default UplooadUi;
export const language = [
  { id: "hinglish", value: "en", label: "Hinglish", lottie: true },
  { id: "english", value: "en", label: "English", img: Usflag },
  { id: "hindi", value: "hi", label: "Hindi", img: Inflag },
  { id: "bengali", value: "bn", label: "🐅 Bengali" },
  { id: "telugu", value: "te", label: "🛕 Telugu" },
  { id: "marathi", value: "mr", label: "🚩 Marathi" },
  { id: "tamil", value: "ta", label: "🌴 Tamil" },
  { id: "urdu", value: "ur", label: "🕌 Urdu" },
  { id: "gujarati", value: "gu", label: "🦁 Gujarati" },
  { id: "kannada", value: "kn", label: "🐘 Kannada" },
  { id: "punjabi", value: "pa", label: "🌻 Punjabi" },
];

const optionSubtitle = ["One Word" , "Multiword"];
const optionSubtitlePosition = ["Shuffled text", "Clean layout"];