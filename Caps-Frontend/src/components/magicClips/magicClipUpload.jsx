"use client";

import Image from "next/image";
import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { Close, YouTube } from "@mui/icons-material";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import Link from "next/link";
import LottieAnimation from "../common/LottieAnimation";
import Lottie from "lottie-react";
import animationData from "../../assets/exportanimation.json";
import { IoIosArrowDown } from "react-icons/io";
import videoIcon from "../../assets/video/video-icon-black.png"; ///video/video-icon-black.png
import hinglish from "../../assets/icon/hinglish.png";
import ToastError, { showToastError } from "../ui/ToastError";
import toast from "react-hot-toast";
import MagicClips from "../workspace/magicClips";
import AppSideBar from "../appsidebar";
import AppNavBar from "../appnavbar";
import { SidebarProvider } from "../../context/SidebarContext";
import axios from "axios";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

const MagicClipUpload = ({}) => {
  const router = useRouter();
  const [video, setVideo] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [file, setFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const [getPremium, setgetPremium] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [videoWidth, setVideoWidth] = useState(0);
  const [videoHeight, setVideoHeight] = useState(0);
  const [showLanguage, setShowLanguage] = useState(false);
  const [selectedLanguage, setselectedLanguage] = useState("Hinglish");
  const [selectedDuration, setSelectedDuration] = useState("Auto");
  const [YouTubeLink, setYouTubeLink] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState("");
  const [showUploadError, setShowUploadError] = useState(false);
  const [showMagicClips, setShowMagicClips] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);

  const handleUpload = async (file) => {
    if (!file) return;
    setShowVideo(true);
    setShowConfirmationDialog(true);
  };

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    const videoObject = URL.createObjectURL(uploadedFile);
    setVideoPreview(videoObject);
    setThumbnailUrl(""); // Clear thumbnail if any
    sessionStorage.setItem("video", videoObject);
    handleUpload(uploadedFile);
  };

  const handleLimitExceeded = (e) => {
    setIsLimitExceeded(true);
    setFile(null);
    e.target.value = null;
    showToastError(
      "Video length exceeded. Please upload a video less than 3 minutes."
    );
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

      const nonLoggedInLimit = 7200; // 120 minutes in seconds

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

  const closeModal = () => {
    setShowVideo(false);
    setShowConfirmationDialog(false);
    setVideoPreview(null);
    setFile(null);
    setIsLimitExceeded(false);
    setgetPremium(false);
    setYouTubeLink("");
    setVideoWidth(0);
    setVideoHeight(0);
  };

  const validateYouTubeUrl = (url) => {
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    return pattern.test(url);
  };

  const getYouTubeID = (inputUrl) => {
    try {
      const urlObj = new URL(inputUrl);
      const hostname = urlObj.hostname;

      if (hostname.includes("youtube.com")) {
        if (urlObj.pathname.startsWith("/watch")) {
          return urlObj.searchParams.get("v");
        } else if (urlObj.pathname.startsWith("/shorts/")) {
          return urlObj.pathname.split("/shorts/")[1].split("?")[0];
        }
      } else if (hostname === "youtu.be") {
        return urlObj.pathname.slice(1);
      }
    } catch {
      return null;
    }
  };

  const handleGetVideo = async (url) => {
    setError("");

    if (!url.trim() || !validateYouTubeUrl(url)) {
      setError("Please enter a valid YouTube Video or Shorts URL.");
      setIsFetching(false);
      return;
    }

    const videoId = getYouTubeID(url);
    if (!videoId) {
      setError("Invalid YouTube URL. Please check and try again.");
      setIsFetching(false);
      return;
    }

    const qualities = ["maxresdefault", "hqdefault", "sddefault", "mqdefault"];
    let foundThumbnail = null;

    for (const quality of qualities) {
      const testUrl = `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
      try {
        const response = await fetch(testUrl, { method: "HEAD" });
        if (response.ok) {
          foundThumbnail = testUrl;
          break;
        }
      } catch (_) {}
    }

    if (foundThumbnail) {
      setThumbnailUrl(foundThumbnail);
    } else {
      setError("Thumbnail not found. Try another video.");
    }
    // console.log("thumbnail url is : " , thumbnailUrl);

    setIsFetching(false);
  };

  const { user } = useAppContext();

  const confirmUpload = async (e) => {
    e.preventDefault();

    console.log(" confirmUpload called");
    console.log("Current state - YouTubeLink:", YouTubeLink);
    console.log("Current state - File:", file);

    // 1. Validate Input
    if (!YouTubeLink && !file) {
      console.log("No YouTube link or local file provided.");
      setError("Please provide a YouTube link or upload a video.");
      return;
    }

    setUploading(true);
    // Enable the loading UI (Progress Dialog)
    setShowProgressDialog(true);
    // Show confirmation dialog state as well if needed by the UI logic
    setShowConfirmationDialog(false);

    try {
      let finalVideoUrl = "";

      // 2. Handle Local File Upload
      if (file && !YouTubeLink) {
        console.log("Processing local file upload...");

        // a. Prepare FormData for INIT
        const initFormData = new FormData();
        initFormData.append("originalFilename", file.name);
        initFormData.append("language", selectedLanguage || "en");

        // Optional: Include user data if available (mirroring UploadSimple)
        if (userData) {
          initFormData.append("useerdata", JSON.stringify(userData));
          initFormData.append("uid", user?.uid || "");
        }

        console.log(
          "Sending /api/process-video-init request with FormData:",
          initFormData
        );

        // b. Get Firebase Token
        let idToken = null;
        if (user && user.getIdToken) {
          idToken = await user.getIdToken();
        }

        // c. Call INIT endpoint
        const initResponse = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video-init-magiclip`,
          initFormData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
          }
        );

        console.log(
          "Received /api/process-video-init response:",
          initResponse.data
        );

        // d. Extract upload URL and rawVideoUrl (gsUrl) from response
        const initPayload = initResponse?.data?.data ?? initResponse?.data;
        const uploadUrl = initPayload?.uploadUrl;
        const gsUrl = initPayload?.rawVideoUrl;
        const projectId = initPayload?.projectId;

        if (!uploadUrl) {
          throw new Error("Upload URL not received from server");
        }

        if (!gsUrl) {
          throw new Error("Raw video URL not received from server");
        }

        console.log("Upload URL:", uploadUrl);
        console.log("GS URL (rawVideoUrl):", gsUrl);
        console.log("Project ID:", projectId);

        // e. Upload file to signed URL
        console.log("Uploading file to signed URL...");
        await axios.put(uploadUrl, file, {
          headers: {
            "Content-Type": "video/*",
          },
        });

        console.log("File uploaded successfully to:", gsUrl);

        // f. Send gsUrl to Magic Clips API
        const SendingGsUrl = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/generate-viral-clips`,
          {
            videoUrl: gsUrl,
            projectId: projectId,
          },
          {
            headers: {
              "Content-Type": "application/json",
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
          }
        );

        console.log("Successfully sent the gsUrl", SendingGsUrl.data);

        finalVideoUrl = gsUrl;
      } else if (YouTubeLink) {
        // 3. Handle YouTube Link
        console.log("Processing YouTube link:", YouTubeLink);
        
        let idToken = null;
        if (user && user.getIdToken) {
          idToken = await user.getIdToken();
        }

        const youtubeResponse = await axios.post(
          `${process.env.NEXT_PUBLIC_API_MAGIC_URL}/api/generate-viral-clips`,
          {
            videoUrl: YouTubeLink,
          },
          {
            headers: {
              "Content-Type": "application/json",
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
            },
          }
        );

        console.log("YouTube processing response:", youtubeResponse.data);
        finalVideoUrl = YouTubeLink;
      }

      console.log("Final video URL:", finalVideoUrl);

      // 5. Success - Show MagicClips UI
      router.push("/workspace/projects");
      setShowProgressDialog(false);
    } catch (err) {
      console.error("Error in upload/processing:", err);
      // setUploadError(err.message); // If you have error state
      setShowProgressDialog(false);
      setUploading(false);
    }
  };

  if (showMagicClips) {
    return (
      <SidebarProvider>
        <div className="flex flex-row md:items-start md:justify-start justify-center md:bg-[#F7F7F7] h-screen w-full">
          <AppSideBar />
          <div className="flex flex-col w-full h-full md:p-0 p-0">
            <AppNavBar />
            <MagicClips />
          </div>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <div className="flex flex-col items-center pt-6 dark:bg-black">
      {showMagicClips ? (
        <MagicClips />
      ) : (
        <>
          <ToastError />
          {!showVideo ? (
            <div className="w-full md:w-[600px] md:p-0 p-2 ">
              <div className="px-3 space-y-3 text-center ">
                <h1
                  className="text-3xl "
                  style={{ fontFamily: "Anton, sans-serif" }}
                >
                  CREATE AI CLIPS
                </h1>
                <p className=" dark:text-[#9898A8]">
                  Turn longer videos into perfect Shorts, Reels, or Tiktoks
                </p>
              </div>
              <div className="w-full mt-12 ">
                <div className="flex w-full items-center rounded-[10px]  border border-[#F0F0F0] justify-between px-3 py-2 bg-[#F7F7F7] ">
                  <div className="flex items-center gap-4 md:w-3/4 ">
                    <Image
                      src={"https://cdn.capsai.co/icons/ytIcon.png"}
                      alt="youtube-icon"
                      width={28}
                      height={28}
                    />
                    <input
                      placeholder="Drop a YouTube link"
                      className=" bg-[#F7F7F7]  w-full focus:outline-none dark:text-black"
                      value={YouTubeLink}
                      onChange={(e) => {
                        setYouTubeLink(e.target.value);
                      }}
                    />
                  </div>
                  <div
                    className="px-3 py-2 font-bold text-white bg-black rounded-md cursor-pointer"
                    onClick={() => {
                      handleGetVideo(YouTubeLink);
                      if (YouTubeLink !== undefined && YouTubeLink !== "") {
                        setShowVideo(true);
                      }
                    }}
                  >
                    Get Clips
                  </div>
                </div>
              </div>
              <div className="w-full mt-12 ">
                <input
                  type="file"
                  accept="video/mp4,video/mov"
                  onChange={checkLimit}
                  style={{ display: "none" }}
                  id="video-upload"
                />
                <label htmlFor="video-upload" className="w-full cursor-pointer">
                  <div
                    className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 py-8 bg-slate-50 dark:bg-[#1D1C20] w-full`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="flex mt-4 text-lg font-semibold leading-6 text-gray-800 dark:text-white sm:text-xl">
                        <label htmlFor="video-upload">
                          <div className="flex items-center justify-center">
                            <Image
                              src={videoIcon}
                              className="w-12"
                              alt="video"
                            />
                          </div>
                          <p className="mt-3">
                            Drag and drop video or{" "}
                            <span className="browse">browse</span>
                          </p>
                        </label>
                      </div>
                      <p className="md:text-4 text-[14px] mt-1 md:px-14 text-gray-600 dark:text-[#9898A8]">
                        Upload a long form video via locally stored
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
                  </div>
                </label>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col gap-4 items-start text-center justify-center w-full md:w-[400px] md:p-0 p-4">
                <div className="px-3 space-y-2 text-center ">
                  {" "}
                  <div
                    className="md:text-[28px] text-[24px]"
                    style={{ fontFamily: "Anton, sans-serif" }}
                  >
                    CUSTOMIZE CLIPS{" "}
                  </div>
                  <div className="md:text-[18px] text-[14px]">
                    Choose your caption style and clip length while your video
                    is processed.
                  </div>
                </div>

                {/* video preview implemented over here */}
                <div className="w-full flex flex-col gap-2 h-[200px] max-h-[200px] max-w-[320px] md:max-w-[480px] text-center  mx-auto items-center">
                  <div className="w-full mx-auto max-h-[300px] max-w-[480px] border-2 bg-slate-500 aspect-[16/9] rounded-xl overflow-hidden relative">
                    {videoPreview ? (
                      <video
                        key={videoPreview}
                        src={videoPreview}
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : (
                      <img
                        src={thumbnailUrl}
                        controls
                        className="w-full h-full object-contain"
                      />
                    )}
                    <button
                      onClick={closeModal}
                      className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-white hover:bg-gray-100"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 1L13 13M1 13L13 1"
                          stroke="black"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <h1 className="font-bold">Choose Language</h1>

                <div
                  className="relative flex justify-between items-center bg-[#F0F0F0] border-[#F7F7F7] dark:text-black p-2 rounded-[10px] w-full cursor-pointer"
                  onClick={() => setShowLanguage(!showLanguage)}
                >
                  <div className="flex items-center gap-2 p-2 font-bold ">
                    {language.find((lang) => lang.value === selectedLanguage)
                      ?.img && (
                      <Image
                        src={
                          language.find(
                            (lang) => lang.value === selectedLanguage
                          ).img
                        }
                        className="w-6 h-6"
                        alt={selectedLanguage}
                      />
                    )}
                    {language.find((lang) => lang.value === selectedLanguage)
                      ?.lottie && (
                      <Lottie
                        options={{ loop: true, autoplay: true, animationData }}
                        height={24}
                        width={24}
                        className="w-6 h-6"
                      />
                    )}
                    {
                      language.find((lang) => lang.value === selectedLanguage)
                        ?.label
                    }
                  </div>
                  <IoIosArrowDown
                    style={{
                      transform: showLanguage
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                      transition: "transform 0.3s",
                    }}
                  />
                  {showLanguage && (
                    <div className="absolute w-full flex flex-col p-2 gap-2 bg-white top-16 shadow-lg rounded-[10px] left-0 border border-[#F7F7F7] h-[240px] scrollbar-hidden overflow-y-auto z-10">
                      {language.map((lang) => (
                        <div
                          key={lang.value}
                          onClick={() => setselectedLanguage(lang.value)}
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
                            <Image
                              src={lang.img}
                              className="w-6 h-6"
                              alt={lang.label}
                            />
                          )}

                          {lang.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <h1 className="font-bold">Max clip length</h1>
                <div className="w-full flex justify-between p-2 bg-[#F0F0F0] rounded-[10px] z-0">
                  {["Auto", "15s", "30s", "45s", "60s"].map((duration) => (
                    <div
                      key={duration}
                      onClick={() => setSelectedDuration(duration)}
                      className={`cursor-pointer  px-4 py-2 rounded-[8px] ${
                        selectedDuration === duration
                          ? "bg-white  border-2 border-[#007BFF] text-[#007BFF] font-semibold"
                          : "text-black opacity-50 hover:bg-white/50"
                      }`}
                    >
                      {duration}
                    </div>
                  ))}
                </div>
                <div
                  className="bg-black font-bold rounded-full text-center mt-[5px] p-3 w-full text-white cursor-pointer  hover:bg-gray-800  dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                  onClick={confirmUpload}
                >
                  Generate AI Shorts
                </div>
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
            )} */}

                {!showUploadError && (showProgressDialog || uploading) && (
                  <>
                    <div className="overlay-container">
                      <div className="overlay"></div>
                      <div className="absolute flex items-center justify-center w-full h-full loader-dialog top-20">
                        <div className="flex flex-col items-center ">
                          <div className="absolute inset-0 dark:bg-[#1D1C20] flex items-center justify-center">
                            <LottieAnimation />
                          </div>
                          {/* Simple loading text since complex progress state isn't fully migrated */}
                          <div className="relative z-10 flex flex-col items-center">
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
                              Processing...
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
                              Please wait while we generate your clips.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MagicClipUpload;
export const language = [
  { value: "Hinglish", label: "Hinglish", img: hinglish },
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
