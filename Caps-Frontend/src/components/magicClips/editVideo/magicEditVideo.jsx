"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { ArrowLeft, Download, Play, Pause, MoreVertical, X } from "lucide-react";
import Image from "next/image";
import Editor from "../../editVideo/editor";
import AppNavBar from "@/components/appnavbar";
import axios from "axios";
import Loader from "@/components/upload-video/popups/Loader";
import srtParser2 from "srt-parser-2";
import toast from "react-hot-toast";
import PricingPlan from "../../pricing/PricingPlan";
import planData from "../../../data/planData";
import { AnimatePresence, motion } from "framer-motion";

// Helper to convert SRT time (HH:MM:SS,ms) to seconds (float)
const parseSrtTimeToSeconds = (time) => {
  if (!time || typeof time !== "string") return 0;
  try {
    const parts = time.split(":");
    if (parts.length !== 3) return 0;
    const [hh, mm, ssMs] = parts;
    const [ss, ms] = (ssMs || "0,0").split(",");
    const hours = parseInt(hh || 0, 10);
    const minutes = parseInt(mm || 0, 10);
    const seconds = parseInt(ss || 0, 10);
    const millis = parseInt(ms || 0, 10);
    return hours * 3600 + minutes * 60 + seconds + millis / 1000;
  } catch (e) {
    console.error("Error parsing SRT time:", time, e);
    return 0;
  }
};

const downloadVideo = async (signedUrl) => {
  try {
    const response = await axios({
      url: signedUrl,
      method: "GET",
      responseType: "blob",
      withCredentials: false,
    });

    const blob = new Blob([response.data], { type: "video/mp4" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `capsAI-clip-${Date.now()}.mp4`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
    toast.success("Download started!");
  } catch (error) {
    console.error("Error downloading video:", error);
    toast.error("Failed to download video.");
  }
};

const MagicEditVideo = () => {
  const router = useRouter();
  const { videoData, user, setRenderingProjectId } = useAppContext();
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [viewMode, setViewMode] = useState("preview"); // 'preview' or 'edit'
  const [isPlaying, setIsPlaying] = useState(false);

  // UI States for Export
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isExportDropdownOpen, setIsExportDropdownOpen] = useState(false);
  const [isReviewPopupOpen, setIsReviewPopupOpen] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadedThumbnails, setLoadedThumbnails] = useState({});
  const exportButtonRef = useRef(null);

  useEffect(() => {
    // If videoData has no clips, it means the context was lost (e.g. hard page reload).
    // Do NOT redirect if navigating here via router.push — videoData will be populated.
    if (!videoData?.clips?.length) {
      router.push('/workspace/projects');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const LoadingSpinner = ({
    size = "h-12 w-12",
    blur = "backdrop-blur-sm",
    bg = "bg-black/50",
  }) => (
    <div className={`absolute inset-0 z-10 flex items-center justify-center ${bg} ${blur}`}>
      <div className={`relative ${size}`}>
        <div className="absolute inset-0 rounded-full border-[3px] border-white/20" />
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-white animate-spin" />
      </div>
    </div>
  );

  // timeline state's
  const [progress, setProgress] = useState(0);
  const [progressTime, setProgressTime] = useState(0); // For timer display
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  // State for subtitle generation
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressCount, setProgressCount] = useState(0);

  // State for mobile/desktop refs
  const mobileVideoRef = useRef(null);
  const desktopVideoRef = useRef(null);
  const mobileProgressBarRef = useRef(null);
  const desktopProgressBarRef = useRef(null);

  useEffect(() => {
    console.log("MagicEditVideo received videoData:", videoData);

    // Simulate initial data fetching/mounting time to ensure skeleton shows even if context is technically populated but clips haven't fully rendered
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1500); // 1.5 seconds loading state

    return () => clearTimeout(timer);
  }, [videoData]);

  // Constants for progress simulation
  useEffect(() => {
    let interval;
    if (isProcessing) {
      setProgressCount(1);
      interval = setInterval(() => {
        setProgressCount((prev) => {
          if (prev >= 90) {
            return prev;
          }
          return prev + 1;
        });
      }, 500); // Slower increment to match potential 30-60s wait
    } else {
      setProgressCount(0);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  const clips = videoData?.clips?.length > 0 ? videoData.clips : [];
  const currentClip = clips[currentClipIndex];

  // Helper to get active refs based on screen size
  const getActiveRefs = () => {
    // Check if we are on mobile (sm breakpoint is usually 640px)
    const isMobile = window.innerWidth < 640;
    return {
      video: isMobile ? mobileVideoRef.current : desktopVideoRef.current,
      progressBar: isMobile ? mobileProgressBarRef.current : desktopProgressBarRef.current
    };
  };

  // Drag logic
  const updateProgress = useCallback(
    (clientX) => {
      // Determine which progress bar was interacted with based on event target would be ideal,
      let activeProgressBar = mobileProgressBarRef.current;
      let activeVideo = mobileVideoRef.current;

      // If desktop view is visible (window width >= 640px), use desktop refs
      if (typeof window !== 'undefined' && window.innerWidth >= 640) {
        activeProgressBar = desktopProgressBarRef.current;
        activeVideo = desktopVideoRef.current;
      }

      if (activeProgressBar && activeVideo && duration > 0) {
        const rect = activeProgressBar.getBoundingClientRect();
        const offsetX = clientX - rect.left;

        // Calculate percentage (0 to 1)
        const newProgressRatio = Math.min(Math.max(offsetX / rect.width, 0), 1);

        // Calculate new time
        const newTime = newProgressRatio * duration;

        // Apply to video immediately
        activeVideo.currentTime = newTime;

        // Update UI state
        setProgress(newProgressRatio * 100);
        setProgressTime(newTime);
      }
    },
    [duration],
  );

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateProgress(e.clientX);
  };

  const handleTouchStart = (e) => {
    setIsTouching(true);
    updateProgress(e.touches[0].clientX);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (isDragging) {
        e.preventDefault();
        updateProgress(e.clientX);
      }
    },
    [isDragging, updateProgress],
  );

  const handleTouchMove = useCallback(
    (e) => {
      if (isTouching) {
        e.preventDefault();
        updateProgress(e.touches[0].clientX);
      }
    },
    [isTouching, updateProgress],
  );

  const handleMouseUp = () => setIsDragging(false);
  const handleTouchEnd = () => setIsTouching(false);

  // Attach global event listeners when dragging starts
  useEffect(() => {
    if (isDragging || isTouching) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleTouchEnd);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, isTouching, handleMouseMove, handleTouchMove]);

  // Video events
  const handleTimeUpdate = (e) => {
    // Use e.target to get the specific video element triggering the update
    const videoElement = e.target;

    // Only update state from video playback if user is NOT dragging
    if (videoElement && !isDragging && !isTouching) {
      const current = videoElement.currentTime;
      const vidDuration = videoElement.duration;

      setProgressTime(current);

      if (!isNaN(vidDuration) && vidDuration !== Infinity) {
        setDuration(vidDuration);
        const progressPercent = (current / vidDuration) * 100;
        setProgress(progressPercent);
      }
    }
  };

  const handleLoadedMetadata = (e) => {
    const videoElement = e.target;
    if (videoElement) {
      const vidDuration = videoElement.duration;
      if (!isNaN(vidDuration) && vidDuration !== Infinity) {
        setDuration(vidDuration);
      }
    }
  };

  const togglePlay = () => {
    let activeVideo = mobileVideoRef.current;
    if (typeof window !== 'undefined' && window.innerWidth >= 640) {
      activeVideo = desktopVideoRef.current;
    }

    if (activeVideo) {
      if (isPlaying) {
        activeVideo.pause();
      } else {
        activeVideo.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const enterEditMode = () => setViewMode("edit");

  const handleBack = () => {
    if (viewMode === "edit") {
      setViewMode("preview");
    } else {
      router.back();
    }
  };

  const formatTime = (timeInSeconds) => {
    if (!timeInSeconds) return "0.0";
    return timeInSeconds.toFixed(1);
  };

  const openReviewPopup = () => {
    setIsExportDropdownOpen(false);
    setIsReviewPopupOpen(true);
  };

  const handleReviewRedirect = () => {
    router.push("/workspace/help");
  };

  const handleExportAndOpenReview = () => {
    openReviewPopup();
    void handleDirectExport({ redirectToProjects: false });
  };

  // Direct Export Logic
  const handleDirectExport = async ({ redirectToProjects = true } = {}) => {
    if (!currentClip?.url) return;

    // No Subtitles - Just download the raw video
    if (!currentClip.srt) {
      toast("Downloading clip...", { icon: '⬇️' });
      await downloadVideo(currentClip.url);
      return;
    }

    // Has Subtitles - Process and Burn
    if (!user) {
      toast.error("Please login to export");
      return;
    }

    try {
      const toastId = toast.loading("Starting export process...");

      // Parse Subtitles
      const parser = new srtParser2();
      const parsedSubtitles = parser.fromSrt(currentClip.srt);

      // Convert to backend format
      const captionsToSend = parsedSubtitles.map((caption, idx) => {
        const start = parseSrtTimeToSeconds(caption.startTime);
        const end = parseSrtTimeToSeconds(caption.endTime);
        return {
          id: idx + 1,
          startTime: start,
          endTime: end,
          text: caption.text,
          words: [] // Simplified for magic clips default export
        };
      });

      // Prepare Payload with Default "Ice" Style
      const token = await user.getIdToken();
      const formData = new FormData();
      const urlWithoutParams = currentClip.url.split("?")[0];
      const filename = urlWithoutParams.split("/").pop();

      formData.append("gcsPath", filename);
      formData.append("subtitles", JSON.stringify(captionsToSend));
      formData.append("stylePreset", "ice");
      formData.append("projectId", currentClip.projectId || videoData.projectId);

      // Default "Ice" Style Object (Hardcoded for simplicity/reliability in preview export)
      const defaultIceStyle = {
        position: "80%", // integer 80
        primaryColor: "#00FFFF",
        backgroundColor: "transparent",
        fontFamily: "Anton",
        fontSize: 100,
        textShadow: "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
      };
      formData.append("style", JSON.stringify(defaultIceStyle));

      // Call API
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/change-style-remotion`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Export started! Check 'Projects' for progress.", { id: toastId });

      // Update context & redirect
      if (setRenderingProjectId) {
        setRenderingProjectId(currentClip.projectId || videoData.projectId);
      }
      if (redirectToProjects) {
        router.push("/workspace/projects");
      }

    } catch (error) {
      toast.error("Export failed. Please try again.");
    }
  };

  const handleExportAllAndOpenReview = async () => {

    setIsExportDropdownOpen(false);

    if (!clips || clips.length === 0) {
      toast.error("No clips to export.");
      return;
    }

    toast("Starting export for all clips...", { icon: '⏳' });
    const originalClipIndex = currentClipIndex;

    // Loop through all clips and trigger export for each
    for (let i = 0; i < clips.length; i++) {
      const clip = clips[i];
      if (!clip?.url) continue;

      if (!clip.srt) {
        toast(`Downloading clip ${i + 1}...`, { icon: '⬇️' });
        await downloadVideo(clip.url);
        continue;
      }

      if (!user) {
        toast.error("Please login to export subtitles");
        return;
      }

      try {
        const parser = new srtParser2();
        const parsedSubtitles = parser.fromSrt(clip.srt);

        const captionsToSend = parsedSubtitles.map((caption, idx) => {
          const start = parseSrtTimeToSeconds(caption.startTime);
          const end = parseSrtTimeToSeconds(caption.endTime);
          return {
            id: idx + 1,
            startTime: start,
            endTime: end,
            text: caption.text,
            words: []
          };
        });

        const token = await user.getIdToken();
        const formData = new FormData();
        const urlWithoutParams = clip.url.split("?")[0];
        const filename = urlWithoutParams.split("/").pop();

        formData.append("gcsPath", filename);
        formData.append("subtitles", JSON.stringify(captionsToSend));
        formData.append("stylePreset", "ice");
        formData.append("projectId", clip.projectId || videoData.projectId);

        const defaultIceStyle = {
          position: "80%",
          primaryColor: "#00FFFF",
          backgroundColor: "transparent",
          fontFamily: "Anton",
          fontSize: 100,
          textShadow: "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
        };
        formData.append("style", JSON.stringify(defaultIceStyle));

        await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/change-style-remotion`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        toast.success(`Clip ${i + 1} export started!`);
      } catch (error) {
        console.error(`Export failed for clip ${i + 1}:`, error);
        toast.error(`Export failed for clip ${i + 1}.`);
      }
    }

    openReviewPopup();
  };

  // Subtitle Generation Logic
  const generateSubtitleForClip = async () => {
    if (!currentClip?.url) return;

    try {
      setIsProcessing(true);

      // Fetch the video blob from the URL
      const response = await fetch(currentClip.url);
      const blob = await response.blob();
      const file = new File([blob], "clip.mp4", { type: "video/mp4" });

      // Get ID Token
      let idToken = null;
      if (user && user.getIdToken) {
        idToken = await user.getIdToken();
      }

      // Fetch Language from API if missing in videoData
      let language = videoData?.lang || videoData?.language;
      if (!language || language === "en") {
        try {
          const projectsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/projects?limit=50`, {
            method: "GET",
            headers: {
              ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
              accept: "application/json",
            },
          });

          if (projectsResponse.ok) {
            const projectsData = await projectsResponse.json();
            const projects = projectsData.projects || [];

            // Logic: Search for a clip with matching videoUrl or rawVideoUrl
            const matchedProject = projects.find(p =>
              p.clips?.some(c => c.videoUrl === currentClip.url || c.videoUrl === currentClip.videoUrl)
            );

            language = matchedProject.language;
          }
        } catch (err) {
          console.error("Error fetching projects for language:", err);
        }
      }

      language = language

      // Prepare Form Data for Init
      const initFormData = new FormData();
      initFormData.append("originalFilename", file.name);
      initFormData.append("language", language);
      initFormData.append("WordLimit", "true"); // Default to One Word
      initFormData.append("WordLayout", "Clean layout");
      initFormData.append("word_count", "1");

      if (user?.uid) {
        initFormData.append("uid", user.uid);
      }

      // Thumbnail
      try {
        // Need to import extractThumbnailFromFile
        const { extractThumbnailFromFile } = await import("../../../utils/videoThumbnail");
        const thumbnailData = await extractThumbnailFromFile(file, 1);
        initFormData.append("thumbnail", thumbnailData.blob, "thumbnail.jpg");
      } catch (e) {
        console.warn("Thumbnail generation failed, proceeding without it", e);
      }

      // Call process-video-init
      const initResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video-init`,
        initFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        }
      );

      const initPayload = initResponse?.data?.data ?? initResponse?.data;
      const uploadUrl = initPayload?.uploadUrl;
      const newProjectId = initPayload?.projectId;

      if (!uploadUrl || !newProjectId) throw new Error("Init failed");

      // Upload Video
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": "video/*" },
      });

      // Transcribe
      const transcribeFormData = new FormData();
      transcribeFormData.append("projectId", newProjectId);

      const transcribeResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/process-video-transcribe`,
        transcribeFormData,
        {
          headers: {
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        }
      );

      const payload = transcribeResponse?.data?.data ?? transcribeResponse?.data;

      // Update Global Video Data & Current Clip
      const updatedClip = {
        ...currentClip,
        srt: payload?.srt,
        transcription: payload?.transcription,
        raw: payload?.rawData ?? payload?.raw,
        projectId: payload?.projectId ?? newProjectId
      };

      // Helper to update context
      const updatedClips = [...(videoData.clips || [])];
      updatedClips[currentClipIndex] = updatedClip;

      const updatedVideoData = {
        ...videoData,
        clips: updatedClips,
      };

      setIsProcessing(false);
      videoData.clips[currentClipIndex] = updatedClip;

      enterEditMode();

    } catch (error) {
      console.error("Subtitle generation failed:", error);
      setIsProcessing(false);
      alert("Failed to generate subtitles. Please try again.");
    }
  };

  if (isInitialLoading || (!videoData && !clips.length)) {
    return (
      <div className="flex h-screen w-full bg-black sm:bg-[#F7F7F7] overflow-hidden flex-col items-center">
        {/* Navbar Placeholder for Desktop */}
        <div className="hidden sm:block w-full h-[64px] bg-white border-b border-gray-200 animate-pulse"></div>

        {/* Mobile Navbar Placeholder */}
        <div className="sm:hidden w-full h-[64px] flex justify-between items-center px-4 animate-pulse">
          <div className="w-20 h-8 bg-gray-800 rounded-full"></div>
          <div className="w-24 h-8 bg-gray-800 rounded-lg"></div>
        </div>

        {/* Desktop Header Placeholder */}
        <div className="hidden sm:flex justify-between items-center w-full max-w-5xl px-10 py-6 animate-pulse mt-4">
          <div className="w-24 h-10 bg-gray-200 rounded-full"></div>
          <div className="w-28 h-10 bg-gray-200 rounded-xl"></div>
        </div>

        {/* Video Player Skeleton */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto gap-4 sm:-mt-6">
          <div className="relative w-full sm:w-auto sm:h-[55vh] aspect-[9/16] bg-gray-800 sm:bg-gray-200 rounded-2xl overflow-hidden animate-pulse shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent sm:from-gray-300"></div>
          </div>

          {/* Thumbnails Skeleton */}
          <div className="mt-6 flex gap-3 px-4 w-full sm:justify-center overflow-x-auto">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex flex-col items-center gap-2 animate-pulse">
                <div className="w-[70px] h-[68px] sm:w-14 sm:h-14 bg-gray-800 sm:bg-gray-200 rounded-xl"></div>
                <div className="hidden sm:block w-10 h-2 bg-gray-200 rounded-full"></div>
              </div>
            ))}
          </div>

          {/* Desktop Controls Skeleton */}
          <div className="hidden sm:flex w-full max-w-3xl h-24 bg-white rounded-2xl shadow-sm border border-gray-100 mt-4 p-4 animate-pulse flex-col justify-between">
            <div className="w-full h-2 bg-gray-100 rounded-full"></div>
            <div className="flex justify-between items-center">
              <div className="w-32 h-10 bg-gray-100 rounded-lg"></div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-4 bg-gray-100 rounded"></div>
                <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
                <div className="w-8 h-4 bg-gray-100 rounded"></div>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Edit mode view
  if (viewMode === "edit") {
    const editorData = {
      inputFile: currentClip.url,
      inputFileExport: currentClip.url,
      srt: currentClip.srt,
      textPosition: "Clean layout",
      transcriptions: currentClip.transcription,
      raw: currentClip.raw,
      key: null,
      isOneword: "false",
    };

    return (
      <div className="h-screen w-full bg-black sm:bg-white flex flex-col">
        <div className="flex items-center justify-between p-4 sm:bg-white z-50">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-black/40 text-white sm:text-black sm:bg-gray-200 px-4 py-2 rounded-full"
          >
            <ArrowLeft size={16} /> Back
          </button>
        </div>
        <div className="-mt-3 sm:mt-0 sm:-translate-y-0.5 h-full">
          <Editor
            inputVideo={editorData.inputFile}
            videourl={editorData.inputFileExport}
            {...editorData}
          />
        </div>
      </div>
    );
  }

  // Video preview mode
  return (
    <>
      {isProcessing && <Loader isCounting={true} count={progressCount} />}
      <div className="flex h-screen w-full bg-black sm:bg-gray-200 overflow-hidden sm:overflow-y-auto">
        <div className="bg-black sm:bg-gray-200 h-screen overflow-hidden sm:overflow-y-auto w-full flex flex-col relative ">
          {/* Navbar */}
          <div className="hidden sm:block">
            <AppNavBar />
          </div>
          {/* Top Bar (Mobile) */}
          <div className="flex justify-between items-center p-4 z-50 absolute top-0 w-full sm:hidden">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 bg-black/40 mix-blend-difference text-white px-4 py-2 rounded-lg text-[16px] font-bold transition"
            >
              <ArrowLeft size={18} /> back
            </button>
            <div className="relative" ref={exportButtonRef}>
              <button
                onClick={() => {
                  setIsExportDropdownOpen(prev => !prev);
                }}
                className="flex items-center gap-2 bg-black/40 mix-blend-difference text-white px-4 py-2 rounded-lg text-[16px] font-bold transition"
              >
                <Download size={16} /> Export
              </button>
              {/* Dropdown Mobile */}
              {isExportDropdownOpen && (
                <div className="absolute right-0 top-12 mb-2 w-[208px] bg-white border text-[14px] items-center rounded-lg shadow-lg z-50 p-2">
                  <div className="flex flex-col gap-[10px] text-center">
                    <div
                      className="border border-[#007BFF] px-[10px] py-[10px] text-[#007BFF] rounded-[6px] cursor-pointer hover:bg-blue-50"
                      onClick={() => {
                        handleExportAndOpenReview();
                      }}
                    >
                      Single Export
                    </div>
                    <div
                      className="bg-[#2CC46D] px-[10px] py-[10px] text-white rounded-[6px] cursor-pointer hover:bg-[#25A55F]"
                      onClick={() => {
                        handleExportAllAndOpenReview();
                      }}
                    >
                      Export all clips
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Video Area */}
          <div className="flex-1 flex items-center justify-center sm:hidden">
            <div className="fixed h-full w-full max-h-[calc(100vh-90px)] bg-black overflow-hidden">
              <video
                ref={mobileVideoRef}
                src={currentClip.url}
                className="absolute inset-0 w-full h-full object-cover p-4"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onCanPlay={() => setLoadedThumbnails((prev) => ({ ...prev, [currentClipIndex]: true }))}
                onClick={togglePlay}
                playsInline
              />

              {!loadedThumbnails[currentClipIndex] && <LoadingSpinner />}

              {/* Timer Overlay */}
              <div className="absolute bottom-5 z-50 w-full px-4 flex items-center justify-center">
                <div className="flex items-center justify-center -translate-y-2 gap-1 text-lg font-mono font-bold drop-shadow-md text-white">
                  {/* Using state 'progressTime' for smooth updates */}
                  {formatTime(progressTime)}{" "}
                  <span
                    onClick={togglePlay}
                    className="mx-1 text-2xl cursor-pointer select-none"
                  >
                    {isPlaying ? <Pause /> : <Play />}
                  </span>{" "}
                  {formatTime(duration)}
                </div>

                <button
                  onClick={generateSubtitleForClip}
                  disabled={isProcessing}
                  className="absolute bottom-0 right-4 flex items-center gap-2 bg-[#FFFFFF33]/10 backdrop-blur-md border border-white/20 px-[0.6rem] py-2 rounded-lg text-[14px] hover:bg-[#FFFFFF55] transition text-white disabled:opacity-50"
                >
                  Add subtitle
                </button>
              </div>
            </div>
          </div>

          {/* Desktop view */}
          <div className="hidden sm:flex flex-1 flex-col bg-[#F7F7F7] w-full h-screen relative font-sans">

            {/* Header */}
            <div className="flex justify-between items-center p-10 -mt-6 w-full z-10">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition text-gray-700"
              >
                <ArrowLeft size={16} /> Back
              </button>

              {/* Export Button Desktop */}
              <div className="relative" ref={exportButtonRef}>
                <button
                  onClick={() => {
                    setIsExportDropdownOpen(true);
                  }}
                  className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-800 transition shadow-lg"
                >
                  <Download size={16} /> Export
                </button>
                {/* Dropdown Desktop */}
                {isExportDropdownOpen && (
                  <div className="absolute right-0 top-14 mb-2 w-[220px] bg-white border border-gray-100 text-[14px] items-center rounded-xl shadow-xl p-2 transform origin-top-right transition-all">
                    <div className="flex flex-col gap-1 text-center">
                      <div
                        className="px-4 py-3 text-blue-600 rounded-lg cursor-pointer hover:bg-blue-100 bg-gray-100 font-medium transition-colors"
                        onClick={() => {
                          handleExportAndOpenReview();
                        }}
                      >
                        Single Export
                      </div>
                      <div
                        className="bg-green-400 px-4 py-3 text-white rounded-lg cursor-pointer hover:bg-green-600 font-bold shadow-md transition-colors"
                        onClick={() => {
                          handleExportAllAndOpenReview();
                        }}
                      >
                        Export all clips
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Video / Controls */}
            <div className="flex-1 flex flex-col items-center justify-start w-full max-w-5xl mx-auto gap-4 overflow-y-auto pb-4 -mt-14">

              {/* Video Player */}
              <div className="relative h-[55vh] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl bg-black">
                <video
                  ref={desktopVideoRef}
                  src={currentClip.url}
                  className="w-full h-full object-cover"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onCanPlay={() => setLoadedThumbnails((prev) => ({ ...prev, [currentClipIndex]: true }))}
                  onClick={togglePlay}
                  playsInline
                />
                {!loadedThumbnails[currentClipIndex] && (
                  <LoadingSpinner size="h-12 w-12" blur="backdrop-blur-md" />
                )}
              </div>

              {/* Clips Strip */}
              <div className="flex items-center gap-3 p-2 w-full justify-center">
                {clips.map((clip, index) => (
                  <div
                    key={clip.id || index}
                    onClick={() => {
                      setCurrentClipIndex(index);
                      setIsPlaying(false);
                      setProgress(0);
                      setProgressTime(0);
                    }}
                    className={`relative group cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${index === currentClipIndex ? "scale-105" : "opacity-70 hover:opacity-100"
                      }`}
                  >
                    <div className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all relative ${index === currentClipIndex ? "border-black shadow-lg" : "border-transparent"}`}>
                      {clip.thumbnail ? (
                        <Image
                          src={clip.thumbnail}
                          alt={`Clip ${index + 1}`}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <video
                            src={clip.url}
                            className={`w-full h-full object-cover transition-opacity duration-300 ${loadedThumbnails[index] ? 'opacity-100' : 'opacity-0'}`}
                            muted
                            playsInline
                            onCanPlay={() => setLoadedThumbnails((prev) => ({ ...prev, [index]: true }))}
                          />
                          {!loadedThumbnails[index] && (
                            <LoadingSpinner size="h-5 w-5" blur="" bg="bg-gray-900" color="border-white" />
                          )}
                        </>
                      )}
                    </div>
                    <span className={`text-[10px] font-bold ${index === currentClipIndex ? "text-black" : "text-gray-400"}`}>
                      Clip {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Control Card */}
              <div className="bg-white w-full max-w-3xl rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-4">
                {/* Progress Bar */}
                <div className="w-full relative h-2 bg-gray-100 rounded-full cursor-pointer group"
                  ref={desktopProgressBarRef}
                  onMouseDown={handleMouseDown}
                >
                  <div className="absolute left-0 top-0 h-full bg-black rounded-full" style={{ width: `${progress}%` }}></div>
                  <div className="absolute w-4 h-4 bg-black rounded-full top-1/2 -translate-y-1/2 shadow-md transform scale-0 group-hover:scale-100 transition-transform" style={{ left: `${progress}%` }}></div>
                </div>

                {/* Controls Row */}
                <div className="flex items-center justify-between w-full">

                  {/* Add Subtitles */}
                  <button
                    onClick={generateSubtitleForClip}
                    disabled={isProcessing}
                    className="bg-black text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    Add Subtiles
                  </button>

                  {/* Timer & Play */}
                  <div className="flex items-center -translate-x-10 gap-2 text-sm font-medium text-gray-500">
                    <span className="font-semibold">{formatTime(progressTime)}</span>
                    <button onClick={togglePlay} className="text-black hover:scale-110 transition-transform">
                      {isPlaying ? (
                        <Pause fill="currentColor" size={20} />
                      ) : (
                        <Play fill="currentColor" size={20} />
                      )}
                    </button>
                    <span className="font-semibold">{formatTime(duration)}</span>
                  </div>

                  {/* Right: Icon */}
                  <button className="p-2 hover:bg-gray-100 rounded-full transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Popup for Pricing */}
          {isPopupOpen && (
            <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-black/50 ">
              <div className="relative w-[100vw] overflow-visible rounded-2xl sm:w-[65%] sm:p-8 bg-white dark:bg-black dark:border-2 dark:border-gray-700">
                <div className="flex justify-between gap-8 w-full">
                  <div className="hidden text-black dark:text-white sm:block">
                    <h1
                      className="text-2xl font-black"
                      style={{ fontFamily: "Gilroy, sans-serif" }}
                    >
                      Say goodbye to watermarks - <br /> upgrade now.
                    </h1>
                    <p
                      className="mt-8 font-thin text-md"
                      style={{ fontFamily: "Gilroy, sans-serif" }}
                    >
                      Export high-quality videos without any branding.
                    </p>
                    <Image
                      src="https://cdn.capsai.co/pay.png"
                      alt="AI"
                      width={500}
                      height={900}
                      className="mt-12"
                    />
                  </div>
                  <PricingPlan
                    plandata={planData}
                    onClose={() => setIsPopupOpen(false)}
                  />
                </div>
              </div>
            </div>
          )}

          <AnimatePresence>
            {isReviewPopupOpen && (
              <motion.div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-black/25 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <motion.div
                  className="relative w-full max-w-[460px] rounded-3xl bg-white p-6 shadow-2xl"
                  initial={{ y: 72, opacity: 0, scale: 0.98 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 72, opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    onClick={() => setIsReviewPopupOpen(false)}
                    className="absolute right-4 top-4 rounded-full border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                    aria-label="Close review popup"
                  >
                    <X size={20} />
                  </button>
                  <div className="mb-5 flex items-center gap-4 pr-10">
                    <div className="relative h-16 w-16 shrink-0">
                      <Image
                        src="https://cdn.capsai.co/Review.svg"
                        alt="Rate us"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p className="text-2xl font-semibold leading-tight text-[#333333]">
                      Share your experience
                      <br />& rate us now!
                    </p>
                  </div>
                  <button
                    onClick={handleReviewRedirect}
                    className="w-full rounded-xl bg-black py-3 text-lg font-semibold text-white transition hover:bg-[#222222]"
                  >
                    Write a review
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Controls */}
          <div className="bg-transparent flex flex-col gap-3 w-full max-w-md mx-auto relative sm:hidden">
            {/* Progress bar */}
            <div className="w-[90%] mx-auto relative group translate-y-5">
              <div
                ref={mobileProgressBarRef}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                className="relative h-6 cursor-pointer flex items-center group touch-none"
              >
                {/* Track */}
                <div className="absolute w-full h-1 bg-gray-700 rounded-full" />

                {/* Progress Fill */}
                <div
                  className="absolute h-1 bg-white sm:bg-white rounded-full"
                  style={{ width: `${progress}%` }}
                />

                {/* Draggable Thumb */}
                <div
                  className="absolute w-4 h-4 bg-white border-gray-500 border-4 rounded-full shadow-sm transform -translate-x-1/2 transition-all duration-75 ease-out group-hover:scale-110"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>

            <div className="h-px w-full relative translate-y-[1.2rem] bg-gray-800"></div>

            {/* Clips Carousel */}
            <div className="flex gap-3 p-4 translate-y-2 overflow-x-auto scrollbar-hide">
              {clips.map((clip, index) => (
                <div
                  key={clip.id || index}
                  onClick={() => {
                    setCurrentClipIndex(index);
                    setIsPlaying(false);
                    setProgress(0);
                    setProgressTime(0);
                  }}
                  className={`relative min-w-[70px] h-[68px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${index === currentClipIndex
                    ? "border-white scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                >
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center overflow-hidden">
                    {clip.thumbnail ? (
                      <Image
                        src={clip.thumbnail}
                        alt="Thumbnail"
                        width={80}
                        height={78}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <video
                          src={clip.url}
                          className={`w-full h-full object-cover transition-opacity duration-300 ${loadedThumbnails[index] ? 'opacity-100' : 'opacity-0'}`}
                          muted
                          playsInline
                          onCanPlay={() => setLoadedThumbnails((prev) => ({ ...prev, [index]: true }))}
                        />
                        {!loadedThumbnails[index] && (
                          <LoadingSpinner size="h-5 w-5" blur="" bg="bg-gray-900" color="border-white" />
                        )}
                      </>
                    )}
                    <p className="absolute text-[10px] bg-black/60 text-white sm:text-gray-600 p-0.5 px-1.5 rounded-full top-0.5 right-0.5 tracking-wider">
                      Clips {index}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MagicEditVideo;
