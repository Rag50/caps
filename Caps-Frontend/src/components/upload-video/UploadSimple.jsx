"use client";
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import UploadUi from "./UploadUi";
import { useAppContext } from '@/context/AppContext';
import useUserData from "@/hooks/useUserData";
import UploadFailed from "./common/uploadFailed";
import iIcon from "../../assets/icon/iIcon.png";
import Image from "next/image";
import BottomSheet from "../common/bottomsheet";
import { useTheme } from "../../context/ThemeContext";
import TopRightNotification from "../common/topnotification";
import { useRouter } from "next/navigation";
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
  const [isOneword, setisOneword] = useState(false);
  const { user } = useAppContext();
  const { userData } = useUserData(user?.uid);
  const [textPosition, setTextPosition] = useState("Clean layout");
  const { theme } = useTheme();
  const router = useRouter();
  const { setVideoData } = useAppContext();
  let videoSize=0;

  // console.log("Base url is : " , process.env.NEXT_PUBLIC_API_BASE_URL);

  
  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    videoSize=(uploadedFile.size)/(1000*1000)
    console.log(videoSize);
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

    const formData = new FormData();
    formData.append("video", file);
    formData.append("originalFileName", file.name);
    formData.append("SelectedLang", selectedLanguage);
    formData.append("WordLimit", isOneword);
    formData.append("WordLayout", textPosition);
    if(isOneword){
      formData.append("word_count", 1);
    }else{
      formData.append("word_count", 3);
    }
    if (userData) {
      formData.append("useerdata", JSON.stringify(userData));
      formData.append("uid", user?.uid);
    }
    
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      
      // Debug: Log the actual response structure
      // console.log("Response is : ", response);
      // console.log("Backend response (raw):", response.data);

      // The backend sometimes returns the useful payload nested under response.data.data
      // e.g. response.data = { success, message, data: { transcription, rawData, ... } }
      // or it may return the payload directly as response.data = { transcription, rawData, ... }
      // Resolve the actual payload in a resilient way.
      const payload = response?.data?.data ?? response?.data;
      // console.log("Resolved payload:", payload);

      // Handle the response fields from the resolved payload
      setTranscription(payload?.transcription ?? null);
      setVideodata(payload ?? null);
      setRaw(payload?.rawData ?? payload?.raw ?? null);
      setInputfile(payload?.inputFile ?? payload?.input_file ?? null);
      setSrt(payload?.srt ?? null);
      setLang(payload?.lang ?? null);
      setKeys3(payload?.key ?? payload?.key3 ?? null);

      const videoDataToSet = {
        inputFile:
          textPosition == "Shuffled text"
            ? payload?.inputFile ?? payload?.input_file ?? videoPreview
            : videoPreview,
        inputFileExport: payload?.inputFile ?? payload?.input_file ?? null,
        textPosition: textPosition,
        transcription: payload?.transcription ?? null,
        raw: payload?.rawData ?? payload?.raw ?? null,
        srt: payload?.srt ?? null,
        lang: payload?.lang ?? null,
        key: payload?.key ?? payload?.key3 ?? null,
        isOneword: isOneword,
      };

      // console.log("Setting video data:", videoDataToSet);
      setVideoData(videoDataToSet);
      
      // Add a small delay to ensure context is updated before navigation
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
    sessionStorage.removeItem("video");
  };

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    // console.log(userAgent)
    const isInstagram = userAgent.includes("Instagram");
    // console.log(isInstagram)
    const isFacebook = userAgent.includes("FB");
    // console.log(isFacebook)
    const isEdge = userAgent.includes("Edg"); // Check for Edge browser
    // console.log(isEdge)
    if (/android/i.test(userAgent) && (isInstagram || isFacebook)) {
      // Create a download link and auto-click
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
        <div class="flex mt-[18px] gap-2 p-2 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg text-[#276EF1] ">
          <Image src={iIcon} width={24} height={24} />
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
