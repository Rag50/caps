"use client";
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import UploadUi from "./UploadUi";

import { sidebarContext } from "@/app/layout";
import useUserData from "@/hooks/useUserData";
import UploadFailed from "./common/uploadFailed";
import iIcon from "../../assets/icon/iIcon.png";
import Image from "next/image";
import BottomSheet from "../common/bottomsheet";
import { useTheme } from "next-themes";
import TopRightNotification from "../common/topnotification";
import { useRouter } from "next/navigation";
import { useVideoContext } from "../../context/videoContext";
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
  const [selectedLanguage, setselectedLanguage] = useState("Hinglish");
  const [keys3, setKeys3] = useState(null);
  const [showUploadError, setShowUploadError] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [isOneword, setisOneword] = useState(true);
  const { user } = useContext(sidebarContext);
  const { userData } = useUserData(user?.uid);
  const [textPosition, setTextPosition] = useState("Clean layout");
  const { theme } = useTheme();
  const router = useRouter();
  const { setVideoData } = useVideoContext();
  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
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
    console.log(value);
    setTextPosition(value);
  };
  const confirmUpload = async () => {
    if (!file) return;
    setShowConfirmationDialog(false);
    setShowProgressDialog(true);

    const formData = new FormData();
    formData.append("video", file);
    formData.append("SelectedLang", selectedLanguage);
    formData.append("WordLimit", isOneword);
    formData.append("WordLayout", textPosition);
    // console.log(formData);
    if (userData) {
      formData.append("userdata", JSON.stringify(userData));
      formData.append("uid", user?.uid);
    }
    // console.log(formData);
    try {
      const response = await axios.post(
        "https://captioncraftbackend.lol/api/process-video",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setTranscription(response.data.transcription);
      setVideodata(response.data);
      setRaw(response.data.rawData);
      setInputfile(response.data.inputFile);
      setSrt(response.data.srt);
      setLang(response.data.lang);
      setKeys3(response.data.key);
      //// Redirect to the edit page without passing data in the URL

      setVideoData({
        inputFile:
          textPosition == "Shuffled text"
            ? response.data.inputFile
            : videoPreview,
        inputFileExport: response.data.inputFile,
        textPosition: textPosition,
        transcription: response.data.transcription,
        raw: response.data.rawData,
        srt: response.data.srt,
        lang: response.data.lang,
        key: response.data.key,
        isOneword: isOneword,
      });

      setShowProgressDialog(false);
      router.push("/edit-video");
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
    const isInstagram = userAgent.includes("Instagram");
    const isFacebook = userAgent.includes("FB");
    const isEdge = userAgent.includes("Edg"); // Check for Edge browser
    if (/android/i.test(userAgent) && (isInstagram || isFacebook)) {
      // Create a download link and auto-click
      setShowBottomSheet(true);
      return;
    }
  }, []);

  const renderUploadErrorPopup = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-xl w-[350px] sm:w-[427px] h-[473px] sm:h-[497px] mx-auto flex flex-col justify-between">
        <div className="flex justify-center mb-1">
          <UploadFailed />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4 text-center">
          Upload <span className="text-red-600 dark:text-red-400">failed</span>
        </h2>
        <p className="mb-2 sm:mb-3 text-sm sm:text-base text-gray-700 dark:text-gray-300 text-center">
          Something went wrong. No worries! Please try uploading the video
          again.
        </p>

        <button
          onClick={resetUpload}
          className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-full transition duration-300 text-sm sm:text-base"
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
    <div>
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
      />
    </div>
  );
};

export default UploadSimple;
