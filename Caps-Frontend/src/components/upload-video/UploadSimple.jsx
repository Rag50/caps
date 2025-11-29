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

  const { user, setVideoData } = useAppContext();
  const { userData } = useUserData(user?.uid);
  const { theme } = useTheme();
  const router = useRouter();

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;
    const sizeMb = uploadedFile.size / (1000 * 1000);
    setVideoSize(sizeMb);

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

  const confirmUpload = async () => {
    if (!file) return;
    setShowConfirmationDialog(false);
    setShowProgressDialog(true);

    try {
      // 1) Build form data for INIT (no 'video' here)
      const initFormData = new FormData();
      initFormData.append("originalFilename", file.name);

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
        const thumbnailData = await extractThumbnailFromFile(file, 1);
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
      await axios.put(uploadUrl, file, {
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
            ? payload?.inputFile ?? payload?.input_file ?? videoPreview
            : videoPreview,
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
      />
    </div>
  );
};

export default UploadSimple;
