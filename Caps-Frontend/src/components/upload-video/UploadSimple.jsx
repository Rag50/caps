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
const YT_API_BASE = process.env.NEXT_PUBLIC_YT_SHORTS_API_BASE || "https://capsaiop.shop";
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
  const [uploadSource, setUploadSource] = useState("file");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [youtubeInfo, setYoutubeInfo] = useState(null);
  const [youtubeSessionId, setYoutubeSessionId] = useState(null);
  const [isFetchingYoutubeInfo, setIsFetchingYoutubeInfo] = useState(false);
  const [youtubeError, setYoutubeError] = useState("");
  const [lastFetchedYoutubeUrl, setLastFetchedYoutubeUrl] = useState("");
  const [isDownloadingYoutubeVideo, setIsDownloadingYoutubeVideo] = useState(false);

  const { user, setVideoData } = useAppContext();
  const { userData } = useUserData(user?.uid);
  const { theme } = useTheme();
  const router = useRouter();

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;
    const sizeMb = uploadedFile.size / (1000 * 1000);
    setVideoSize(sizeMb);

    setUploadSource("file");
    resetYoutubeState();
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

  const handleYoutubeUrlChange = (value) => {
    setYoutubeUrl(value);
    if (!value.trim()) {
      if (uploadSource === "youtube") {
        setShowVideo(false);
        setShowConfirmationDialog(false);
        setVideoPreview(null);
      }
      resetYoutubeState();
    }
  };

  const resetYoutubeState = () => {
    setYoutubeInfo(null);
    setYoutubeSessionId(null);
    setYoutubeError("");
    setIsFetchingYoutubeInfo(false);
    setLastFetchedYoutubeUrl("");
  };

  const fetchYoutubeInfo = async (url) => {
    if (!url || lastFetchedYoutubeUrl === url) return;
    setIsFetchingYoutubeInfo(true);
    setYoutubeError("");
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
      if (!infoData?.session_id) {
        throw new Error("Video info response missing session id");
      }

      setYoutubeInfo({
        title: infoData.title,
        duration: infoData.duration,
        thumbnail: infoData.thumbnail,
      });
      setYoutubeSessionId(infoData.session_id);
      setLastFetchedYoutubeUrl(url);
      setUploadSource("youtube");
      setFile(null);
      sessionStorage.removeItem("video");
      setVideoPreview(infoData.thumbnail || null);
      setShowVideo(true);
      setShowConfirmationDialog(true);
    } catch (error) {
      console.error("YouTube info fetch failed", error);
      setYoutubeError(error?.message || "Unable to fetch video info");
      setYoutubeInfo(null);
      setYoutubeSessionId(null);
      setShowVideo(false);
    } finally {
      setIsFetchingYoutubeInfo(false);
    }
  };

  // Manual function to handle Proceed button click
  const handleProceedYoutube = () => {
    const trimmed = youtubeUrl.trim();
    if (!trimmed) {
      setYoutubeError("Please enter a YouTube Shorts URL.");
      return;
    }

    if (trimmed.length < 10) {
      setYoutubeError("Please enter a valid YouTube Shorts URL.");
      return;
    }

    if (!YT_SHORTS_REGEX.test(trimmed)) {
      setYoutubeError("Please enter a valid YouTube Shorts URL.");
      return;
    }

    setYoutubeError("");
    fetchYoutubeInfo(trimmed);
  };

  // Manual function to handle Clear button click
  const handleClearYoutube = () => {
    setYoutubeUrl("");
    resetYoutubeState();
    setShowVideo(false);
    setShowConfirmationDialog(false);
    setVideoPreview(null);
  };

  const createSafeFileName = (name) => {
    const fallback = "youtube-video";
    if (!name) return fallback;
    return name
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80) || fallback;
  };

  const downloadVideoFromYoutube = async () => {
    if (!youtubeSessionId) {
      throw new Error("Missing YouTube session. Please paste the link again.");
    }

    setIsDownloadingYoutubeVideo(true);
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

      const safeName = `${createSafeFileName(youtubeInfo?.title)}.mp4`;
      const downloadedFile = new File([blob], safeName, { type: blob.type || "video/mp4" });
      const objectUrl = URL.createObjectURL(downloadedFile);
      setFile(downloadedFile);
      setVideoPreview(objectUrl);
      sessionStorage.setItem("video", objectUrl);
      setVideoSize(downloadedFile.size / (1000 * 1000));
      return { downloadedFile, previewUrl: objectUrl };
    } finally {
      setIsDownloadingYoutubeVideo(false);
    }
  };

  const confirmUpload = async () => {
    if (!file && uploadSource !== "youtube") return;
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
    setYoutubeUrl("");
    resetYoutubeState();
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
        youtubeUrl={youtubeUrl}
        onYoutubeUrlChange={handleYoutubeUrlChange}
        onProceedYoutube={handleProceedYoutube}
        onClearYoutube={handleClearYoutube}
        isFetchingYoutubeInfo={isFetchingYoutubeInfo}
        youtubeError={youtubeError}
        uploadSource={uploadSource}
        youtubeInfo={youtubeInfo}
      />
    </div>
  );
};

export default UploadSimple;
