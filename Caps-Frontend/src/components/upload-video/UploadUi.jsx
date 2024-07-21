import React, { useState, useEffect } from "react";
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
  const [selectedOption, setSelectedOption] = useState("");

  const videoStyle = {
    maxWidth: "100%",
    height: "564",
    width: "317px",
  };

  const videoStyleDesktop = {
    height: "564px",
    width: "317px",
  };
  const [count, setCount] = useState(1);
  const [isCounting, setIsCounting] = useState(true);

  useEffect(() => {
    if (showProgressDialog) {
      if (count <= 90) {
        const interval = setInterval(() => {
          setCount((prevCount) => {
            if (prevCount < 90) {
              return prevCount + 1;
            } else {
              setIsCounting(false); // Stop counting after 90
              clearInterval(interval);
              return prevCount;
            }
          });
        }, 100); // Adjust the interval as needed

        return () => clearInterval(interval);
      }
    } else {
      setIsCounting(true); // Reset counting when dialog is hidden
      setCount(1); // Reset count
    }
  }, [showProgressDialog, count]);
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
    <div className="py-14 flex flex-col gap-6 items-center justify-center sm:w-[500px]">
      {showVideo ? (
        <div className="">
          <div className="flex justify-center md:w-auto">
            <video
              style={{
                ...videoStyle,
                ...(window.innerWidth >= 768 ? videoStyleDesktop : {}),
              }}
              className="object-cover rounded-3xl"
              controls
            >
              <source src={videoPreview} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* </div> */}
          </div>
          {showConfirmationDialog && (
            <>
              <div className="overlay-container">
                <div className="overlay"></div>
                <div className="confirmation-dialog absolute ">
                  <form
                    onSubmit={confirmUpload}
                    className="flex flex-col gap-2 bg-white rounded-xl py-1 px-1"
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
                      buttonColor="bg-black"
                    />
                  </form>
                </div>
              </div>
            </>
          )}
          {showProgressDialog && (
            <>
              <div className="overlay-container">
                <div className="overlay"></div>
                <div className="loader-dialog absolute top-20  w-full h-full flex items-center justify-center">
                  <div className=" flex flex-col items-center">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <LottieAnimation />
                    </div>
                    {isCounting ? (
                      <p
                        className="relative bg-white"
                        style={{
                          fontFamily: "Gilroy",
                          fontSize: "32px",
                          fontWeight: 600,
                          lineHeight: "58.08px",
                          textAlign: "center",
                        }}
                      >
                        {count}
                      </p>
                    ) : (
                      <>
                        <p
                          className="relative bg-white"
                          style={{
                            fontFamily: "Gilroy",
                            fontSize: "32px",
                            fontWeight: 600,
                            lineHeight: "58.08px",
                            textAlign: "center",
                          }}
                        >
                          {" "}
                          90 %
                        </p>
                        <p
                          className="relative bg-white"
                          style={{
                            fontFamily: "Gilroy",
                            fontSize: "14px",
                            fontWeight: 500,
                            lineHeight: "58.08px",
                            textAlign: "center",
                          }}
                        >
                          Almost there...
                        </p>
                      </>
                    )}
                    {isCounting && (
                      <p
                        className="relative bg-white"
                        style={{
                          fontFamily: "Gilroy",
                          fontSize: "14px",
                          fontWeight: 500,
                          lineHeight: "58.08px",
                          textAlign: "center",
                        }}
                      >
                        Uploading... Please wait.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="text-center space-y-2 ">
            <h1 className="font-semibold text-3xl">Upload your video</h1>
            <p className="text-secondary">
              Upload size limit 2 min or less, ensure that video you upload
              shall match the selected language{" "}
            </p>
          </div>
          <div className="mt-2 w-full ">
            <label htmlFor="video" className="w-full cursor-pointer">
              <div
                className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 py-20 bg-slate-50 w-full sm:m-0 m-5 mobile-only-styles`}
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
                </div>
              </div>
            </label>
          </div>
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
          top: 300px;
          width: 360px;
          height: 350px;
          border-radius: 18px;
          padding: 20px;
          background-color: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          z-index: 1000;
        }

        @media (max-width: 768px) {
          .confirmation-dialog {
            width: 346px;
            height: 334px;
          }
        }

        @media (max-width: 768px) {
          .mobile-only-styles {
            width: 333.47px;
            height: 427.11px;
            top: 112px;
            left: 0.76px;
          }
        }
        .loader-dialog {
          width: 278px;
          height: 278px;
          border-radius: 18px;
          background-color: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 20px;
          z-index: 1000;
          top: 300px;
          
        }
        
        .overlay-container {
          display: flex;
          justify-content: center;
          align-items: center;
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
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
        .video-container {
          margin-right: 20px;
          padding: 20px;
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
