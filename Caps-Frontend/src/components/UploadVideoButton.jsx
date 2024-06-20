// "use client";
// import UploadArrow from "../icons/UploadArrow";
// import { Button, Text } from "@nextui-org/react";
// import { useRouter } from "next/navigation";
// import React, { useState, useEffect } from "react";
// import { styled } from "styled-components";
// import { useSession } from "next-auth/react";
// import useAppStore from "../store";
// import { useIsMobile, useIsTablet } from "../hooks/useMediaQuery";
// import Routes from "../../routes";

// // import LoadingModal from "../LoadingModal/LoadingModal";

// const UploadDiv = styled.div`
//   display: flex;
//   width: ${(props) =>
//     props.isMobile ? "200px" : props.isTablet ? "200px" : "200px"};
//   height: ${(props) =>
//     props.isMobile ? "30px" : props.isTablet ? "50px" : "50px"};
//   padding: 10px 51px;
//   justify-content: center;
//   align-items: center;
//   gap: ${(props) =>
//     props.isMobile ? "10px" : props.isTablet ? "20px" : "20px"};
//   margin-top: ${(props) =>
//     props.isMobile ? "20px" : props.isTablet ? "40px" : "40px"};
//   flex-shrink: 0;
//   font-size: 16px;
//   color: white;
//   border-radius: 20px;
//   background: #756dff;
//   border: 2px solid #756dff;
//   /* lg */
//   &:hover {
//     box-shadow: 0px 8px 11px -4px rgba(45, 54, 67, 0.1),
//       0px 20px 24px -4px rgba(45, 54, 67, 0.1);
//   }
//   cursor: pointer;
//   transition: border-color 0.3s ease;
//   transition: box-shadow 0.3s ease;
//   &:hover {
//     border: 2px solid #756dff;
//   }
// `;

// const LineBreak = styled.span``;
// const UploadVideoButton = () => {
    // const sampleNumber = useAppStore((state) => state.sampleNumber);
    // const visible = useAppStore(({ isModalVisible }) => isModalVisible);
    // const setVisible = useAppStore((state) => state.setIsModalVisible);
    // const startProcessing = useAppStore((state) => state.isProcessing);
    // const templateNumber = useAppStore((state) => state.templateNumber);
    // const isSelectOpen = useAppStore((state) => state.isSelectOpen);
//     const isMobile = useIsMobile();
//     const isTablet = useIsTablet();
//     const inputVideo = useAppStore((state)=> state.inputVideo);
//     const [videoURL, setVideoURL] = useState<string>("");
//     const [selectedFile, setSelectedFile] = useState<File | null>(null);
//     const [loading, setLoading] = useState(false);
//     const [videoStatus, setVideoStatus] = useState<null | string>(
//       "Ai is Creating Video"
//     );
//     const [displayedVideoStatus, setDisplayedVideoStatus] = useState<null | string>("");
  
//     const router = useRouter();
//     const session = useSession();
//     console.log(session.data?.user?.email);
  
//     const closeHandler = () => {
//       setVisible(false);
//       console.log("closed");
//     };
  
  
  
//     async function checkVideoStatus() {
//       try {
//         const response = await GetVideoStatus();
//         setVideoStatus(response.data.status);
  
//         console.log(response);
//       } catch (error) {
//         console.error("Error checking video status:", error);
//       }
//     }
  
//     useEffect(() => {
//       if (loading) {
//         const statusCheckInterval = setInterval(async () => {
//           await checkVideoStatus();
//         }, 2000);
  
//         return () => {
//           clearInterval(statusCheckInterval);
//         };
//       }
//     }, [loading]);
  
//     useEffect(() => {
//       if (startProcessing) {
//         DownloadVideo();
//       }
//     }, [startProcessing]);
  
//     useEffect(() => {
//       if (videoStatus) {
  
//         let currentIndex = 0;
//         const interval = setInterval(() => {
//           if (videoStatus && currentIndex < videoStatus.length) {
//             setDisplayedVideoStatus((prev) => prev + videoStatus[currentIndex]);
//             currentIndex++;
//           } else {
//             clearInterval(interval);
//           }
//         }, 100);
  
//         return () => {
//           clearInterval(interval);
//         };
//       }
//     }, [videoStatus]);
  
//     async function DownloadVideo() {
//       try {
//         setLoading(true);
//         const formData = new FormData();
//         //@ts-ignore
//         formData.append("video", selectedFile);
//         try {
  
//           const response = await MergeCaptionsToVideo(formData, templateNumber,inputVideo.captionColor);
//           //@ts-ignore
//           if (response) {
//             //@ts-ignore
//             console.log(response.url);
//             const link = document.createElement("a");
//             //@ts-ignore
//             link.href = response.url;
//             link.download = "output.mp4";
//             document.body.appendChild(link);
//             link.click();
//             document.body.removeChild(link);
//             setLoading(false);
//             setVisible(false);
//           } else {
//             throw new Error("Invalid response format");
//           }
//         } catch (error) {
//           console.error("Error in API response:", error);
//           // Handle error
//           setLoading(false);
//         }
//       } catch (error) {
//         // Handle error
//         setLoading(false);
//         console.error("Error generating video:", error);
//       }
//   };

//   return (
//     <label htmlFor="videoUpload">
//       <div
//         style={{
//           width: "fit-content",
//           //border: '2px solid #756dff',
//           cursor: "pointer",
//           height: isMobile ? "120px" : "250px",
//           padding: isMobile ? "10px" : "20px",
//           borderRadius: "20px",
//           boxShadow: isMobile
//             ? "none"
//             : "0px 8px 11px -4px rgba(45, 54, 67, 0.1),0px 20px 24px -4px rgba(45, 54, 67, 0.1)",
//         }}
//       >
//         <div>
//           <UploadDiv isMobile={isMobile} isTablet={isTablet}>
//             {/* Your existing content */}
//             <UploadArrow />
//             Upload Your Video
//           </UploadDiv>
//         </div>

//         <input
//           type="file"
//           name="videoUpload"
//           id="videoUpload"
//           accept="video/*"
//           style={{ display: "none" }}
//           onChange={(e) => {
//             //@ts-ignore
//             const file = e.target.files[0];
//             console.log("Selected File:", file.name);
//             if (file) {
//               const videoURL = URL.createObjectURL(file);
//               console.log("Video URL:", videoURL);
//               setVideoURL(videoURL);
//               setSelectedFile(file);
//             }
//           }}
//         />
//         <Text
//           weight={"normal"}
//           css={{
//             color: "#737373",
//             textAlign: "center",
//             mt: isMobile ? "10px" : "50px",
//           }}
//           size={isMobile ? 11 : 14}
//         >
//           Max 90s, MP4, MOV formats &{" "}
//           <LineBreak>
//             <br />
//           </LineBreak>
//           1:1, 4:5, 9:16 ratio accepted
//         </Text>
//       </div>
//     </label>
//   );
// };

// export default UploadVideoButton;
