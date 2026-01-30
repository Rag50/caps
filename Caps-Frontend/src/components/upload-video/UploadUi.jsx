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
  externalUrl,
  onExternalUrlChange,
  onProceedExternal,
  onClearExternal,
  isFetchingExternalInfo,
  externalError,
  uploadSource,
  videoduration,
  youtubeInfo,
  instagramInfo,
  getPremium,
  setgetPremium,
}) => {
  const { theme } = useTheme();
  const [count, setCount] = useState(1);
  const [isCounting, setIsCounting] = useState(true);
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
        // console.log("event is : ", event);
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
    // console.log("checkLimit Function is called");
    // console.log("event is : ", event);
    // console.log("videoSize is : ", videoSize);
    // console.log("video duration is : ", videoduration);

    const file = event.target.files[0];
    if (!file) return;

    // --- Define Limits for Free Users ---
    const FREE_USER_MAX_DURATION_SEC = 180; // 3 minutes
    const FREE_USER_MAX_SIZE_BYTES = 500 * 1000 * 1000; // 200 MB

    // --- Check if the user is a Free User ---
    // This condition triggers only for logged-in users who are not premium
    // console.log("userdata is : ", userData);
    // console.log("time for the main logic game begins here ...");
    if (loggedIn && userData?.usertype === "free") {
      // 1. Check File Size first (it's fast)
      // console.log("Checking file size for free user:", file.size);
      if (file.size > FREE_USER_MAX_SIZE_BYTES) {
        // console.log("File size exceeds free user limit:", file.size);
        setShowFreeSizePopup(true); // Show the size limit popup
        event.target.value = ""; // Clear the file input
        return; // Stop processing
      }

      // 2. Check Video Duration (needs to load metadata first)
      const videoElement = document.createElement("video");
      videoElement.src = URL.createObjectURL(file);
      videoElement.preload = "metadata";
      const allowedDuration = userData.videomins * 60;

      videoElement.onloadedmetadata = () => {
        URL.revokeObjectURL(videoElement.src); // Free up memory
        if (videoElement.duration > FREE_USER_MAX_DURATION_SEC) {
          // console.log("Video duration exceeds free user limit:", videoElement.duration);
          setShowFreeDurationPopup(true); // Show the duration limit popup
          event.target.value = ""; // Clear the file input
        } else if (allowedDuration < videoElement.duration) {
          // console.log("========= video duration exceeds free minutes left =========");
          setgetPremium(true); // User has run out of their free minutes
        } else {
          // Both size and duration are OK for a free user
          // console.log("Both size and duration are OK for a free user");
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


      <div className="py-3  sm:py-15 flex flex-col gap-6 items-center w-full justify-center sm:w-[500px]  pb-[420px] md:py-15">
     {showVideo ? (
          <div className="flex flex-col gap-3 items-start w-[350px] md:w-[400px] px-0 ">
            <div className="relative flex items-center justify-center bg-[#F0F0F0] dark:bg-[#262729] w-full rounded-[10px]">
              {uploadSource === "youtube" ? (
                <div className="w-full">
                  <img
                    src={
                      videoPreview ||
                      youtubeInfo?.thumbnail ||
                      "https://via.placeholder.com/320x180?text=Thumbnail"
                    }
                    alt="External video thumbnail"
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

            {/* {uploadSource === "instagram" && instagramInfo && (
              <div className="w-full p-3 rounded-[10px] bg-[#F0F0F0] dark:bg-[#1C1D1F]">
                <p className="font-semibold text-sm mb-1 dark:text-white line-clamp-2">
                  {instagramInfo.caption || "Instagram Reel"}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Source: Instagram
                  {instagramInfo.duration && ` • Duration: ${Math.round(instagramInfo.duration)}s`}
                </p>
              </div>
            )} */}

            <h1 className="font-bold mt-4 dark:text-[#6C6C6D]">Choose Language</h1>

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


            <div className="flex justify-between items-center mt-4 mb-1 w-full">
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
                mt-2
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
            <div className="px-3 space-y-2 text-center">
              <h1
                className="text-2xl md:text-4xl font-black text-black dark:text-white"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Upload Video or Paste Link  
              </h1>
              <p className="text-[15px] text-gray-700 dark:text-gray-200">
                {userData?.usertype === "free" 
                  ? "Upload size limit 3min or less, ensure that video you upload shall match the selected language"
                  : "Ensure that video you upload shall match the selected language & has no bg noise"
                }
              </p>
            </div>

            <div className="mt-6 w-full px-3 pb-[220px] md:pb-0 flex flex-col items-center gap-6">
              {/* URL Input Card */}
              <div className="w-full max-w-[640px]">
                <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white dark:bg-[#1C1D1F] border border-gray-200 dark:border-[#2F2F33] shadow-sm">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full">
                    <Image
                      src="/ytinsta.svg"
                      alt="YT Shorts or Insta"
                      width={48}
                      height={48}
                      className="w-14 h-14"
                    />
                  </div>
                  <input
                    type="text"
                    value={externalUrl || ""}
                    onChange={(e) => onExternalUrlChange(e.target.value)}
                    placeholder="Paste YT Shorts or Insta URL here"
                    className="flex-1 bg-transparent focus:outline-none text-sm md:text-base text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                  {isFetchingExternalInfo && (
                    <div className="w-6 h-6">
                      <LottieAnimation
                        wh={24}
                        vb={160}
                        cx={80}
                        r={65}
                        sw={5}
                        sd={12}
                      />
                    </div>
                  )}
                </div>
                {externalError && (
                  <p className="mt-2 text-sm font-semibold text-red-500 text-left">
                    {externalError}
                  </p>
                )}

                {/* Proceed / Clear only when URL present */}
                {(externalUrl || "").trim() && (
                  <div className="mt-3 flex flex-col gap-2">
                    <button
                      onClick={onProceedExternal}
                      disabled={isFetchingExternalInfo}
                      className="w-full py-3 rounded-2xl bg-black text-white font-semibold hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isFetchingExternalInfo && (
                        <div className="w-5 h-5">
                          <LottieAnimation
                            wh={20}
                            vb={160}
                            cx={80}
                            r={65}
                            sw={5}
                            sd={12}
                          />
                        </div>
                      )}
                      {isFetchingExternalInfo ? "Loading..." : "Proceed"}
                    </button>
                    <button
                      onClick={onClearExternal}
                      className="w-full py-3 rounded-2xl bg-white border border-gray-200 text-black font-semibold hover:bg-gray-50 dark:bg-[#262729] dark:border-[#2F2F33] dark:text-white dark:hover:bg-[#2F2F33] transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Or Separator */}
              <p className="text-center text-black dark:text-white my-1 font-medium">Or</p>

              {/* 🧪 TEST BUTTONS - Remove these after testing
              <div className="w-full max-w-[700px] flex gap-2 p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg border border-yellow-400">
                <button
                  onClick={() => setgetPremium(true)}
                  className="flex-1 px-3 py-2 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Test GetPremium Popup
                </button>
                <button
                  onClick={() => setIsLimitExceeded(true)}
                  className="flex-1 px-3 py-2 text-xs bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Test LimitExceeded
                </button>
                <button
                  onClick={() => setShowFreeDurationPopup(true)}
                  className="flex-1 px-3 py-2 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Test Time Limit
                </button>
                <button
                  onClick={() => setShowFreeSizePopup(true)}
                  className="flex-1 px-3 py-2 text-xs bg-purple-500 text-white rounded hover:bg-purple-600"
                >
                  Test Size Limit
                </button>
              </div> */}

              {/* Drag & Drop Box */}
              <div className="w-full max-w-[700px]">
                {/* Hidden input for file upload */}
                <input
                  type="file"
                  accept="video/mp4,video/mov"
                  onChange={checkLimit}
                  style={{ display: "none" }}
                  id="video-upload"
                />

                <label
                  htmlFor="video-upload"
                  className={`flex flex-col justify-center items-center rounded-[18px] h-[280px] md:h-[360px] w-full border-2 ${isDragOver
                    ? "bg-blue-50 border-blue-400 dark:bg-blue-900/30 dark:border-blue-500"
                    : "border-dashed border-gray-300 dark:border-gray-600"
                    } px-4 md:px-6 py-6 md:py-10 bg-white dark:bg-[#1C1D1F] cursor-pointer shadow-sm`}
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
                    {/* Icon with arrow */}
                    <div className="relative flex justify-center items-center w-10 h-10 md:w-14 md:h-14 mb-3 md:mb-4">
                      <div className="w-18 h-18 rounded-xl  flex items-center justify-center text-black dark:text-white">
                        <svg className="w-8 h-8 md:w-[43px] md:h-[42px]" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M29.9183 20.0802V7.62252L22.2958 0H3.32426C2.44261 0 1.59707 0.350233 0.973652 0.973652C0.350233 1.59707 0 2.44261 0 3.32425L0 33.2425C0 34.1242 0.350233 34.9697 0.973652 35.5931C1.59707 36.2166 2.44261 36.5668 3.32426 36.5668H21.0808C20.2946 34.9234 19.9067 33.1178 19.9485 31.2965C19.9903 29.4752 20.4606 27.6894 21.3213 26.0838C22.182 24.4781 23.4089 23.0979 24.9025 22.0548C26.3961 21.0117 28.1145 20.3353 29.9183 20.0802ZM19.9455 1.66213L28.2562 9.97276H19.9455V1.66213ZM8.31064 28.2562V14.9591L21.6077 21.6077L8.31064 28.2562Z" fill="black" />
                          <path fillRule="evenodd" clipRule="evenodd" d="M32.7716 42.0002C38.2794 42.0002 42.7444 37.5352 42.7444 32.0275C42.7444 26.5197 38.2794 22.0547 32.7716 22.0547C27.2638 22.0547 22.7988 26.5197 22.7988 32.0275C22.7988 37.5352 27.2638 42.0002 32.7716 42.0002ZM34.4337 32.0276H37.758L32.7716 27.0412L27.7852 32.0276H31.1095V37.014H34.4337V32.0276Z" fill="#0A7BFF" />
                        </svg>

                      </div>

                    </div>

                    <p className="text-base md:text-lg font-semibold text-black dark:text-white">
                      Drag and drop video or{" "}
                      <span className="text-blue-600 font-semibold">browse</span>
                    </p>
                    <p className="mt-2 text-xs md:text-sm text-gray-600 dark:text-gray-300 px-4">
                      Accepted formats: MP4 and MOV, with a 9:16, 16:9 & 1:1 aspect ratio supported only.
                    </p>

                    <button
                      type="button"
                      className="mt-4 md:mt-5 px-4 md:px-5 py-2 rounded-lg bg-white border border-gray-300 text-black text-xs md:text-sm font-medium shadow-sm dark:bg-[#2A2A2D] dark:border-gray-500 dark:text-white dark:hover:bg-[#333]"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        document.getElementById("video-upload")?.click();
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