"use client";
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import UploadUi, { language } from "./UploadUi";
import { useAppContext } from '@/context/AppContext';
import useUserData from "@/hooks/useUserData";
import UploadFailed from "./common/uploadFailed";
import iIcon from "../../assets/icon/iIcon.png";
import Image from "next/image";
import BottomSheet from "../common/bottomsheet";
import { useTheme } from "../../context/ThemeContext";
import TopRightNotification from "../common/topnotification";
import { useRouter } from "next/navigation";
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
  const [projectId , setProjectId] = useState(null);
  const { user } = useAppContext();
  const { userData } = useUserData(user?.uid);
  const [textPosition, setTextPosition] = useState("Clean layout");
  const { theme } = useTheme();
  const router = useRouter();
  const { setVideoData } = useAppContext();
  let videoSize = 0;

  // console.log("Base url is : " , process.env.NEXT_PUBLIC_API_BASE_URL);


  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    videoSize = (uploadedFile.size) / (1000 * 1000)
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
    
    // Convert language ID to backend value
    const selectedLang = language.find(lang => lang.id === selectedLanguage);
    const languageValue = selectedLang?.value || selectedLanguage;
    formData.append("language", languageValue);
    
    formData.append("WordLimit", isOneword);
    formData.append("WordLayout", textPosition);
    if (isOneword) {
      formData.append("word_count", 1);
    } else {
      formData.append("word_count", 3);
    }
    if (userData) {
      formData.append("useerdata", JSON.stringify(userData));
      formData.append("uid", user?.uid);
    }

    // Extract and add thumbnail
    try {
      // console.log("[Upload] Extracting thumbnail from video...");
      const thumbnailData = await extractThumbnailFromFile(file, 1);
      // console.log("[Upload] Thumbnail extracted:", {
      //   size: thumbnailData.blob.size,
      //   width: thumbnailData.width,
      //   height: thumbnailData.height,
      // });
      
      // Add thumbnail blob to form data
      formData.append("thumbnail", thumbnailData.blob, "thumbnail.jpg");
    } catch (thumbnailError) {   
      console.error("[Upload] Failed to extract thumbnail:", thumbnailError);
      // Continue with upload even if thumbnail extraction fails
    }

    try {

      let idToken = null;
      if (user && user.getIdToken) {
        idToken = await user.getIdToken();
      } else if (user && user.uid && window.firebase?.auth) {
        // fallback for firebase v9+ modular
        const currentUser = window.firebase.auth().currentUser;
        if (currentUser) {
          idToken = await currentUser.getIdToken();
        }
      }


      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        }
      );

    // {
    //   "success": true,
    //   "message": "Video processed successfully",
    //   "data": {
    //       "transcription": "1\n00:00:00,000 --> 00:00:00,160\nI\n\n2\n00:00:00,160 --> 00:00:00,440\nthink\n\n3\n00:00:00,440 --> 00:00:00,580\nlike\n\n4\n00:00:00,580 --> 00:00:00,760\nif\n\n5\n00:00:00,760 --> 00:00:00,880\nthey\n\n6\n00:00:00,880 --> 00:00:01,000\ncan\n\n7\n00:00:01,000 --> 00:00:01,180\ndo\n\n8\n00:00:01,180 --> 00:00:01,300\nit,\n\n9\n00:00:01,340 --> 00:00:01,420\nso\n\n10\n00:00:01,420 --> 00:00:01,580\ncan\n\n11\n00:00:01,580 --> 00:00:01,780\nI.\n\n12\n00:00:02,240 --> 00:00:02,560\nNow\n\n13\n00:00:02,560 --> 00:00:02,720\nyou're\n\n14\n00:00:02,720 --> 00:00:02,860\nlike,\n\n15\n00:00:02,920 --> 00:00:03,020\nwell,\n\n16\n00:00:03,180 --> 00:00:03,620\ndid\n\n17\n00:00:03,620 --> 00:00:03,760\nthey\n\n18\n00:00:03,760 --> 00:00:03,940\nhave\n\n19\n00:00:03,940 --> 00:00:04,060\na\n\n20\n00:00:04,060 --> 00:00:04,260\nhappy\n\n21\n00:00:04,260 --> 00:00:04,560\nexistence?\n\n22\n00:00:04,920 --> 00:00:05,240\nWell,\n\n23\n00:00:05,320 --> 00:00:05,440\nthey\n\n24\n00:00:05,440 --> 00:00:05,620\ndidn't\n\n25\n00:00:05,620 --> 00:00:05,660\nget\n\n26\n00:00:05,660 --> 00:00:05,760\nto\n\n27\n00:00:05,760 --> 00:00:05,920\npick\n\n28\n00:00:05,920 --> 00:00:06,060\nthe\n\n29\n00:00:06,060 --> 00:00:06,180\nwork\n\n30\n00:00:06,180 --> 00:00:06,320\nthey\n\n31\n00:00:06,320 --> 00:00:06,520\ndid,\n\n32\n00:00:06,580 --> 00:00:06,820\nbut\n\n33\n00:00:06,820 --> 00:00:06,900\nit\n\n34\n00:00:06,900 --> 00:00:07,060\nmeans\n\n35\n00:00:07,060 --> 00:00:07,140\nthat\n\n36\n00:00:07,140 --> 00:00:07,360\nyou\n\n37\n00:00:07,360 --> 00:00:07,540\ncan\n\n38\n00:00:07,540 --> 00:00:07,860\nwork.\n\n39\n00:00:08,020 --> 00:00:08,340\nThat's\n\n40\n00:00:08,340 --> 00:00:08,420\nif\n\n41\n00:00:08,420 --> 00:00:08,560\nyou\n\n42\n00:00:08,560 --> 00:00:08,740\nhave\n\n43\n00:00:08,740 --> 00:00:09,320\nthe\n\n44\n00:00:09,320 --> 00:00:09,480\ncat\n\n45\n00:00:09,480 --> 00:00:09,760\nbehind\n\n46\n00:00:09,760 --> 00:00:10,020\nyou.\n\n47\n00:00:10,240 --> 00:00:10,560\nYou\n\n48\n00:00:10,560 --> 00:00:10,700\ncan\n\n49\n00:00:10,700 --> 00:00:10,960\nwork\n\n50\n00:00:10,960 --> 00:00:11,180\nevery\n\n51\n00:00:11,180 --> 00:00:11,260\nhour.\n",
    //       "inputFile": "gs://subtitlegen-input/1763049037_3b3176f386bf4d83820f8052b5cfb2a3.mp4",
    //       "lang": "en",
    //       "key": "1763049037_3b3176f386bf4d83820f8052b5cfb2a3.mp4",
    //       "srt": "gs://subtitlegen-input/1763049037_3b3176f386bf4d83820f8052b5cfb2a3.srt",
    //       "originalFilename": "Hormozi alex  (1).mp4",
    //       "projectId": "bb4789b210c447148805a1b0e6624ba2",
    //       "duration": 11.337007,
    //       "fps": 30.0,
    //       "width": 1080,
    //       "height": 1920
    //     }
    // }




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
      setProjectId(payload?.projectId ?? null);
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
        projectId : payload?.projectId ?? null,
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
