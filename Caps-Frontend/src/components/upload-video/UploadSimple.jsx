import axios from "axios";
import React, { useEffect, useState } from "react";
import UploadUi from "./UploadUi";
import Player from "./Player";
import LottieAnimation from "../common/LottieAnimation";
// ../../components/common/LottieAnimation
import LanguagePopup from "../../layout/video/LanguagePopup";
import VideoPercentagePopup from "../../layout/video/VideoPercentagePopup";
import SubtitleCustomizer from './ SubtitleCustomizer';
const UploadSimple = () => {
  const [file, setFile] = useState(null);
  const [transcription, setTranscription] = useState(null);
  const [video, setVideo] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoPreview, setVideoPreview] = useState(null);
  const [videodata, setvideodata] = useState(null);
  const [raw, setraw] = useState();
  const [inputfile, setinputfile] = useState();
  const [lang , setlang] = useState();

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    setVideoPreview(URL.createObjectURL(uploadedFile));
    handleUpload(uploadedFile);
  };

  const [formData, setFormData] = useState({
    language: "fsdfs",
  });
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const handleUpload = async (file) => {
    console.log(file);
    if (!file) return;
    setShowVideo(true);
    setShowConfirmationDialog(true);
  };

  const confirmUpload = async () => {
    if (!file) return;
    setShowConfirmationDialog(false);
    setShowProgressDialog(true);
    const formData = new FormData();
    formData.append("video", file);
    setLoading(true);
    console.log("function invoked");
    try {
      const response = await axios.post(
        // "http://localhost:3000/api/process-video",
        "https://prod.capsaibackend.top/api/process-video",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log(response.status);
      setTranscription(response.data.transcription);
      let videodata = response.data;
      setvideodata(videodata);


      setraw(response.data.rawData)
      setinputfile(response.data.inputFile)
      setlang(response.data.lang);
      let vid = response.data.videoUrl;



      let playvid = vid.replace(
        "http://localhost:3000",
        "https://prod.capsaibackend.top"
      );
      setVideo(playvid);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setLoading(false);
      setShowProgressDialog(false);
    }
  };

  useEffect(() => {
    console.log(transcription);
  }, [transcription, video]);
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
      {video ? (
        // <Player
        //   transcriptions={transcription}
        //   video={videoPreview}
        //   inputVideo={videodata}
        //   formData={"hindi"}
        //   openPercentage={false}
        // />
        <SubtitleCustomizer videoUrl={inputfile} raw={raw} transcription={transcription} video={video} setVideo={setVideo} lang={lang}/>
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
        />
      )}
    </div>
  );
};

export default UploadSimple;
