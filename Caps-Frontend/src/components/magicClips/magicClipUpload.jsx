"use client";

import Image from "next/image";
import React, { useState } from "react";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import Lottie from "lottie-react";
import animationData from "../../assets/exportanimation.json";
import { IoIosArrowDown } from "react-icons/io";
import videoIcon from "../../assets/video/video-icon-black.png"; ///video/video-icon-black.png
import hinglish from "../../assets/icon/hinglish.png";
import ToastError, { showToastError } from "../ui/ToastError";
import MagicClips from "../workspace/magicClips";
import AppSideBar from "../appsidebar";
import AppNavBar from "../appnavbar";
import { SidebarProvider } from "../../context/SidebarContext";
import axios from "axios";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import { extractThumbnailFromFile } from "../../utils/videoThumbnail";
import { getFirestore } from "firebase/firestore";
import { app } from "../../utils/firebaseConfig";
import SmartClipPremiumPopup from "./SmartClipPremiumPopup";
import useUserData from "@/hooks/useUserData";

const db = getFirestore(app);

const MagicClipUpload = ({}) => {
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const [file, setFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const [getPremium, setgetPremium] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [videoWidth, setVideoWidth] = useState(0);
  const [videoHeight, setVideoHeight] = useState(0);
  const [showLanguage, setShowLanguage] = useState(false);
  const [selectedLanguage, setselectedLanguage] = useState("he");
  const [selectedDuration, setSelectedDuration] = useState("Auto");
  const [YouTubeLink, setYouTubeLink] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showMagicClips, setShowMagicClips] = useState(false);
  const [showSmartClipPremiumPopup, setShowSmartClipPremiumPopup] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [error, setError] = useState("");
  const [isFetchingVideo, setIsFetchingVideo] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");

  const { user } = useAppContext();
  const { userData } = useUserData(user?.uid);

  const handleUpload = async (file) => {
    if (!file) return;
    setShowVideo(true);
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
      "Video length exceeded. Please upload a video less than 3 minutes.",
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

      setVideoDuration(duration);
      const nonLoggedInLimit = 7200; // 120 minutes in seconds

      if (loggedIn && userData) {
        const durationInMinutes = Math.ceil(duration / 60);
        const userMagicMins = userData.magicmins || 0;

        // Check against magic credits
        if (durationInMinutes > userMagicMins) {
          showToastError(
            `This video requires ${durationInMinutes} magic mins, but you only have ${userMagicMins} mins remaining.`
          );
          setShowSmartClipPremiumPopup(true);
          event.target.value = "";
          return;
        }

        if (duration <= nonLoggedInLimit) {
          handleFileChange(event);
          setIsLimitExceeded(false);
        } else {
          handleLimitExceeded(event);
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
    setVideoPreview(null);
    setFile(null);
    setIsLimitExceeded(false);
    setgetPremium(false);
    setYouTubeLink("");
    setVideoWidth(0);
    setVideoHeight(0);
    setVideoDuration(0);
    setVideoTitle("");
    setThumbnailUrl("");
    setError("");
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

  // Parse ISO 8601 duration format (e.g., PT1H2M10S, PT15M33S, PT45S)
  const parseISO8601Duration = (duration) => {
    if (!duration) return 0;
    
    // Match hours, minutes, and seconds
    const hoursMatch = duration.match(/(\d+)H/);
    const minutesMatch = duration.match(/(\d+)M/);
    const secondsMatch = duration.match(/(\d+)S/);
    
    const hours = hoursMatch ? parseInt(hoursMatch[1]) : 0;
    const minutes = minutesMatch ? parseInt(minutesMatch[1]) : 0;
    const seconds = secondsMatch ? parseInt(secondsMatch[1]) : 0;
    
    return hours * 3600 + minutes * 60 + seconds;
  };

  // Fetch YouTube video info securely via backend API
  const fetchYouTubeVideoInfo = async (videoId) => {
    try {
      // Call our secure backend API instead of YouTube directly
      const response = await fetch(
        `/api/youtube-info?videoId=${videoId}`
      );
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.error || 'Failed to fetch video information';
        
        if (response.status === 403) {
          showToastError("YouTube API quota exceeded. Please try again later.");
        } else if (response.status === 400) {
          showToastError("Invalid YouTube video ID.");
        } else if (response.status === 404) {
          showToastError("Video not found or is private/unavailable.");
        } else {
          showToastError(errorMessage);
        }
        return null;
      }

      const data = await response.json();
      
      if (!data.success || !data.videoInfo) {
        showToastError("Failed to fetch video information.");
        return null;
      }

      return data.videoInfo;
    } catch (error) {
      console.error("Error fetching YouTube video info:", error);
      showToastError("Failed to fetch video information. Please check your internet connection.");
      return null;
    }
  };

  const getBestYouTubeThumbnail = (videoId, thumbnails) => {
    const apiThumbnailUrl =
      thumbnails?.maxres?.url ||
      thumbnails?.standard?.url ||
      thumbnails?.high?.url ||
      thumbnails?.medium?.url ||
      thumbnails?.default?.url;

    if (apiThumbnailUrl) return apiThumbnailUrl;

    if (!videoId) return "";

    return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  };

  const handleGetVideo = async (url) => {
    setError("");
    setIsFetchingVideo(true);

    if (!url.trim() || !validateYouTubeUrl(url)) {
      setError("Please enter a valid YouTube Video or Shorts URL.");
      showToastError("Please enter a valid YouTube Video or Shorts URL.");
      setIsFetchingVideo(false);
      return false;
    }

    const videoId = getYouTubeID(url);
    if (!videoId) {
      setError("Invalid YouTube URL. Please check and try again.");
      showToastError("Invalid YouTube URL. Please check and try again.");
      setIsFetchingVideo(false);
      return false;
    }

    // Fetch video info from YouTube Data API v3
    const videoInfo = await fetchYouTubeVideoInfo(videoId);
    
    if (!videoInfo) {
      // Error already shown in fetchYouTubeVideoInfo
      setIsFetchingVideo(false);
      return false;
    }

    const { duration, title, thumbnails } = videoInfo;
    
    // Store video title
    if (title) {
      setVideoTitle(title);
    }
    
    if (duration) {
      setVideoDuration(duration);
      const durationInMinutes = Math.ceil(duration / 60);
      
      console.log(`Video: "${title}" - Duration: ${durationInMinutes} minutes`);
      
      // Check against user's magic credits
      if (userData) {
        const userMagicMins = userData.magicmins || 0;
        
        if (durationInMinutes > userMagicMins) {
          setError(`This video requires ${durationInMinutes} magic mins, but you only have ${userMagicMins} mins remaining.`);
          showToastError(`Insufficient magic credits! Video: ${durationInMinutes} mins, Available: ${userMagicMins} mins`);
          setShowSmartClipPremiumPopup(true);
          setIsFetchingVideo(false);
          return false;
        }
      }
    }

    // Credits are valid: fetch and set thumbnail immediately
    const resolvedThumbnailUrl = getBestYouTubeThumbnail(videoId, thumbnails);

    if (resolvedThumbnailUrl) {
      setThumbnailUrl(resolvedThumbnailUrl);
      setShowVideo(true);
      setIsFetchingVideo(false);
      return true;
    }

    setError("Thumbnail not found. Try another video.");
    showToastError("Thumbnail not found. Try another video.");
    setIsFetchingVideo(false);
    return false;
  };

  const confirmUpload = async (e) => {
    e.preventDefault();

    if (!YouTubeLink && !file) {
      setError("Please provide a YouTube link or upload a video.");
      showToastError("Please provide a YouTube link or upload a video.");
      return;
    }

    // Additional check for YouTube videos before upload
    if (YouTubeLink && videoDuration > 0 && userData) {
      const durationInMinutes = Math.ceil(videoDuration / 60);
      const userMagicMins = userData.magicmins || 0;
      
      if (durationInMinutes > userMagicMins) {
        setError(`Insufficient magic credits. Video requires ${durationInMinutes} mins but you have ${userMagicMins} mins.`);
        showToastError(`Insufficient magic credits! You need ${durationInMinutes - userMagicMins} more mins.`);
        setShowSmartClipPremiumPopup(true);
        return;
      }
    }

    setUploading(true);

    // Get auth token from Firebase user
    const getAuthToken = async () => {
      if (user) {
        try {
          return await user.getIdToken();
        } catch (error) {
          console.error("Error getting auth token:", error);
          return null;
        }
      }
      return null;
    };

    try {
      // 1. Check MagicClip limits
      if (user && userData?.usertype !== "premium") {
        // we can use this later for free users
        // try {
        //   const token = await getAuthToken();

        //   if (!token) {
        //     console.error("No authentication token available");
        //     setShowSkeleton(false);
        //     return;
        //   }
        //   // Fetch projects from new API
        //   const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/projects?limit=50&type=magiclip`, {
        //     method: "GET",
        //     headers: {
        //       Authorization: `Bearer ${token}`,
        //       accept: "application/json",
        //     },
        //   });

        //   if (response.ok) {
        //     const data = await response.json();
        //     if (data.success && data.projects && data.projects.length > 0) {
        //       // The API usually returns projects sorted (newest first). 
        //       // We'll also filter by magiclip just in case the backend doesn't support the type query param yet.
        //       const magicClips = data.projects.filter(p => p.type === "magiclip");

        //       if (magicClips.length > 0) {
        //         // Sort by creation date (newest first) to be absolutely sure
        //         magicClips.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        //         const latestClip = magicClips[0];
        //         const createdAtDate = new Date(latestClip.createdAt);
        //         const hoursSinceCreation = (new Date() - createdAtDate) / (1000 * 60 * 60);

        //         if (hoursSinceCreation < 24) {
        //           setUploading(false);
        //           // setShowSmartClipPremiumPopup(true);
        //           return;
        //         }
        //       }
        //     }
        //   } else {
        //     console.error("Failed to fetch projects for limit check:", response.statusText);
        //   }
        // } catch (err) {
        //   console.error("Error checking magic clip limits:", err);
        //   // Fallback: allow upload if check fails? Or block? We allow for better UX
        // }
      }

      let finalVideoUrl = "";
      let idToken = user && user.getIdToken ? await user.getIdToken() : null;
      const wordCount = 3;

      //
      // 1. LOCAL FILE → INIT → upload to GCS → get gs:// url
      //
      if (file && !YouTubeLink) {
        const initFormData = new FormData();
        initFormData.append("originalFilename", file.name);
        initFormData.append("language", selectedLanguage || "en");
        initFormData.append("word_count", String(wordCount));
        initFormData.append("uid", user?.uid || "");

        // thumbnail (best-effort)
        try {
          const thumbnailData = await extractThumbnailFromFile(file, 1);
          initFormData.append("thumbnail", thumbnailData.blob, "thumbnail.jpg");
        } catch (thumbnailError) {
          console.error("[MagicClipUpload] Failed to extract thumbnail:", thumbnailError);
        }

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

        const payload = initResponse?.data?.data ?? initResponse?.data;
        const uploadUrl = payload.uploadUrl;
        const gsUrl = payload.rawVideoUrl;     // <—— FINAL gs:// URL
        const projectId = payload.projectId;   // <—— Use this

        // Upload the file
        await axios.put(uploadUrl, file, {
          headers: { "Content-Type": "video/*" },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percentCompleted);
          },
        });

        // Ensure progress shows 100%
        setUploadProgress(100);

        finalVideoUrl = gsUrl;

        //
        // 2. Trigger worker (fire and forget - don't wait for response)
        //
        axios.post(
          `${process.env.NEXT_PUBLIC_API_MAGIC_URL}/api/process-viral-clips-worker`,
          {
            project_id: projectId,
            uid: user?.uid,
            video_url: finalVideoUrl,
          }
        ).catch((err) => {
          console.error("Worker trigger error:", err);
        });

        // Navigate to workspace immediately without waiting
        router.push("/workspace/projects");

        // Reset state after navigation starts
        setTimeout(() => {
          setUploading(false);
          setUploadProgress(0);
        }, 100);

      }
      //
      // 2. YOUTUBE URL ONLY
      //
      else if (YouTubeLink) {
        const initFormData = new FormData();
        initFormData.append("videourl", YouTubeLink);
        initFormData.append("language", selectedLanguage || "en");
        initFormData.append("word_count", String(wordCount));
        initFormData.append("uid", user?.uid || "");

        // For YouTube URLs, still provide a stable filename for backend bookkeeping
        const videoId = getYouTubeID(YouTubeLink);
        initFormData.append(
          "originalFilename",
          videoId ? `youtube_${videoId}.mp4` : "youtube_video.mp4"
        );

        // thumbnail from YouTube preview URL (best-effort)
        try {
          if (thumbnailUrl) {
            const thumbResp = await fetch(thumbnailUrl);
            if (thumbResp.ok) {
              const thumbBlob = await thumbResp.blob();
              initFormData.append("thumbnail", thumbBlob, "thumbnail.jpg");
            }
          }
        } catch (thumbnailError) {
          console.error("[MagicClipUpload] Failed to fetch YouTube thumbnail:", thumbnailError);
        }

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

        const payload = initResponse?.data?.data ?? initResponse?.data;
        const projectId = payload.projectId;
        finalVideoUrl = YouTubeLink;

        // Trigger worker (fire and forget - don't wait for response)
        axios.post(
          `${process.env.NEXT_PUBLIC_API_MAGIC_URL}/api/process-viral-clips-worker`,
          {
            project_id: projectId,
            uid: user?.uid,
            video_url: finalVideoUrl,
          }
        ).catch((err) => {
          console.error("Worker trigger error:", err);
        });

        // Navigate to workspace immediately for YouTube videos
        setUploading(false);
        router.push("/workspace/projects");
      }

    } catch (err) {
      console.error("Upload/Processing Error:", err);
      router.push("/login");
      // setError("Failed to process video. Please try again.");
      // showToastError("Failed to process video. Please try again.");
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
      {/* Upload Progress Overlay */}
      {uploading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black">
          <div className="flex flex-col items-center gap-4 p-8">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-black dark:border-gray-700 dark:border-t-white rounded-full animate-spin"></div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-lg font-semibold text-black dark:text-white">
                Uploading video...
              </p>
              <div className="w-64 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-black dark:bg-white transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {uploadProgress}% complete
              </p>
            </div>
          </div>
        </div>
      )}
      {showSmartClipPremiumPopup && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all">
          <SmartClipPremiumPopup onClose={() => setShowSmartClipPremiumPopup(false)} />
        </div>
      )}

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
                  <button
                    className={`px-3 py-2 font-bold text-white rounded-md transition-all ${
                      isFetchingVideo 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-black hover:bg-gray-800 cursor-pointer'
                    }`}
                    onClick={async () => {
                      if (!isFetchingVideo && YouTubeLink && YouTubeLink.trim()) {
                        await handleGetVideo(YouTubeLink);
                      }
                    }}
                    disabled={isFetchingVideo || !YouTubeLink.trim()}
                  >
                    {isFetchingVideo ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Loading...</span>
                      </div>
                    ) : (
                      'Get Clips'
                    )}
                  </button>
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
                <div className="w-full flex flex-col gap-2 max-w-[320px] md:max-w-[480px] text-center  mx-auto items-center">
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
                        alt="Video thumbnail"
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
                  
                  {/* Show video info if available */}
                  {(videoTitle || videoDuration > 0) && YouTubeLink && (
                    <div className="w-full text-left bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mt-2">
                      {videoTitle && (
                        <p className="text-sm font-semibold text-gray-800 dark:text-white truncate mb-1">
                          {videoTitle}
                        </p>
                      )}
                      {videoDuration > 0 && (
                        <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                          <span>Duration: {Math.floor(videoDuration / 60)}:{String(videoDuration % 60).padStart(2, '0')} min</span>
                          {userData && (
                            <span className="text-blue-600 dark:text-blue-400">
                              Magic mins required: {Math.ceil(videoDuration / 60)}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* <h1 className="font-bold">Choose Language</h1>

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
                            (lang) => lang.value === selectedLanguage,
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
                </div> */}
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
  { value: "he", label: "Hinglish", img: hinglish },
  { value: "en", label: "English", img: Usflag },
  { value: "hi", label: "Hindi", img: Inflag },
  { value: "bn", label: "🐅 Bengali" },
  { value: "te", label: "🛕 Telugu" },
  { value: "mr", label: "🚩 Marathi" },
  { value: "ta", label: "🌴 Tamil" },
  { value: "ur", label: "🕌 Urdu" },
  { value: "gu", label: "🦁 Gujarati" },
  { value: "kn", label: "🐘 Kannada" },
  { value: "pa", label: "🌻 Punjabi" },
];
