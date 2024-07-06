import axios from 'axios';
import React, { useEffect, useState } from 'react';
import UploadUi from './UploadUi';
import Player from './Player';
const UploadSimple = () => {
  const [file, setFile] = useState(null)
  const [transcription, setTranscription] = useState(null);
  const [video, setVideo] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };


  const handleUpload = async () => {
    if (!file) return

    const formData = new FormData()
    formData.append('video', file)

    try {
      const response = await axios.post('https://prod.capsaibackend.top/api/process-video', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log(response);
      setTranscription(response.data.transcription)
      let vid = response.data.videoUrl;
      let playvid = vid.replace("http://localhost:3000", "https://prod.capsaibackend.top")
      setVideo(playvid);
    } catch (error) {
      console.error('Error uploading file:', error)
    }
  }

  useEffect(() => {
    console.log(transcription);
  }, [transcription, video]);

  return (
    <div>

      {video ? (
        <Player transcriptions={transcription} video={video} />
      ) : (
        <UploadUi handleFileChange={handleFileChange} handleUpload={handleUpload} file={file} />
      )}
    </div>

  )
};

export default UploadSimple;

