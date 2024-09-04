import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import UploadUi from "./UploadUi";
import Player from "./Player";
import { useSession } from "next-auth/react";
import LottieAnimation from "../common/LottieAnimation";
// ../../components/common/LottieAnimation
import LanguagePopup from "../../layout/video/LanguagePopup";
import VideoPercentagePopup from "../../layout/video/VideoPercentagePopup";
import SubtitleCustomizer from "./ SubtitleCustomizer";
import { sidebarContext } from "@/app/layout";
import useUserData from "@/hooks/useUserData";
const UploadSimple = () => {
  const [file, setFile] = useState(null);
  const [transcription, setTranscription] = useState(null);
  let key;
  const [video, setVideo] = useState("");
  const [keys3 , setkeys3] = useState(null);
  const [loading, setLoading] = useState(false);
  const [videoPreview, setVideoPreview] = useState(null);
  const [videodata, setvideodata] = useState(null);
  const [raw, setraw] = useState();
  const [inputfile, setinputfile] = useState();
  const [lang, setlang] = useState("");

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    const videoObject = URL.createObjectURL(uploadedFile);
    setVideoPreview(videoObject);
    sessionStorage.setItem("video", videoObject);
    handleUpload(uploadedFile);
  };

  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [getPremium, setgetPremium] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [srt, setsrt] = useState();
  const [selectedlan, setSelectedlan] = useState("Autodetect Eng");
  const [mins, setmins] = useState();
  const { setOpen, loggedIn, setLoggedIn, user } =
    useContext(sidebarContext);
  console.log(user, "upload simple");
  const { userData, error } = useUserData(user?.uid);
  console.log(userData, "upload simple");
  const handleUpload = async (file) => {
    console.log(file);
    if (!file) return;
    setShowVideo(true);
    setShowConfirmationDialog(true);
  };
  const handleRadioChange = (value) => {
    setSelectedlan(value);
  };
  console.log(selectedlan);
  const confirmUpload = async () => {
    if (!file) return;
    setShowConfirmationDialog(false);
    setShowProgressDialog(true);
    const formData = new FormData();
    formData.append("video", file);
    formData.append("SelectedLang", selectedlan)
    if (userData) {
      let userdata = JSON.stringify(userData);
      formData.append("userdata", userdata)
      formData.append("uid", user?.uid)
    }
    setLoading(true);
    console.log("function invoked");
    try {
      const response = await axios.post(
        // "http://localhost:3000/api/process-video",
        "https://captioncraftbackend.lol/api/process-video",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log(response.status);
      setTranscription(response.data.transcription);
      let videodata = response.data;
      setvideodata(videodata);

      setraw(response.data.rawData);
      setinputfile(response.data.inputFile);
      setsrt(response.data.srt);
      setlang(response.data.lang);
      setkeys3(response.data.key);
      // let vid = response.data.videoUrl;

      // let playvid = vid.replace(
      //   "http://localhost:3000",
      //   "https://prod.capsaibackend.top"
      // );
      // setVideo(vid);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setLoading(false);
      setShowProgressDialog(false);
    }
  };

  useEffect(() => {
    console.log(transcription);
  }, [transcription]);
  // useEffect(() => {
  //   if (showConfirmationDialog || showProgressDialog) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "auto";
  //   }
  // }, [showConfirmationDialog, showProgressDialog]);
  return (
    <div>
      {/* {loading && <VideoPercentagePopup/>} */}
      {inputfile ? (
        <Player
          transcriptions={transcription}
          inputVideo={inputfile}
          formData={"hindi"}
          openPercentage={false}
          srt={srt}
          raw={raw}
          keyS3={keys3}
        />
      ) : (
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
          userData={userData}
        />
      )}
    </div>
  );
};

export default UploadSimple;
