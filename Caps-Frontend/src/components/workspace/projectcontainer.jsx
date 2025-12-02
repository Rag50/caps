import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import editicon from "../../assets/icon/edit1.png";
import download from "../../assets/icon/Download.png";
import downloaddark from "../../assets/icon/Download--Streamline-Lucide (2).png";
import exporticon from "../../assets/icon/exporticon.png";
import deleteicon from "../../assets/icon/deleteIcon.png";
import Link from "next/link";
import { getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useTheme } from "next-themes";
import Processing from './processing';
import GeneratePopup from './generatePopup';
import { useAppContext } from '@/context/AppContext';

import { createPortal } from "react-dom";

const ProjectContainer = ({
  projectid,
  videoUrl,
  thumbnailUrl,
  createdAt,
  videoName,
  deleteVideo,
  hadleEditvideo,
  downloadVideo,
  outputVideoUrl,
  status,
  videoindex,
  updateVideoName,
}) => {

  // console.log("thumbnail url is : ", thumbnailUrl);
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [showGeneratePopup, setShowGeneratePopup] = useState(false);
  const { theme } = useTheme();
  const [Rename, setRename] = useState(false);
  const [newName, setNewName] = useState(videoName);
  const { renderingProjectId, setRenderingProjectId } = useAppContext();
  // console.log("date", createdAt);
  const auth = getAuth(app);
  // console.log("outPutvideo url received as prop is : ", outputVideoUrl);

  const dropdownRef = useRef(null);
  const dropdownContentRef = useRef(null);
  // console.log("date", createdAt);const dropdownRef = useRef(null);
  // console.log("date", createdAt);

  const toggleDropdown = () => {
    if (!isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right - 170 + window.scrollX // Align right edge, width is 170px
      });
    }
    setIsOpen(!isOpen);
  };
  // console.log("download is : ", download);
  const downloadicon = theme === "dark" ? download : downloaddark;
  // const handleDelete = () => {
  //   deleteVideo();
  // };
  const handleRenameSubmit = async () => {
    if (newName.trim()) {
      const success = await updateVideoName(projectid, newName.trim());
      if (success) {
        setRename(false);
        setNewName("");
      } else {
        console.log(success);
      }
    }
  };


  const getsignedUrl = async (gcsUrl) => {
    const token = await auth.currentUser?.getIdToken?.();
    // console.log("token is : ", token);

    try {
      const downloadVideoResponse = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/download-video`, {
        params: {
          video_url: gcsUrl // Using the properly formatted GCS URL
        },
        headers: token ? { Authorization: `Bearer ${token}` } : {},

      });
      const signedUrl = downloadVideoResponse.data.signed_url;
      return signedUrl;

    } catch (downloaderror) {
      console.error('Error downloading video:', downloaderror);
      throw downloaderror;
    }


  }

  const handledownloadVideo = async (outputVideoUrl) => {
    // "outputVideoUrl": "gs://subtitlegen-output/rendered-1763667079532.mp4",
    // extract the filename from the gcs url
    const filename = outputVideoUrl.split('/').pop();
    const gcsUrl = `https://storage.googleapis.com/subtitlegen-output/${filename}`;

    // Show downloading toast
    const downloadingToast = toast.loading('Downloading video...');

    try {
      const signedUrl = await getsignedUrl(gcsUrl);

      // Use axios instead of fetch to handle the download
      const response = await axios({
        url: signedUrl,
        method: 'GET',
        responseType: 'blob',
        withCredentials: false // Disable sending credentials to avoid CORS preflight
      });

      // Create blob from response
      const blob = new Blob([response.data], { type: 'video/mp4' });

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `capsAI-video-${videoName || 'untitled'}.mp4`);

      // Append to document, click, and cleanup
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success('Video downloaded successfully!', { id: downloadingToast });
    } catch (error) {
      console.error('Error downloading video:', error);
      toast.error('Failed to download video. Please try again.', { id: downloadingToast });
    }
  };



  // 🔽 Auto-download logic when project is rendered
  useEffect(() => {
    // Only run if this project matches the renderingProjectId
    if (!renderingProjectId || renderingProjectId !== projectid) {
      return;
    }

    // Check if this project is already rendered
    if (status === "rendered" && outputVideoUrl) {
      // Trigger auto-download immediately
      toast.success("Video is ready! Downloading now...");
      handledownloadVideo(outputVideoUrl);

      // Clear renderingProjectId to prevent re-triggering
      setRenderingProjectId(null);
    }
  }, [renderingProjectId, projectid, status, outputVideoUrl]);

  // 🔽 Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        (!dropdownContentRef.current || !dropdownContentRef.current.contains(event.target))
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="w-full   sm:w-[188px] bg-[#F7F7F7] dark:bg-black overflow-visible">
      {showGeneratePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowGeneratePopup(false)}></div>
          <div className="relative z-50">
            <GeneratePopup onClose={() => setShowGeneratePopup(false)} />
          </div>
        </div>
      )}
      {Rename && (
        <div className="flex absolute inset-0 z-50 justify-center items-center w-full h-full">
          <div className="fixed inset-0 z-40 w-full h-full bg-black bg-opacity-50"></div>
          <div className="w-[346px]  rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
            <div className="flex flex-col gap-5 items-center">
              <div
                className="text-[24px] font-normal"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Rename Video
              </div>
              <input
                className="w-full border rounded-md p-2 bg-[#f0f0f0]"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <div className="flex gap-4 justify-between w-full">
                <button
                  className="px-4 py-2 w-full bg-white rounded-full border border-black"
                  onClick={() => setRename(!Rename)}
                >
                  Cancel
                </button>
                <button
                  onClick={handleRenameSubmit}
                  className="px-4 py-2 w-full text-white bg-black rounded-full border border-black"
                >
                  Rename
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative group w-full sm:w-[188px] h-[136px]">
        {/* {console.log("thumbnail url is : ", thumbnailUrl)} */}
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={videoName || `Video ${videoindex + 1}`}
            width={188}
            height={136}
            className="h-full w-full object-cover rounded-lg group-hover:opacity-80"
          />
        ) : (
          <video className="h-full w-full object-cover rounded-lg group-hover:opacity-80">
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
        {status === "processing" && (
          <div
            className="absolute inset-0 z-10 bg-black bg-opacity-50 mb-4 flex items-end justify-center rounded-lg cursor-pointer"
            onClick={() => setShowGeneratePopup(true)}
          >
            <Processing isLoading={true} />
          </div>
        )}
        {/* <div className="flex absolute inset-0 justify-center items-center opacity-0 group-hover:opacity-100">
          <button
            className="p-4 bg-white rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              hadleEditvideo(projectid);
            }}
          >
            {" "}
            <Image
              alt="edit icon"
              src={
                "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/editIcon.png"
              }
              width={24}
              height={24}
            />
          </button>
        </div> */}
      </div>

      <div className={`flex mt-[8px] flex-col relative`}>
        <div className="flex flex-row justify-between items-center">
          <div className="text-gray-800 dark:text-white text-[14px]">
            {videoName && videoName.length > 15 ? `${videoName.slice(0, 15)}...` : videoName}
          </div>
          <div className="inline-block relative text-left" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none p-1"
            >
              <MoreVertical className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>

            {isOpen && typeof document !== 'undefined' && createPortal(
              <div
                ref={dropdownContentRef}
                style={{
                  position: 'absolute',
                  top: `${dropdownPosition.top}px`,
                  left: `${dropdownPosition.left}px`,
                  zIndex: 9999
                }} 
                className="w-[170px] rounded-[16px] shadow-lg bg-white dark:bg-[#1D1C20] ring-1 ring-black ring-opacity-5"
              >
                <div className="p-[10px] flex flex-col gap-[6px]">
                  {/* <button
                    onClick={() => setRename(!Rename)}
                    className="flex items-center p-2 w-full text-sm text-gray-700 dark:text-[#9898A8] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={editicon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px] "
                    />
                    Rename
                  </button>
                  <div className="border-t border-gray-200" /> */}
                  <button
                    onClick={() => handledownloadVideo(outputVideoUrl)}
                    className="flex items-center p-2 w-full text-sm text-gray-700 dark:text-[#9898A8] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={downloadicon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px] "
                    />
                    Download
                  </button>
                  <div className="border-t border-gray-200" />
                  <button
                    onClick={deleteVideo}
                    className="flex items-center p-2 w-full text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-[#FFFFFF14] rounded"
                  >
                    <Image
                      src={deleteicon}
                      alt="dot icon"
                      className="ml-1 mr-2 h-[18px] w-[18px]"
                    />
                    Delete
                  </button>
                </div>
              </div>,
              document.body
            )}
          </div>
        </div>
        <div className="text-gray-600 dark:text-[#9898A8] text-sm text-[12px]">
          {createdAt}
        </div>
      </div>
    </div>
  );
};

export default ProjectContainer;
