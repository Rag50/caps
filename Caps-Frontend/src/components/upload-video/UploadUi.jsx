"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "../common/Button";
import LottieAnimation from "../common/LottieAnimation";
import { MdErrorOutline } from "react-icons/md";
import loader from "../../assets/loader.gif";
import loaderDark from "../../assets/loader-dark.gif";
import Link from "next/link";
import { sidebarContext } from "@/app/layout";
import { useContext } from "react";
import toast from "react-hot-toast";
import { useTheme } from "next-themes";
import ErrorToast from "./common/failedToast";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import { IoIosArrowDown } from "react-icons/io";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { IoClose } from "react-icons/io5";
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
}) => {
  const { theme } = useTheme();

  // const videoStyle = {
  //   maxWidth: "100%",
  //   maxHeight: "100%",
  //   height: "564px",
  // };

  // const videoStyleDesktop = {
  //   height: "564px",
  //   width: "317px",
  // };

  const [count, setCount] = useState(1);
  const [isCounting, setIsCounting] = useState(true);
  const [getPremium, setgetPremium] = useState(false);
  const [usertype, setUsertype] = useState("free");
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  const [styleoption, setstyleoption] = useState(optionSubtitle[0]);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [languageError, setLanguageError] = useState(""); // new for error handling
  const [isDragOver,setIsDragOver]=useState(false);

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

    const videoElement = document.createElement("video");
    const url = URL.createObjectURL(file);
    videoElement.src = url;

    videoElement.onloadedmetadata = () => {
      const { duration, videoWidth, videoHeight } = videoElement;
      URL.revokeObjectURL(url); // Free memory

      console.log(`Video duration: ${duration} seconds`);
      console.log(`Video resolution: ${videoWidth}x${videoHeight}`);

      const nonLoggedInLimit = 180; // 3 minutes in seconds

      if (loggedIn) {
        const allowedDuration = userData.videomins * 60;

        if (duration <= allowedDuration) {
          if (duration <= nonLoggedInLimit) {
            handleFileChange(event);
            setIsLimitExceeded(false);
          } else {
            handleLimitExceeded(event);
          }
        } else {
          userData.usertype === "premium"
            ? setIsLimitExceeded(true)
            : setgetPremium(true);
        }
      } else {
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
      {/* <BottomSheet isVisible={showBottomSheet} theme={theme} />
      <TopRightNotification isVisible={showBottomSheet} /> */}
      {getPremium && (
        <div>
          <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
            <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
            <div className="w-80 p-5 border-2 border-gray-300 dark:border-[#29292B] rounded-2xl text-center shadow-lg bg-white dark:bg-[#1D1C20] z-50">
              <div className="flex justify-center mb-3">
                <Image
                  src={theme === "dark" ? loaderDark : loader}
                  className="w-[135px] h-[112px]"
                />
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
                Your Free Minutes Have Expired!
              </h2>
              <p className="text-sm text-gray-500 dark:text-[#D0D0DA] mb-4">
                You’re out of free minutes, but no worries! 🌟 Unlock CapsAI
                Premium to create unlimited amazing videos.
              </p>
              <Link
                className="bg-black dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] text-white py-2 px-4 w-full block rounded-full text-base hover:bg-gray-800 transition duration-300"
                href={"/pricing"}
              >
                Get Premium
              </Link>
            </div>
          </div>
        </div>
      )}
      {isLimitExceeded && (
        <div>
          <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
            <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
            <div className="w-80 p-5 border-2 border-gray-300 dark:border-[#29292B] rounded-2xl text-center shadow-lg bg-white dark:bg-[#1D1C20] z-50">
              <div className="flex justify-center mb-3">
                <Image
                  src={
                    "https://capsaistore.blob.core.windows.net/capsaiassets/images/fuelLimit.png"
                  }
                  width={83}
                  height={102}
                  alt="fuelLimit"
                  className="w-[83px] h-[102px]"
                />
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
                Fuel your minutes
              </h2>
              <p className="text-sm text-gray-500 dark:text-[#D0D0DA] mb-4">
                Refuel your minutes and unlock endless subtitle generation!
              </p>
              <Link
                className="bg-black dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] text-white py-2 px-4 w-full block rounded-full text-base hover:bg-gray-800 transition duration-300"
                href={"/workspace/pricing"}
              >
                Get more Minutes
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="py-5 sm:py-15 flex flex-col gap-6 items-center w-full justify-center sm:w-[500px]">
        {showVideo ? (
          <div className="flex flex-col gap-3 items-start w-[350px] md:w-[400px] px-0">
            <div className="relative flex items-center justify-center bg-[#F0F0F0]  w-full rounded-[10px]">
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
                className="absolute top-1 right-1 bg-white rounded-[6px] p-2 border-[#F7F7F7]"
                onClick={() => reloadPage()}
                href={"/upload-video"}
              >
                <IoClose />
              </Link>
            </div>

            <h1 className="font-bold">Choose Language</h1>

            <div
              className="relative flex justify-between items-center bg-[#F0F0F0] border-[#F7F7F7] p-2 rounded-[10px] w-full cursor-pointer"
              onClick={() => setShowLanguage(!showLanguage)}
            >
              <div className="flex items-center gap-2 p-2 font-bold">
                {selectedLanguage &&
                  language.find((lang) => lang.value === selectedLanguage)?.img && (
                    <Image
                      src={language.find((lang) => lang.value === selectedLanguage).img}
                      className="w-6 h-6"
                      alt={selectedLanguage}
                    />
                  )}
                {selectedLanguage &&
                  language.find((lang) => lang.value === selectedLanguage)?.lottie && (
                    <Lottie
                      options={{ loop: true, autoplay: true, animationData }}
                      height={24}
                      width={24}
                      className="w-6 h-6"
                    />
                  )}
                {selectedLanguage ? (
                  language.find((lang) => lang.value === selectedLanguage)?.label
                ) : (
                  <span className="text-gray-400">Select</span>
                )}
              </div>

              <div className="p-2 bg-white rounded-lg">
                <IoIosArrowDown
                  style={{
                    transform: showLanguage ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s",
                  }}
                />
              </div>

              {showLanguage && (
                <div className="absolute w-full flex flex-col p-2 gap-2 bg-white top-16 shadow-lg rounded-[10px] left-0 border border-[#F7F7F7] h-[240px] scrollbar-hidden overflow-y-auto z-50">
                  {language.map((lang) => (
                    <div
                      key={lang.value}
                      onClick={() => {
                        setselectedLanguage(lang.value);
                        setLanguageError(""); // clear error on valid selection
                        setShowLanguage(false);
                      }}
                      className={`font-bold flex items-center gap-2 p-2 bg-[#F0F0F0] rounded-[10px]
                        ${
                          lang.value === selectedLanguage
                            ? "border-2 border-black"
                            : "border border-[#F7F7F7]"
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
              <div className="flex items-center gap-2 mt-2 text-sm font-semibold text-red-600">
                <MdErrorOutline className="text-lg" />
                <span>{languageError}</span>
              </div>
            )}


            <h1 className="font-bold">Subtitle length</h1>
            <div className=" flex py-1 bg-[#F0F0F0] dark:bg-black  rounded-[10px]  justify-between px-2 mb-2 w-full item-center md:text-[16px] text-[16px]">
              {optionSubtitle.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleOptionSubtitleLength(item)}
                  className={`rounded-[10px] justify-evenly py-2 items-start w-full  text-center ${
                    item === styleoption
                      ? "bg-white text-[#007BFF] font-bold"
                      : "font-medium  px-8 "
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
            {/* <h1 className="font-bold">Subtitle Position</h1>
            <div className=" flex py-1 bg-[#F0F0F0] dark:bg-black  rounded-[10px]  justify-between px-2 mb-2 w-full item-center md:text-[16px] text-[16px]">
              {optionSubtitlePosition.map((item, index) => (
                <div
                  key={index}
                  onClick={() => hadleTextPosition(item)}
                  className={`rounded-[10px] justify-evenly py-2 items-start w-full  text-center ${
                    item === textPosition
                      ? "bg-white text-[#007BFF] font-bold"
                      : "font-medium  px-8 "
                  }`}
                >
                  {item}
                </div>
              ))}
            </div> */}
            <Button
              name={"Proceed"}
              onClick={onProceedClick}
              wfull={true}
              buttonColor={
                theme === "dark"
                  ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                  : "bg-black"
              }
            />
            {/* {showConfirmationDialog && (
              <>
                
                <div className="overlay-container">
                  <div className="overlay"></div>
                  <div className="confirmation-dialog  gap-1 px-6 py-2 absolute bg-white dark:!bg-[#1D1C20]  items-end">
                    <div
                      className="bg-[#F4F4F4] p-1 rounded-[6px] absolute top-2 right-2 cursor-pointer "
                      onClick={() => reloadPage()}
                    >
                      {" "}
                      <Close className="" />
                    </div>
                    <form
                      onSubmit={confirmUpload}
                      className="flex flex-col gap-1 px-1 py-2 mt-2 rounded-xl"
                    >
                      <div className="w-full mb-[10px]">
                        <h1 className="text-[#5A5961] dark:text-[#9898A8]">
                          Select Language
                        </h1>
                      </div>

                      <div className="flex flex-col h-[300px]">
                        <RadioPositionEnd onRadioChange={handleRadioChange} />
                      </div>

                      <div className="w-full mt-2 ">
                        <h1 className="text-[#5A5961] dark:text-[#9898A8] mb-1">
                          Subtitle Length
                        </h1>
                      </div>
                      <div className=" flex py-1 bg-[#F0F0F0] dark:bg-black  rounded-full  justify-between px-2 mb-2 w-full item-center md:text-[16px] text-[16px]">
                        {optionSubtitle.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleOptionSubtitleLength(item)}
                            className={`rounded-full justify-evenly py-2 items-start ${
                              item === styleoption
                                ? "bg-white dark:bg-[#FFFFFF12] dark:border-[#373739] shadow dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] px-8 rounded-full font-bold text-stone-900 dark:text-white"
                                : "font-medium  px-8 text-[#5A5961] dark:text-[#9898A8]"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <hr class="border-t border-[#E6E6E6] " />
                      <div className="mt-2">
                        <Button
                          name={"Proceed"}
                          onClick={confirmUpload}
                          wfull={true}
                          buttonColor={
                            theme === "dark"
                              ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                              : "bg-black"
                          }
                        />
                      </div>
                    </form>
                  </div>
                </div>
              </>
            )}
             */}
            {!showUploadError && showProgressDialog && (
              <>
                <div className="overlay-container">
                  <div className="overlay"></div>
                  <div className="absolute flex items-center justify-center w-full h-full loader-dialog top-20">
                    <div className="flex flex-col items-center ">
                      <div className="absolute inset-0 dark:bg-[#1D1C20] flex items-center justify-center">
                        <LottieAnimation wh={240} vb={160} cx={80} r={70} sw={3.5} sd={10}/>
                      </div>
                      {isCounting ? (
                        <p
                          className="relative"
                          style={{
                            fontFamily: "Gilroy",
                            fontSize: "32px",
                            fontWeight: 600,
                            lineHeight: "58.08px",
                            textAlign: "center",
                          }}
                        >
                          {count}
                        </p>
                      ) : (
                        <>
                          <p
                            className="relative"
                            style={{
                              fontFamily: "Gilroy",
                              fontSize: "32px",
                              fontWeight: 600,
                              lineHeight: "58.08px",
                              textAlign: "center",
                            }}
                          >
                            {" "}
                            90 %
                          </p>
                          <p
                            className="relative"
                            style={{
                              fontFamily: "Gilroy",
                              fontSize: "14px",
                              fontWeight: 500,
                              lineHeight: "58.08px",
                              textAlign: "center",
                            }}
                          >
                            Almost there...
                          </p>
                        </>
                      )}
                      {isCounting && (
                        <p
                          className="relative"
                          style={{
                            fontFamily: "Gilroy",
                            fontSize: "14px",
                            fontWeight: 500,
                            lineHeight: "58.08px",
                            textAlign: "center",
                          }}
                        >
                          Uploading... Please wait.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="px-3 space-y-3 text-center ">
              <h1
                className="text-3xl font-semibold"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Upload your video
              </h1>
              <p className=" dark:text-[#9898A8] text-[15px]">
                {usertype === "premium"
                  ? " Ensure that video you upload shall match the selected language & has no bg noise"
                  : "Upload size limit 3min or less, ensure that video you upload shall match the selected language "}
              </p>
            </div>

            <div className="mt-1.5 w-full px-3">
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
    className={`flex justify-center items-center rounded-lg h-[355px] w-full max-w-[700px] border ${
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
      <div className="flex items-center justify-center w-16 h-16">
        <img
          src="../../assets/Vector.png"
          alt="upload icon"
          className="object-contain w-10 h-10"
        />
      </div>
      <p className="mt-3 text-lg font-[900] text-gray-900">
        Drag and drop video or{" "}
        <span className="text-blue-600 font-[900]">browse</span>
      </p>
      <p className="px-8 mb-4 text-gray-500">
        Accepted formats: MP4 and MOV, with a 9:16, <br /> 16:9 & 1:1 aspect ratio supported only
      </p>
      <div
        className="mt-4 md:mt-2 dark:bg-[#29292B]"
        style={{
          display: "inline",
          padding: "10px",
          justifyContent: "center",
          borderRadius: "6px",
          border: "1px solid #DCDFE5",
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
        {/* {!user && (
          <Link href={"/login"}
          className="bg-black p-4 rounded-[32px] text-white border  text-[14px] font-bold">
            Login to get more minutes
          </Link>
        )} */}
        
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
          .loader-dialog {
            width: 278px;
            height: 278px;
            border-radius: 18px;
            background-color: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            z-index: 1000;
            top: 30%;
          }

          .overlay-container {
            display: flex;
            justify-content: center;
            align-items: center;
            position: absolute;
            width: 100vw;
            height: 100vh;
            top: 0;
            left: 0;
            z-index: 999;
          }
          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
          }
        `}</style>
      </div>
    </>
  );
};

export default UplooadUi;
export const language = [
  { value: "Hinglish", label: "Hinglish", lottie: true },
  { value: "English", label: "English", img: Usflag },
  { value: "Hindi", label: "Hindi", img: Inflag },
  { value: "Bengali", label: "🐅 Bengali" },
  { value: "Telugu", label: "🛕 Telugu" },
  { value: "Marathi", label: "🚩 Marathi" },
  { value: "Tamil", label: "🌴 Tamil" },
  { value: "Urdu", label: "🕌 Urdu" },
  { value: "Gujarati", label: "🦁 Gujarati" },
  { value: "Kannada", label: "🐘 Kannada" },
  { value: "Punjabi", label: "🌻 Punjabi" },
];

const optionSubtitle = ["One Word", "Multiword"];
const optionSubtitlePosition = ["Shuffled text", "Clean layout"];