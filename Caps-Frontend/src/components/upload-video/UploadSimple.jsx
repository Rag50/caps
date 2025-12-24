"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import UploadUi, { language } from "./UploadUi";
import { useAppContext } from "@/context/AppContext";
import useUserData from "@/hooks/useUserData";
import UploadFailed from "./common/uploadFailed";
import iIcon from "../../assets/icon/iIcon.png";
import Image from "next/image";
import TopRightNotification from "../common/topnotification";
import { useTheme } from "../../context/ThemeContext";
import { useRouter } from "next/navigation";
import BottomSheet from "../common/bottomsheet"; // you were importing this too
import { extractThumbnailFromFile } from "../../utils/videoThumbnail";

const YT_SHORTS_REGEX = /(youtube\.com\/shorts\/[a-zA-Z0-9_-]+|youtu\.be\/[a-zA-Z0-9_-]+)/i;
const INSTAGRAM_REGEX = /instagram\.com\/(?:reel|reels|p|share)/i;
const YT_API_BASE = process.env.NEXT_PUBLIC_YT_SHORTS_API_BASE || "https://capsaiop.shop";
// const YT_API_BASE = "https://yt-downloader-627061442405.asia-south2.run.app";
const INSTAGRAM_API_BASE = process.env.NEXT_PUBLIC_INSTAGRAM_DOWNLOADER_API || "https://reeldowloader-cloned.vercel.app";
const YT_DOWNLOAD_QUALITY = "1080";

const UploadSimple = () => {
  const [file, setFile] = useState(null);
  const [transcription, setTranscription] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [videodata, setVideodata] = useState(null);
  const [raw, setRaw] = useState();
  const [inputfile, setInputfile] = useState();
  const [lang, setLang] = useState("");
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [srt, setSrt] = useState();
  const [selectedLanguage, setselectedLanguage] = useState("");
  const [keys3, setKeys3] = useState(null);
  const [showUploadError, setShowUploadError] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [isOneword, setisOneword] = useState(true);
  const [projectId, setProjectId] = useState(null);
  const [textPosition, setTextPosition] = useState("Clean layout");
  const [videoSize, setVideoSize] = useState(0);
  const [videoduration , setVideoduration] = useState(0);
  const [uploadSource, setUploadSource] = useState("file");
  const [externalUrl, setExternalUrl] = useState("");
  const [externalError, setExternalError] = useState("");
  const [isFetchingExternalInfo, setIsFetchingExternalInfo] = useState(false);
  const [lastFetchedExternalUrl, setLastFetchedExternalUrl] = useState("");
  const [, setIsDownloadingExternalVideo] = useState(false);
  const [youtubeInfo, setYoutubeInfo] = useState(null);
  const [youtubeSessionId, setYoutubeSessionId] = useState(null);
  const [instagramInfo, setInstagramInfo] = useState(null);
  const [getPremium, setgetPremium] = useState(false);

  const { user, setVideoData, setNavigationSource } = useAppContext();
  const { userData } = useUserData(user?.uid);
  const { theme } = useTheme();
  const router = useRouter();


  // console.log("User Data in UploadSimple:", userData);



  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;
    const sizeMb = uploadedFile.size / (1000 * 1000);
    //get the duration of the video file
    const videoElement = document.createElement("video");
    videoElement.preload = "metadata";

    videoElement.onloadedmetadata = () => {
      window.URL.revokeObjectURL(videoElement.src);
      const duration = videoElement.duration;
      // console.log("Uploaded video duration (seconds):", duration);
      setVideoduration(duration);
    };

    videoElement.src = URL.createObjectURL(uploadedFile);
    // console.log("Uploaded file size (MB):", sizeMb);
    setVideoSize(sizeMb);

    
    setUploadSource("file");
    resetExternalSource();
    setFile(uploadedFile);
    const videoObject = URL.createObjectURL(uploadedFile);
    setVideoPreview(videoObject);
    sessionStorage.setItem("video", videoObject);
    handleUpload(uploadedFile);
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setShowVideo(true);
    setShowConfirmationDialog(true);
  };

  const handleRadioChange = (value) => {
    setselectedLanguage(value);
  };

  const handleTextPosition = (value) => {
    setTextPosition(value);
  };

  const handleExternalUrlChange = (value) => {
    setExternalUrl(value);
    if (!value.trim()) {
      if (uploadSource !== "file") {
        setShowVideo(false);
        setShowConfirmationDialog(false);
        setVideoPreview(null);
      }
      resetExternalSource();
    }
  };

  const handleClearExternal = () => {
    setExternalUrl("");
    resetExternalSource();
    setShowVideo(false);
    setShowConfirmationDialog(false);
    setVideoPreview(null);
  };

  const handleProceedExternal = () => {
    const trimmed = externalUrl.trim();
    if (!trimmed) {
      setExternalError("Please enter a link first.");
      return;
    }

    const isYoutubeLink = YT_SHORTS_REGEX.test(trimmed);
    const isInstagramLink = INSTAGRAM_REGEX.test(trimmed);
    if (!isYoutubeLink && !isInstagramLink) {
      setExternalError("Please enter a valid YouTube Shorts or Instagram URL.");
      return;
    }

    setExternalError("");
    if (isYoutubeLink) {
      fetchYoutubeInfo(trimmed);
    } else {
      fetchInstagramInfo(trimmed);
    }
  };

  const resetExternalSource = () => {
    setYoutubeInfo(null);
    setYoutubeSessionId(null);
    setInstagramInfo(null);
    setExternalError("");
    setIsFetchingExternalInfo(false);
    setLastFetchedExternalUrl("");
    setUploadSource("file");
  };

  const fetchYoutubeInfo = async (url) => {
    if (!url || lastFetchedExternalUrl === url) return;
    setIsFetchingExternalInfo(true);
    setExternalError("");
    try {
      const response = await fetch(`${YT_API_BASE}/api/info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.detail || "Failed to fetch video info");
      }
      const infoData = await response.json();
      // console.log("YouTube info response:", infoData);
      if (!infoData?.session_id) {
        throw new Error("Video info response missing session id");
      }

      // if the duration is > usertype.videomins * 60 , then show limit exceeded popup 
      if( infoData.duration > (userData?.videomins || 0) * 60 ){
        // console.log("========= video duration exceeds free minutes left =========");
        setgetPremium(true);
        return;
      }


      setYoutubeInfo({
        title: infoData.title,
        duration: infoData.duration,
        thumbnail: infoData.thumbnail,
      });
      setYoutubeSessionId(infoData.session_id);
      setLastFetchedExternalUrl(url);
      setInstagramInfo(null);
      setUploadSource("youtube");
      setFile(null);
      sessionStorage.removeItem("video");
      setVideoPreview(infoData.thumbnail || null);
      setShowVideo(true);
      setShowConfirmationDialog(true);
    } catch (error) {
      console.error("YouTube info fetch failed", error);
      setExternalError(error?.message || "Unable to fetch video info");
      setYoutubeInfo(null);
      setYoutubeSessionId(null);
      setShowVideo(false);
    } finally {
      setIsFetchingExternalInfo(false);
    }
  };

  const fetchInstagramInfo = async (url) => {
    if (!url || lastFetchedExternalUrl === url) return;
    setIsFetchingExternalInfo(true);
    setExternalError("");
    try {
      const response = await fetch(
        `${INSTAGRAM_API_BASE}/api/video?postUrl=${encodeURIComponent(url)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch Instagram video info");
      }

      const result = await response.json();
      if (result.status !== "success" || !result.data?.videoUrl) {
        throw new Error("Unable to fetch reel info. The link may be private.");
      }

      // if the duration is > usertype.videomins * 60 , then show limit exceeded popup
      if( result.data.duration > (userData?.videomins || 0) * 60 ){
        // console.log("========= video duration exceeds free minutes left =========");
        setgetPremium(true);
        return;
      }

      const info = {
        videoUrl: result.data.videoUrl,
        filename: result.data.filename || `${createSafeFileName("instagram-reel")}.mp4`,
        thumbnail: result.data.thumbnailUrl || null,
        caption: result.data.caption || "Instagram Reel",
        duration: result.data.duration || null,
      };

      setInstagramInfo(info);
      setYoutubeInfo(null);
      setYoutubeSessionId(null);
      setLastFetchedExternalUrl(url);
      setUploadSource("instagram");
      setFile(null);
      sessionStorage.removeItem("video");
      setVideoPreview(info.thumbnail || info.videoUrl || null);
      setShowVideo(true);
      setShowConfirmationDialog(true);
    } catch (error) {
      console.error("Instagram info fetch failed", error);
      setExternalError(error?.message || "Unable to fetch reel info");
      setInstagramInfo(null);
      setShowVideo(false);
    } finally {
      setIsFetchingExternalInfo(false);
    }
  };

  useEffect(() => {
    const trimmed = externalUrl.trim();
    if (!trimmed) {
      setExternalError("");
      resetExternalSource();
      return;
    }

    if (trimmed.length < 10) {
      setExternalError("");
      return;
    }

    const isYoutubeLink = YT_SHORTS_REGEX.test(trimmed);
    const isInstagramLink = INSTAGRAM_REGEX.test(trimmed);

    if (!isYoutubeLink && !isInstagramLink) {
      setExternalError("Please enter a valid YouTube Shorts or Instagram URL.");
      return;
    }

    // Valid URL; no auto fetch. Manual proceed will trigger the API call.
    setExternalError("");
  }, [externalUrl]);

  const createSafeFileName = (name, fallback = "external-video") => {
    const safeFallback = fallback || "external-video";
    if (!name) return safeFallback;
    return (
      name
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80) || safeFallback
    );
  };

  const downloadVideoFromYoutube = async () => {
    if (!youtubeSessionId) {
      throw new Error("Missing YouTube session. Please paste the link again.");
    }

    setIsDownloadingExternalVideo(true);
    try {
      const downloadResponse = await fetch(
        `${YT_API_BASE}/api/download/${youtubeSessionId}?quality=${YT_DOWNLOAD_QUALITY}`,
        {
          method: "GET",
          headers: {
            Accept: "video/mp4,video/*",
          },
        }
      );

      if (!downloadResponse.ok) {
        const errorText = await downloadResponse.text().catch(() => "");
        throw new Error(
          `Failed to download YouTube video (${downloadResponse.status} ${errorText})`
        );
      }

      const blob = await downloadResponse.blob();
      if (!blob || blob.size < 1000) {
        throw new Error("Downloaded video is empty or corrupted.");
      }

      const safeName = `${createSafeFileName(youtubeInfo?.title, "youtube-video")}.mp4`;
      const downloadedFile = new File([blob], safeName, { type: blob.type || "video/mp4" });
      const objectUrl = URL.createObjectURL(downloadedFile);
      setFile(downloadedFile);
      setVideoPreview(objectUrl);
      sessionStorage.setItem("video", objectUrl);
      setVideoSize(downloadedFile.size / (1000 * 1000));
      return { downloadedFile, previewUrl: objectUrl };
    } finally {
      setIsDownloadingExternalVideo(false);
    }
  };

  const downloadVideoFromInstagram = async () => {
    if (!instagramInfo?.videoUrl) {
      throw new Error("Missing Instagram video info. Please paste the link again.");
    }

    setIsDownloadingExternalVideo(true);
    try {
      const downloadResponse = await fetch(instagramInfo.videoUrl);
      if (!downloadResponse.ok) {
        throw new Error(`Failed to download Instagram video (${downloadResponse.status})`);
      }

      const blob = await downloadResponse.blob();
      if (!blob || blob.size < 1000) {
        throw new Error("Downloaded Instagram video is empty or corrupted.");
      }

      const baseName = instagramInfo.filename?.replace(/\.mp4$/i, "") || instagramInfo.caption;
      const safeName = `${createSafeFileName(baseName, "instagram-video")}.mp4`;
      const downloadedFile = new File([blob], safeName, { type: blob.type || "video/mp4" });
      const objectUrl = URL.createObjectURL(downloadedFile);
      setFile(downloadedFile);
      setVideoPreview(objectUrl);
      sessionStorage.setItem("video", objectUrl);
      setVideoSize(downloadedFile.size / (1000 * 1000));
      return { downloadedFile, previewUrl: objectUrl };
    } finally {
      setIsDownloadingExternalVideo(false);
    }
  };

  const confirmUpload = async () => {
    if (!file && uploadSource === "file") return;
    setShowConfirmationDialog(false);
    setShowProgressDialog(true);

    try {
      let workingFile = file;
      let workingPreview = videoPreview;

      if (uploadSource === "youtube" && !workingFile) {
        const { downloadedFile, previewUrl } = await downloadVideoFromYoutube();
        workingFile = downloadedFile;
        workingPreview = previewUrl;
      }

      if (uploadSource === "instagram" && !workingFile) {
        const { downloadedFile, previewUrl } = await downloadVideoFromInstagram();
        workingFile = downloadedFile;
        workingPreview = previewUrl;
      }

      if (!workingFile) {
        throw new Error("No video file available for upload.");
      }

      // 1) Build form data for INIT (no 'video' here)
      const initFormData = new FormData();
      initFormData.append("originalFilename", workingFile.name);

      const selectedLangObj = language.find(
        (langItem) => langItem.id === selectedLanguage
      );
      const languageValue = selectedLangObj?.value || selectedLanguage || "en";
      initFormData.append("language", languageValue);

      initFormData.append("WordLimit", String(isOneword));
      initFormData.append("WordLayout", textPosition);
      initFormData.append("word_count", isOneword ? "1" : "3");

      if (userData) {
        initFormData.append("useerdata", JSON.stringify(userData));
        initFormData.append("uid", user?.uid || "");
      }

      // thumbnail
      try {
        const thumbnailData = await extractThumbnailFromFile(workingFile, 1);
        initFormData.append("thumbnail", thumbnailData.blob, "thumbnail.jpg");
      } catch (thumbnailError) {
        console.error("[Upload] Failed to extract thumbnail:", thumbnailError);
      }

      // 2) Firebase ID token
      let idToken = null;
      if (user && user.getIdToken) {
        idToken = await user.getIdToken();
      } else if (user && user.uid && window.firebase?.auth) {
        const currentUser = window.firebase.auth().currentUser;
        if (currentUser) {
          idToken = await currentUser.getIdToken();
        }
      }

      // 3) Call INIT endpoint (backend: /api/process-video-init)
      const uploadUrlResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video-init`,
        initFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        }
      );

      const initPayload =
        uploadUrlResponse?.data?.data ?? uploadUrlResponse?.data;
      const uploadUrl = initPayload?.uploadUrl;
      const newProjectId = initPayload?.projectId;

      if (!uploadUrl || !newProjectId) {
        throw new Error("Backend did not return uploadUrl/projectId");
      }

      setProjectId(newProjectId);

      // 4) Upload the video file directly to the signed URL
      await axios.put(uploadUrl, workingFile, {
        headers: {
          "Content-Type": "video/*",
        },
      });

      // 5) Call TRANSCRIBE endpoint
      const transcribeFormData = new FormData();
      transcribeFormData.append("projectId", newProjectId);

      const transcribeResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video-transcribe`,
        transcribeFormData,
        {
          headers: {
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        }
      );

      const payload =
        transcribeResponse?.data?.data ?? transcribeResponse?.data;

      setTranscription(payload?.transcription ?? null);
      setVideodata(payload ?? null);
      setRaw(payload?.rawData ?? payload?.raw ?? null);
      setInputfile(payload?.inputFile ?? payload?.input_file ?? null);
      setSrt(payload?.srt ?? null);
      setLang(payload?.lang ?? null);
      setProjectId(payload?.projectId ?? newProjectId);
      setKeys3(payload?.key ?? payload?.key3 ?? null);

      const videoDataToSet = {
        inputFile:
          textPosition === "Shuffled text"
            ? payload?.inputFile ?? payload?.input_file ?? workingPreview
            : workingPreview,
        inputFileExport: payload?.inputFile ?? payload?.input_file ?? null,
        textPosition: textPosition,
        transcription: payload?.transcription ?? null,
        raw: payload?.rawData ?? payload?.raw ?? null,
        srt: payload?.srt ?? null,
        projectId: payload?.projectId ?? newProjectId,
        lang: payload?.lang ?? null,
        key: payload?.key ?? payload?.key3 ?? null,
        isOneword: isOneword,
      };

      setVideoData(videoDataToSet);

      // Mark navigation source as upload flow (keeps existing loader behavior)
      setNavigationSource('upload');

      setTimeout(() => {
        setShowProgressDialog(false);
        router.push("/edit-video");
      }, 100);
    } catch (error) {
      console.error("Error uploading file:", error);
      setShowProgressDialog(false);
      setShowUploadError(true);
    }
  };

  const resetUpload = () => {
    setFile(null);
    setVideoPreview(null);
    setShowVideo(false);
    setShowUploadError(false);
    setTranscription(null);
    setVideodata(null);
    setRaw(null);
    setInputfile(null);
    setSrt(null);
    setLang("");
    setProjectId(null);
    setKeys3(null);
    setExternalUrl("");
    resetExternalSource();
    setVideoduration(0);
    setUploadSource("file");
    sessionStorage.removeItem("video");
  };

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isInstagram = userAgent.includes("Instagram");
    const isFacebook = userAgent.includes("FB");
    const isEdge = userAgent.includes("Edg");
    if (/android/i.test(userAgent) && (isInstagram || isFacebook)) {
      setShowBottomSheet(true);
      return;
    }
  }, []);

  const renderUploadErrorPopup = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-xl w-[350px] sm:w-[427px] h-[473px] sm:h-[497px] mx-auto flex flex-col justify-between">
        <div className="flex justify-center mb-1">
          <UploadFailed />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-center sm:text-3xl sm:mb-4">
          Upload <span className="text-red-600 dark:text-red-400">failed</span>
        </h2>
        <p className="mb-2 text-sm text-center text-gray-700 sm:mb-3 sm:text-base dark:text-gray-300">
          Something went wrong. No worries! Please try uploading the video
          again.
        </p>

        <button
          onClick={resetUpload}
          className="w-full px-4 py-3 text-sm font-bold text-white transition duration-300 bg-black rounded-full hover:bg-gray-800 sm:text-base"
        >
          Try Again
        </button>
        <div className="flex mt-[18px] gap-2 p-2 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg text-[#276EF1] ">
          <Image src={iIcon} width={24} height={24} alt="info" />
          <span>
            Ensure your video has clear speech and matches the selected
            language.
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="md:mb-44 ">
      <TopRightNotification isVisible={showBottomSheet} />
      {showUploadError && renderUploadErrorPopup()}
      <UploadUi
        handleFileChange={handleFileChange}
        handleUpload={handleUpload}
        confirmUpload={confirmUpload}
        file={file}
        videoPreview={videoPreview}
        showVideo={showVideo}
        showConfirmationDialog={showConfirmationDialog}
        setShowConfirmationDialog={setShowConfirmationDialog}
        showProgressDialog={showProgressDialog}
        setShowProgressDialog={setShowProgressDialog}
        handleRadioChange={handleRadioChange}
        selectedLanguage={selectedLanguage}
        setselectedLanguage={setselectedLanguage}
        hadleTextPosition={handleTextPosition}
        userData={userData}
        setisOneword={setisOneword}
        setTextPosition={setTextPosition}
        textPosition={textPosition}
        showUploadError={showUploadError}
        videoSize={videoSize}
        externalUrl={externalUrl}
        onExternalUrlChange={handleExternalUrlChange}
        onProceedExternal={handleProceedExternal}
        onClearExternal={handleClearExternal}
        isFetchingExternalInfo={isFetchingExternalInfo}
        externalError={externalError}
        uploadSource={uploadSource}
        videoduration={videoduration}
        youtubeInfo={youtubeInfo}
        instagramInfo={instagramInfo}
        getPremium={getPremium}
        setgetPremium={setgetPremium}
      />
    </div>
  );
};

export default UploadSimple;
