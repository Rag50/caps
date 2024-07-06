import React, { useState } from "react";
import videoIcon from "../../assets/video/video-icon-black.png";
import Image from "next/image";
import LanguagePopup from "../../layout/video/LanguagePopup";
import VideoPercentagePopup from "../../layout/video/VideoPercentagePopup";
const UplooadUi = ({ handleFileChange, handleUpload, file }) => {
  const [openPercentage, setOpenPercentage] = useState(false);
  const [percentage, setPercentage] = useState(0); // Initialize percentage state to 0
  const [progress, setProgress] = useState(0);
  const [formData, setFormData] = useState({
    language: "",
  });
  const handleClose = () => {
    setOpen(false);
  };

  const handleClosePercentage = () => {
    setOpenPercentage(false);
  };

  const handleCloseProgress = () => {
    setOpenProgress(false);
  };
  return (
    <div
      className={`${"py-14"} flex flex-col gap-6 items-center justify-center w-80 sm:w-[500px]`}
    >
      {/* <h2>Upload your video</h2>
      <p>Upload size limit 2min or less, ensure that video you upload shall match the selected language</p> */}
      <div className="text-center space-y-2 ">
        <h1 className="font-semibold text-3xl">Upload your video</h1>
        <p className="text-secondary">
          Upload size limit 2 min or less, ensure that video you upload shall
          match the selected language{" "}
        </p>
      </div>
      {/* <div className="upload-box">
        <input
          type="file"
          accept="video/mp4,video/mov"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          id="video-upload"
        />
        <label htmlFor="video-upload">
          <div className="upload-icon">📹</div>
          <p>Click to <span className="browse">browse</span></p>
        </label>
        {file && <p>{file.name}</p>}
      </div> */}
      <div className="mt-2 w-full">
        <label htmlFor="video" className="w-full cursor-pointer">
          <div
            className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 ${"py-20"} bg-slate-50 w-full`}
          >
            <div className="text-center">
              <div className="mt-4 flex leading-6 text-gray-800 font-semibold text-lg sm:text-xl">
                <input
                  type="file"
                  accept="video/mp4,video/mov"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                  id="video-upload"
                />
                <label htmlFor="video-upload">
                  <div className="flex items-center justify-center">
                    <Image src={videoIcon} className=" w-16" alt="video" />
                  </div>
                  <p className="mt-3">
                    Drag and drop video or{" "}
                    <span className="browse">browse</span>
                  </p>
                </label>
              </div>
              <p className="text-sm mt-1 text-gray-600">
                MP4, MOV formats accepted.
              </p>
              {file && <p className="">{file.name}</p>}
            </div>
          </div>
        </label>
      </div>
      {/* oxlichjFuccti */}
      <button onClick={handleUpload} className="upload-button">
        Upload
      </button>

      {/* .upload-container {
          text-align: center;
          padding: 20px;
        }
        .upload-box {
          border: 2px dashed #ccc;
          border-radius: 10px;
          padding: 50px;
          margin-top: 20px;
          cursor: pointer;
        }
         */}
      <style jsx>{`
        .upload-button {
          margin-top: 20px;
          padding: 10px 20px;
          font-size: 16px;
          cursor: pointer;
        }
        .upload-icon {
          font-size: 50px;
        }
        .browse {
          color: #0a7bff;
        }
      `}</style>
    </div>
  );
};

export default UplooadUi;
