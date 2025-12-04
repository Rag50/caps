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
  youtubeUrl,
  onYoutubeUrlChange,
  onProceedYoutube,
  onClearYoutube,
  isFetchingYoutubeInfo,
  youtubeError,
  uploadSource,
  youtubeInfo,
}) => {
  const { theme } = useTheme();
  const [count, setCount] = useState(1);
  const [isCounting, setIsCounting] = useState(true);
  const [getPremium, setgetPremium] = useState(false);
  const [usertype, setUsertype] = useState("free");
  const { loggedIn } = useAppContext();
  const [styleoption, setstyleoption] = useState(optionSubtitle[0]);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const [showFreeDurationPopup, setShowFreeDurationPopup] = useState(false);
  const [showFreeSizePopup, setShowFreeSizePopup] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [languageError, setLanguageError] = useState(""); // new for error handling
  const [isDragOver, setIsDragOver] = useState(false);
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

      {getPremium && (<GetPremium />)}

      {isLimitExceeded && (<LimitExceeded />)}

      {showFreeDurationPopup && (<FreeUserTimeLimit />)}

      {showFreeSizePopup && (<SizeLimit />)}


      <div className="py-5 sm:py-15 flex flex-col gap-6 items-center w-full justify-center sm:w-[500px] md:mt-16 pb-[420px] md:py-15">



        {showVideo ? (
          <div className="flex flex-col gap-3 items-start w-[350px] md:w-[400px] px-0 ">
            <div className="relative flex items-center justify-center bg-[#F0F0F0] dark:bg-[#262729]  w-full rounded-[10px]">
              {uploadSource === "youtube" ? (
                <div className="w-full">
                  <img
                    src={videoPreview || youtubeInfo?.thumbnail || "https://via.placeholder.com/320x180?text=Thumbnail"}
                    alt="YouTube thumbnail"
                    className="object-cover w-full h-[220px] rounded-[10px]"
                  />
                </div>
              ) : (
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
              )}
              <Link
                className="absolute top-1 right-1 bg-white dark:bg-black rounded-[6px] p-2 border-[#F7F7F7]"
                onClick={() => reloadPage()}
                href={"/upload-video"}
              >
                <IoClose />
              </Link>
            </div>

            {/* {uploadSource === "youtube" && youtubeInfo && (
              <div className="w-full p-3 rounded-[10px] bg-[#F0F0F0] dark:bg-[#1C1D1F]">
                <p className="font-semibold text-sm mb-1 dark:text-white line-clamp-2">
                  {youtubeInfo.title}
                </p>
                {youtubeInfo.duration && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Duration: {Math.round(youtubeInfo.duration)}s • Source: YouTube
                  </p>
                )}
              </div>
            )} */}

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
                        ${lang.id === selectedLanguage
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
                  className={`rounded-[10px] justify-evenly py-2 items-start w-full text-center ${item === styleoption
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
            {!showUploadError && showProgressDialog && (<Loader isCounting={isCounting} count={count} />)}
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


            <div className="w-full px-3 mt-6">
              {/* White Rounded Container */}
              <div className="bg-white dark:bg-[#1C1D1F] rounded-2xl border border-gray-200 dark:border-[#2F2F33] p-4 space-y-4">
                {/* URL Input Field */}
                <div className="flex items-center gap-2 p-3 border rounded-2xl bg-gray-50 dark:bg-[#262729] border-gray-200 dark:border-[#2F2F33]">
                  {/* YouTube Shorts Icon */}
                  <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={youtubeUrl}
                    onChange={(e) => onYoutubeUrlChange(e.target.value)}
                    placeholder="Paste YT Shorts or Insta URL here"
                    className={`flex-1 bg-transparent focus:outline-none text-sm md:text-base ${
                      youtubeUrl 
                        ? 'text-blue-600 dark:text-blue-400' 
                        : 'text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400'
                    }`}
                  />
                  {isFetchingYoutubeInfo && (
                    <Image
                      src={theme === "dark" ? loaderDark : loader}
                      alt="loading"
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  )}
                </div>
                {youtubeError && (
                  <p className="text-sm font-semibold text-red-500 text-left">
                    {youtubeError}
                  </p>
                )}

                {/* Proceed and Clear Buttons - Only show when URL is entered */}
                {youtubeUrl.trim() && (
                  <>
                    {/* Proceed Button */}
                    <button
                      onClick={onProceedYoutube}
                      disabled={isFetchingYoutubeInfo}
                      className="w-full py-3 px-5 rounded-2xl bg-black dark:bg-white text-white dark:text-black font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Proceed
                    </button>

                    {/* Clear Button */}
                    <button
                      onClick={onClearYoutube}
                      className="w-full py-3 px-5 rounded-2xl bg-white dark:bg-[#262729] border border-gray-300 dark:border-[#2F2F33] text-black dark:text-white font-semibold hover:bg-gray-50 dark:hover:bg-[#2F2F33] transition-colors"
                    >
                      Clear
                    </button>
                  </>
                )}
              </div>

              {/* Or Separator */}
              <p className="text-center text-black dark:text-white my-4 font-medium">
                Or
              </p>

              {/* Drag and Drop Zone */}
              <div className="w-full pb-[270px] md:pb-0">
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
                  className={`flex flex-col justify-center items-center rounded-2xl w-full border-2 ${isDragOver ? 'bg-blue-50 border-blue-400 dark:bg-blue-900/20' : 'border-dashed border-gray-300 dark:border-gray-600'
                    } px-3 sm:px-6 py-12 bg-white dark:bg-[#1C1D1F] cursor-pointer`}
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
                    {/* Large Upload Icon */}
                    <div className="flex justify-center items-center w-20 h-20 mb-4">
                      {/* Document with play symbol and upward arrow icon */}
                      <div className="relative w-16 h-16">
                        {/* Document/Video Icon Base */}
                        <svg
                          className="w-16 h-16 text-black dark:text-white absolute"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        {/* Play Symbol Overlay (centered on document) */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg
                            className="w-10 h-10 text-black dark:text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        {/* Upward Arrow Overlay (blue, top-right) */}
                        <div className="absolute -top-1 -right-1">
                          <svg
                            className="w-7 h-7 text-blue-600 dark:text-blue-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Main Text */}
                    <p className="mt-2 text-base font-semibold text-black dark:text-white">
                      Drag and drop video or{" "}
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">browse</span>
                    </p>

                    {/* Format Info */}
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      Accepted formats: MP4 and MOV, with a 9:16, 16:9 & 1:1 aspect ratio supported only.
                    </p>

                    {/* Select Files Button */}
                    <button
                      type="button"
                      className="mt-6 px-6 py-2 rounded-lg bg-gray-100 dark:bg-[#2F2F33] border border-gray-300 dark:border-gray-600 text-black dark:text-white text-sm font-medium hover:bg-gray-200 dark:hover:bg-[#3F3F43] transition-colors pointer-events-auto"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        document.getElementById('video-upload')?.click();
                      }}
                    >
                      Select files
                    </button>
                  </div>
                </label>
              </div>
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
  { id: "hinglish", value: "he", label: "Hinglish", lottie: true },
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

const optionSubtitle = ["One Word", "Multiword"];
const optionSubtitlePosition = ["Shuffled text", "Clean layout"];