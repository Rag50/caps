// "use client";
// import { CONSTS } from "@/constants";
// import LottieAnimation from "../common/LottieAnimation";
// import { useRouter } from "next/navigation";
// import React, { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { GetVideoStatus, MergeCaptionsToVideo } from "@/apis/processApis";
// import Image from "next/image";
// import useAppStore from "@/store";
// import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
// import videoIcon from "../../assets/video/video-icon-black.png";
// import LanguagePopup from "../../layout/video/LanguagePopup";
// import VideoPercentagePopup from "../../layout/video/VideoPercentagePopup";
// import VideoContainer from "../video/VideoContainer";

// const UploadVideo = () => {
//   const sampleNumber = useAppStore((state) => state.sampleNumber);
//   const visible = useAppStore(({ isModalVisible }) => isModalVisible);
//   const setVisible = useAppStore((state) => state.setIsModalVisible);
//   const startProcessing = useAppStore((state) => state.isProcessing);
//   const templateNumber = useAppStore((state) => state.templateNumber);
//   const isSelectOpen = useAppStore((state) => state.isSelectOpen);
//   const isMobile = useIsMobile();
//   const isTablet = useIsTablet();
//   const inputVideo = useAppStore((state) => state.inputVideo);
//   const [videoURL, setVideoURL] = useState("");
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [open, setOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [videoStatus, setVideoStatus] = useState("Ai is Creating Video");

//   const [formData, setFormData] = useState({
//     language: "",
//   });
//   const [isUploaded, setIsUploaded] = useState(false);
//   const [displayedVideoStatus, setDisplayedVideoStatus] = useState("");
//   const router = useRouter();
//   const session = useSession();
//   const [percentage, setPercentage] = useState(0); // Initialize percentage state to 0
//   const [progress, setProgress] = useState(0);
//   const [openProgress, setOpenProgress] = useState(true);
//   const [video, setVideo] = useState("");
//   const [openPercentage, setOpenPercentage] = useState(false);
//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleClosePercentage = () => {
//     setOpenPercentage(false);
//   };

//   const handleCloseProgress = () => {
//     setOpenProgress(false);
//   };

//   const handleVideoChange = (event) => {
//     const selectedVideo = event.target.files[0];

//     setSelectedFile(selectedVideo);
//     DownloadVideo();
//     uploadVideo(selectedVideo);
//   };

//   const handleDrop = (event) => {
//     event.preventDefault();
//     const selectedVideo = event.dataTransfer.files[0];
//     uploadVideo(selectedVideo);
//   };

//   const uploadVideo = (selectedVideo) => {
//     if (typeof window !== "undefined") {
//       if (selectedVideo) {
//         if (
//           selectedVideo.type === "video/mp4" ||
//           selectedVideo.type === "video/quicktime"
//         ) {
//           const videoObject = URL.createObjectURL(selectedVideo);
//           const videoElement = document.createElement("video");
//           videoElement.src = videoObject;
//           videoElement.onloadedmetadata = () => {
//             if (videoElement.duration <= 120) {
//               console.log(videoObject);
//               setVideo(videoObject);
//               sessionStorage.setItem("video", videoObject);
//               setOpen(true);
//               setOpenPercentage(true);
//               setOpenProgress(true);
//             } else {
//               alert("Video length should be 2 minutes or less.");
//             }
//           };
//         } else {
//           alert("Please select a video in MP4 or MOV format.");
//         }
//       }
//     }
//   };
//   async function DownloadVideo() {
//     try {
//       console.log("in download function");
//       setLoading(true);
//       const formData = new FormData();
//       //@ts-ignore
//       formData.append("video", selectedFile);
//       try {
//         const response = await MergeCaptionsToVideo(
//           formData,
//           templateNumber,
//           inputVideo.captionColor
//         );
//         console.log("response", response);
//         //@ts-ignore
//         if (response) {
//           //@ts-ignore
//           console.log(response.url);
//           const link = document.createElement("a");
//           //@ts-ignore
//           link.href = response.url;
//           link.download = "output.mp4";
//           document.body.appendChild(link);
//           link.click();
//           document.body.removeChild(link);
//           setLoading(false);
//           setVisible(false);
//         } else {
//           throw new Error("Invalid response format");
//         }
//       } catch (error) {
//         console.error("Error in API response:", error);
//         // Handle error
//         setLoading(false);
//       }
//     } catch (error) {
//       // Handle error
//       setLoading(false);
//       console.error("Error generating video:", error);
//     }
//   }
//   const handleDragOver = (event) => {
//     event.preventDefault();
//   };

//   useEffect(() => {
//     if (video) {
//       const interval = setInterval(() => {
//         setPercentage((prevPercentage) =>
//           prevPercentage >= 100 ? 0 : prevPercentage + 1
//         );
//       }, 100);

//       if (percentage === 100) {
//         setTimeout(() => {
//           handleClosePercentage();
//         }, 100);
//       }

//       return () => clearInterval(interval);
//     }
//   }, [percentage, video]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((prevProgress) =>
//         prevProgress >= 100 ? 0 : prevProgress + 1
//       );
//     }, 200);

//     if (progress === 100) {
//       setTimeout(() => {
//         handleCloseProgress();
//       }, 200);
//     }

//     return () => clearInterval(interval);
//   }, [progress]);

//   return (
//     <>
//       {video ? (
//         <VideoContainer
//           progress={progress}
//           video={video}
//           openProgress={openProgress}
//           openPercentage={openPercentage}
//           percentage={percentage}
//           formData={formData}
//         />
//       ) : (
//         <div
//           className={`${"py-14"} flex flex-col gap-6 items-center justify-center w-80 sm:w-[500px]`}
//         >
//           <div className="text-center space-y-2 ">
//             <h1 className="font-semibold text-3xl">Upload your video</h1>
//             <p className="text-secondary">
//               Upload size limit 2min or less, ensure that video you upload shall
//               match the selected language{" "}
//             </p>
//           </div>
//           <div className="mt-2 w-full">
//             <label htmlFor="video" className="w-full cursor-pointer">
//               <div
//                 className={`flex justify-center rounded-lg border border-dashed border-gray-900/25 px-3 sm:px-6 ${"py-20"} bg-slate-50 w-full`}
//                 onDrop={handleDrop}
//                 onDragOver={handleDragOver}
//               >
//                 <div className="text-center">
//                   <div className="flex items-center justify-center">
//                     <Image src={videoIcon} className=" w-16" alt="video" />
//                   </div>
//                   <div className="mt-4 flex leading-6 text-gray-800 font-semibold text-lg sm:text-xl">
//                     <p className="pr-1">Drag and drop video or</p>
//                     <input
//                       id="video"
//                       name="video"
//                       type="file"
//                       accept="video/mp4,video/quicktime"
//                       className="sr-only"
//                       onChange={handleVideoChange}
//                       required
//                     />
//                     <span className="relative cursor-pointer rounded-md bg-white font-semibold text-[#FF371E] focus-within:outline-none hover:text-[#ff5640]">
//                       <span> browse</span>
//                     </span>
//                   </div>
//                   <p className="text-sm mt-1 text-gray-600">
//                     MP4, MOV formats accepted.
//                   </p>
//                 </div>
//               </div>
//             </label>
//           </div>
//         </div>
//       )}
//       <VideoPercentagePopup
//         openPercentage={openPercentage}
//         handleClosePercentage={handleClosePercentage}
//         percentage={percentage}
//       />

//       <LanguagePopup
//         formData={formData}
//         setFormData={setFormData}
//         open={open}
//         handleClose={handleClose}
//       />
//     </>
//   );
// };

// export default UploadVideo;
