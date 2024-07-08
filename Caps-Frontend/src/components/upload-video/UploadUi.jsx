import React, { useState } from "react";
import videoIcon from "../../assets/video/video-icon-black.png";
import GroupIma from "../../assets/groupw.png";
import Image from "next/image";
import Button from "../common/Button";
import Select from "react-select";
import RadioPositionEnd from "../../layout/video/LanguagePopup";
import VideoPercentagePopup from "../../layout/video/VideoPercentagePopup";
import LottieAnimation from "../common/LottieAnimation";
const UplooadUi = ({
  handleFileChange,
  confirmUpload,
  handleUpload,
  file,
  videoPreview,
  showVideo,
  showProgressDialog,
  showConfirmationDialog,
  setShowConfirmationDialog,
}) => {
  const [open, setOpen] = useState(false);
  const [openPercentage, setOpenPercentage] = useState(false);
  const [percentage, setPercentage] = useState(0); // Initialize percentage state to 0
  const [progress, setProgress] = useState(0);
  const [formData, setFormData] = useState({
    language: "",
  });
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const handleChangeOption = (selectedOption) => {
    setSelectedLanguage(selectedOption);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleClosePercentage = () => {
    setOpenPercentage(false);
  };

  const handleCloseProgress = () => {
    setOpenProgress(false);
  };

  const [selectedOption, setSelectedOption] = useState("");

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  // const confirmUpload = (event) => {
  //   event.preventDefault();
  //   if (selectedOption) {
  //     // Handle the form submission or proceed with the selected option
  //     console.log("Selected Option: ", selectedOption);
  //   }
  // };
  const videoStyle = {
    maxWidth: "100%",
    height: "363px",
    width: "204px",
  };

  const videoStyleDesktop = {
    height: "564px",
    width: "317px",
  };
  return (
    // <div
    //   className={`${"py-14"} flex flex-col gap-6 items-center justify-center w-80 sm:w-[500px]`}
    // >
    //   <div className="text-center space-y-2 ">
    //     <h1 className="font-semibold text-3xl">Upload your video</h1>
    //     <p className="text-secondary">
    //       Upload size limit 2 min or less, ensure that video you upload shall
    //       match the selected language{" "}
    //     </p>
    //   </div>
    //   <div className="mt-2 w-full">
    //     <label htmlFor="video" className="w-full cursor-pointer">
    //       <div
    //         className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 ${"py-20"} bg-slate-50 w-full`}
    //       >
    //         <div className="text-center">
    //           <div className="mt-4 flex leading-6 text-gray-800 font-semibold text-lg sm:text-xl">
    //             <input
    //               type="file"
    //               accept="video/mp4,video/mov"
    //               onChange={handleFileChange}
    //               style={{ display: "none" }}
    //               id="video-upload"
    //             />
    //             <label htmlFor="video-upload">
    //               <div className="flex items-center justify-center">
    //                 <Image src={videoIcon} className=" w-16" alt="video" />
    //               </div>
    //               <p className="mt-3">
    //                 Drag and drop video or{" "}
    //                 <span className="browse">browse</span>
    //               </p>
    //             </label>
    //           </div>
    //           <p className="text-sm mt-1 text-gray-600">
    //             MP4, MOV formats accepted.
    //           </p>
    //           {file && <p className="">{file.name}</p>}
    //         </div>
    //       </div>
    //     </label>
    //   </div>
    //   {/* oxlichjFuccti */}
    //   <Button
    //     onClick={handleUpload}
    //     className="upload-button"
    //     buttonColor="bg-[#0D0E0E]"
    //   >
    //     Upload
    //   </Button>{" "}
    //   {showConfirmationDialog && (
    //     <>
    //       <div className="overlay"></div>
    //       <div className="confirmation-dialog ">
    //         <form
    //           onSubmit={confirmUpload}
    //           className="flex flex-col gap-3 bg-white rounded-xl py-2 px-2"
    //         >
    //           <div className="w-full">
    //             <h1 className="text-stone-800 font-bold mb-1">
    //               Select Language
    //             </h1>
    //           </div>
    //           <RadioPositionEnd />
    //           <Button
    //             name={"Proceed"}
    //             onClick={confirmUpload}
    //             wfull={true}
    //             buttonType={1}
    //             disabled={!selectedOption}
    //           />
    //         </form>
    //       </div>
    //     </>
    //   )}
    //   {showProgressDialog && (
    //     <>
    //       <div className="overlay"></div>
    //       <div className="progress-dialog">
    //         <p>Uploading... Please wait.</p>
    //       </div>
    //     </>
    //   )}
    //   <style jsx>{`
    //     .upload-button {
    //       margin-top: 20px;
    //       padding: 10px 20px;
    //       font-size: 16px;
    //       cursor: pointer;
    //     }
    //     .upload-icon {
    //       font-size: 50px;
    //     }
    //     .browse {
    //       color: #0a7bff;
    //     }
    //     .confirmation-dialog {
    //       position: fixed;
    //       top: 50%;
    //       left: 50%;
    //       width: 360px;
    //       height: 350px;
    //       border-radius: 18px;
    //       transform: translate(-50%, -50%);
    //       padding: 20px;
    //       background-color: white;
    //       box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    //       z-index: 1000;
    //     }

    //     .dialog button {
    //       margin: 5px;
    //     }
    //     .overlay {
    //       position: fixed;
    //       top: 0;
    //       left: 0;
    //       width: 100%;
    //       height: 100%;
    //       background: rgba(0, 0, 0, 0.5);
    //       z-index: 999;
    //     }
    //     .dialog {
    //       position: fixed;
    //       top: 50%;
    //       left: 50%;
    //       transform: translate(-50%, -50%);
    //       width: 400px; /* Set the width of the dialog */
    //       height: 200px; /* Set the height of the dialog */
    //       padding: 20px;
    //       background-color: white;
    //       box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    //       border-radius: 10px; /* Add rounded corners */
    //       z-index: 1000;
    //     }
    //   `}</style>
    // </div>
    <div className="py-14 flex flex-col gap-6 items-center justify-center w-80 sm:w-[500px]">
      {showVideo ? (
        <div className="video-container relative w-full">
          {/* <video
            controls
            src={videoPreview}
            className="w-full rounded-lg border border-gray-900/25"
          ></video> */}
          <div className="justify-center item-center md:justify-center">
            {/* <div className={`relative w-fit `}> */}
            <video
              style={{
                ...videoStyle,
                ...(window.innerWidth >= 768 ? videoStyleDesktop : {}),
              }}
              className="px-1 object-cover rounded-3xl"
              controls
            >
              <source src={videoPreview} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* </div> */}
          </div>
          {showConfirmationDialog && (
            <>
              <div className="overlay"></div>
              <div className="confirmation-dialog absolute top-20  w-full h-full flex items-center justify-center">
                <form
                  onSubmit={confirmUpload}
                  className="flex flex-col gap-3 bg-white rounded-xl py-2 px-2"
                >
                  <div className="w-full">
                    <h1 className="text-stone-800 font-bold mb-1">
                      Select Language
                    </h1>
                  </div>
                  <RadioPositionEnd />
                  <Button
                    name={"Proceed"}
                    onClick={confirmUpload}
                    wfull={true}
                    buttonType={1}
                    disabled={!selectedOption}
                    buttonColor="bg-primary"
                  />
                </form>
              </div>
            </>
          )}
          {showProgressDialog && (
            <>
              <div className="overlay"></div>
              <div className="confirmation-dialog  absolute top-20 left-0 w-full h-full flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <LottieAnimation />
                  <p className="bg-white p-4 rounded-lg shadow-lg mt-4">
                    Uploading... Please wait.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="text-center space-y-2">
            <h1 className="font-semibold text-3xl">Upload your video</h1>
            <p className="text-secondary">
              Upload size limit 2 min or less, ensure that video you upload
              shall match the selected language{" "}
            </p>
          </div>
          <div className="mt-2 w-full">
            <label htmlFor="video" className="w-full cursor-pointer">
              <div
                className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 py-20 bg-slate-50 w-full`}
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
                        <Image src={videoIcon} className="w-16" alt="video" />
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
          <Button
            onClick={handleUpload}
            className="upload-button"
            buttonColor="bg-[#0D0E0E]"
          >
            Upload
          </Button>
        </>
      )}
      <style jsx>{`
        .upload-button {
          margin-top: 20px;
          padding: 10px 20px;
          font-size: 16px;
          cursor: pointer;
        }
        .browse {
          color: #0a7bff;
        }
        .confirmation-dialog {
          width: 360px;
          height: 350px;
          border-radius: 18px;
          padding: 20px;
          background-color: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          z-index: 1000;
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }
      `}</style>
    </div>
  );
};

export default UplooadUi;

export const language = [
  { value: "Hindi", label: "🇮🇳 Hindi" },
  { value: "English", label: "🇺🇸 English" },
];
