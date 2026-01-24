"use client";
import React, {
  useCallback,
  useEffect,
  useState,
  useRef,
  useContext,
} from "react";
import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-dynamic";
import { useTheme } from "../../context/ThemeContext";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { app } from "../../utils/firebaseConfig";
import serachIcon from "./icons/search-icon.svg";
import filterIcons from "./icons/filter-icons.svg";
import Lottie from "lottie-react";
import animationData from "../../assets/exportanimation.json";
import GeneratePopup from "./generatePopup";
import Skeleton from "@mui/material/Skeleton";
import ProjectContainer from "./projectcontainer";
import Loader from "../upload-video/popups/Loader";
const auth = getAuth(app);
const db = getFirestore(app);
import { usePathname } from "next/navigation";
import ComingSoonPopup from "./commingsoonPopup";
import axios from "axios";
import { convertGcsToSignedUrl } from "@/utils/gcsUrlConverter";
import LoginPopup from "./LoginPopup";

const HIDE_NAVBAR_ROUTES = [
  "/onboarding",
  "/onboarding/projects",
  "/onboarding/pricing",
];

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const Project = ({ }) => {
  const { theme } = useTheme();
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [showGeneratePopup, setShowGeneratePopup] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [isLoadingEditVideo, setIsLoadingEditVideo] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [projectStatus, setProjectStatus] = useState(null);
  const [videos, setVideos] = useState([]);
  const [videoData, setVideoData] = useState(null);
  const [userData, setUserData] = useState(null);
  const [magicData, setMagicData] = useState(null);
  const user = auth.currentUser;
  const {
    loggedIn,
    setVideoData: setGlobalVideoData,
    renderingProjectId,
  } = useAppContext();
  const pathname = usePathname();
  const router = useRouter();
  const [showcommingsoonPopup, setShowcommingsoonPopup] = useState(false);
  const hideBar = HIDE_NAVBAR_ROUTES.includes(pathname);
  const prevVideosRef = useRef([]);

  // Get auth token from Firebase user
  const getAuthToken = async () => {
    if (user) {
      try {
        return await user.getIdToken();
      } catch (error) {
        console.error("Error getting auth token:", error);
        return null;
      }
    }
    return null;
  };

  // Fetch user data from Firestore
  const fetchUserData = async () => {
    if (!user?.uid) return null;

    try {
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        setUserData(data);
        return data;
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
    return null;
  };

  // Fetch magic-clip data from Firestore
  const fetchMagicData = async () => {
    if (!user?.uid) return null;

    try {
      const q = query(
        collection(db, "magi-clips"),
        where("uid", "==", user.uid),
      );

      const querySnap = await getDocs(q);

      if (querySnap.empty) {
        console.log("No magic-clips document found for this user");
        return null;
      }

      const docData = querySnap.docs[0].data();
      setMagicData(docData);

      console.log("Magic-clips data:", docData);
      return docData;

    } catch (err) {
      console.log("Error fetching magic clips:", err);
      return null;
    }
  };

  function gsToStorageUrl(gsUrl) {
    if (!gsUrl.startsWith("gs://")) return gsUrl;

    return gsUrl.replace("gs://", "https://storage.googleapis.com/");
  }

  const handleEditvideo = useCallback(
    async (videoId) => {
      try {
        setIsLoadingEditVideo(true);
        setLoadingProgress(0);

        const progressInterval = setInterval(() => {
          setLoadingProgress((prev) =>
            prev >= 90 ? 90 : prev + Math.random() * 10,
          );
        }, 300);

        const token = await getAuthToken();
        if (!token) {
          clearInterval(progressInterval);
          setIsLoadingEditVideo(false);
          return;
        }

        /* 1️⃣ READ PROJECT FROM FIRESTORE */
        const projectRef = doc(db, "projects", videoId);
        const snap = await getDoc(projectRef);

        if (!snap.exists()) {
          throw new Error("Project not found");
        }

        const project = snap.data();
        if (project.type == "magiclip") {
          const q = query(
            collection(db, "magi-clips"),
            where("projectid", "==", videoId)
          );

          try {
            console.log("My Search ID is:", videoId);
            const querySnapshot = await getDocs(q);
              console.log("QuerySnapdata-",querySnapshot);

            if (!querySnapshot.empty) {
              let clipsArray = [];

              // Log the documents found
          querySnapshot.forEach((doc) => {
      const data = doc.data();
      
      // Check if clips array exists
      if (data.clips && Array.isArray(data.clips)) {
        console.log("Full Clips Array:", data.clips);

        // 2. Extract ONLY the videoUrl from each clip object
        const videoUrls = data.clips.map((clip) => clip.videoUrl);
        
        console.log("Downloadable URLs:", videoUrls);
      }
    });

              console.log("Extracted Clips Array:", clipsArray);

              // Convert URLs
              const clipsWithUrls = await Promise.all(
                clipsArray.map(async (clip) => {
                  const rawVideoUrl = clip.videoUrl;
                  if (rawVideoUrl) {
                    try {
                      const videoDownloadUrl = await convertGcsToSignedUrl(rawVideoUrl);
                      console.log("Generated Signed URL:", videoDownloadUrl);
                      return { ...clip, videoDownloadUrl };
                    } catch (err) {
                      console.error("Error signing URL:", err);
                      return clip;
                    }
                  }
                  return clip;
                })
              );

              console.log("Final Clips with Signed URLs:", clipsWithUrls);

              // Prepare data for the editor
              const magicClipData = {
                clips: clipsWithUrls,
                projectId: videoId,
                type: "magiclip"
              };

              setGlobalVideoData(magicClipData);

              clearInterval(progressInterval);
              setIsLoadingEditVideo(false);

              // router.push("/smart-clips-edit-video");

            } else {
              console.log("No magic clips found.");
              clearInterval(progressInterval);
              setIsLoadingEditVideo(false);
            }
          } catch (error) {
            console.error("Error fetching magic clips:", error);
            clearInterval(progressInterval);
            setIsLoadingEditVideo(false);
          }
        } else {
          const { rawVideoUrl, srtUrl, language, wordCount, key } = project;

          if (!rawVideoUrl || !srtUrl) {
            throw new Error("Missing video or srt");
          }

          /* 2️⃣ BUILD download-video URLs (ONE URL PER CALL) */
          const videoDownloadUrl = await convertGcsToSignedUrl(rawVideoUrl);

          clearInterval(progressInterval);
          setLoadingProgress(100);

          /* 4️⃣ BUILD videoDataToSet — EXACT SAME SHAPE */
          const videoDataToSet = {
            inputFile: videoDownloadUrl, // ✅ SAME ROLE
            inputFileExport: videoDownloadUrl, // ✅ SAME ROLE
            textPosition: "Bottom center",
            transcription: null, // ⛔ already done
            raw: null,
            srt: srtUrl, // ✅ REAL SRT
            projectId: videoId,
            lang: language ?? "en",
            key: key ?? null,
            isOneword: wordCount === 1 ? "true" : "false",
          };

          setVideoData(videoDataToSet);
          setGlobalVideoData(videoDataToSet);

          setTimeout(() => {
            setIsLoadingEditVideo(false);
            router.push("/edit-video");
          }, 500);
        }
      } catch (error) {
        console.error("❌ handleEditVideo failed:", error);
        setIsLoadingEditVideo(false);
      }
    },
    [router, setGlobalVideoData, user],
  );

  const updateVideoName = async (videoId, newName) => {
    try {
      const token = await getAuthToken();

      if (!token || !videoId) {
        throw new Error("Authentication token or video ID is missing");
      }

      // Update project name via API
      const response = await fetch(`${API_BASE_URL}/projects/${videoId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          title: newName,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update project name: ${response.status}`);
      }

      // Update local state
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video.id === videoId ? { ...video, name: newName } : video,
        ),
      );

      return true;
    } catch (error) {
      console.error("Error updating video name:", error);
      return false;
    }
  };

  const deleteVideo = useCallback(
    async (videoId) => {
      // console.log("deleteVideo called with videoId: ", videoId);
      try {
        const token = await getAuthToken();

        if (!token) {
          throw new Error("No authentication token available");
        }

        // Delete project via API
        const response = await fetch(`${API_BASE_URL}/api/project/${videoId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to delete project: ${response.status}`);
        }

        // Update local state
        setVideos((prevVideos) =>
          prevVideos.filter((video) => video.id !== videoId),
        );
      } catch (error) {
        console.error("Error deleting video: ", error);
      }
    },
    [user],
  );

  useEffect(() => {
    // console.log("useEffect called ......")
    const fetchVideos = async () => {
      // console.log("Fetching videos for user:", user ? user.uid : "No user");
      try {
        const token = await getAuthToken();

        if (!token) {
          console.error("No authentication token available");
          setShowSkeleton(false);
          return;
        }

        // Fetch user data first
        const currentUserData = await fetchUserData();
        // Fetch magic clips data
        const magic = await fetchMagicData();
        console.log("Fetched magic data:", magic);

        // Fetch projects from new API
        const response = await fetch(`${API_BASE_URL}/api/projects?limit=50`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch projects: ${response.status}`);
        }

        const data = await response.json();
        // console.log("data is : " , data);

        if (data.success && data.projects) {
          // Transform API response to match existing video structure
          const videosList = data.projects.map((project) => ({
            id: project.id,
            videoUrl: project.rawVideoUrl,
            name: project.title || project.originalFilename || "Untitled",
            createdAt: (() => {
              const d = new Date(project.createdAt);
              if (!project.createdAt || isNaN(d.getTime())) {
                return {
                  seconds: Math.floor(Date.now() / 1000),
                  nanoseconds: 0,
                };
              }
              return {
                seconds: Math.floor(d.getTime() / 1000),
                nanoseconds: 0,
              };
            })(),
            duration: project.duration,
            status: project.status,
            width: project.width,
            height: project.height,
            fps: project.fps,
            outputVideoUrl: project.outputVideoUrl,
            thumbnailUrl: project.thumbnailUrl,
          }));

          // Sort by creation date (newest first)
          const sortedVideosList = videosList.sort(
            (a, b) => b.createdAt.seconds - a.createdAt.seconds,
          );

          // Filter based on user type
          const now = Date.now() / 1000; // Current time in seconds
          const isPremium =
            currentUserData?.usertype === "premium" ||
            currentUserData?.usertype === "paid";
          // console.log("User type:", currentUserData?.usertype, "isPremium:", isPremium);
          const hourLimit = isPremium ? 48 : 24;
          const timeLimit = hourLimit * 60 * 60; // Convert to seconds

          const filteredVideos = sortedVideosList.filter((video) => {
            const createdAtSeconds = video.createdAt.seconds;
            const timeDiff = now - createdAtSeconds;
            return timeDiff <= timeLimit;
          });

          setVideos(filteredVideos);
          // console.log("Videos fetched: ", filteredVideos);
        }
      } catch (error) {
        console.error("Error fetching videos: ", error);
      } finally {
        setShowSkeleton(false);
      }
    };

    const timer = setTimeout(() => {
      fetchVideos();
    }, 2000);

    return () => clearTimeout(timer);
  }, [user]);

  // Polling for processing videos
  useEffect(() => {
    // Check if there are any processing videos
    const hasProcessingVideos = videos.some(
      (video) => video.status === "processing",
    );

    if (!hasProcessingVideos) {
      return; // No need to poll if no videos are processing
    }

    // Poll every 5 seconds
    const pollInterval = setInterval(async () => {
      try {
        const token = await getAuthToken();

        if (!token) return;

        const response = await fetch(`${API_BASE_URL}/api/projects?limit=50`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            accept: "application/json",
          },
        });

        if (!response.ok) return;

        const data = await response.json();

        if (data.success && data.projects) {
          const videosList = data.projects.map((project) => ({
            id: project.id,
            videoUrl: project.rawVideoUrl,
            name: project.title || project.originalFilename || "Untitled",
            createdAt: {
              seconds: Math.floor(new Date(project.createdAt).getTime() / 1000),
              nanoseconds: 0,
            },
            duration: project.duration,
            status: project.status,
            width: project.width,
            height: project.height,
            fps: project.fps,
            outputVideoUrl: project.outputVideoUrl,
            thumbnailUrl: project.thumbnailUrl,
          }));

          const sortedVideosList = videosList.sort(
            (a, b) => b.createdAt.seconds - a.createdAt.seconds,
          );

          // Filter based on user type (same logic as initial fetch)
          const now = Date.now() / 1000;
          const isPremium =
            userData?.usertype === "premium" || userData?.usertype === "paid";
          const hourLimit = isPremium ? 48 : 24;
          const timeLimit = hourLimit * 60 * 60;

          const filteredVideos = sortedVideosList.filter((video) => {
            const createdAtSeconds = video.createdAt.seconds;
            const timeDiff = now - createdAtSeconds;
            return timeDiff <= timeLimit;
          });

          setVideos(filteredVideos);

          // Check if renderingProjectId exists and if that project just became "rendered"
          if (renderingProjectId) {
            const renderingProject = filteredVideos.find(
              (v) => v.id === renderingProjectId,
            );
            const prevRenderingProject = prevVideosRef.current.find(
              (v) => v.id === renderingProjectId,
            );

            // If project status changed from "processing" to "rendered"
            if (
              renderingProject &&
              renderingProject.status === "rendered" &&
              prevRenderingProject?.status === "processing"
            ) {
              // The status change will trigger auto-download in ProjectContainer
              console.log("Project rendered, auto-download will trigger");
            }
          }

          // Update ref for next comparison
          prevVideosRef.current = filteredVideos;
        }
      } catch (error) {
        console.error("Error polling videos: ", error);
      }
    }, 15000); // Poll every 10 seconds

    return () => clearInterval(pollInterval);
  }, [videos, user, userData]);

  // Add useRef for popup container
  const popupRef = useRef(null);
  const generatePopupRef = useRef(null);

  // Add useEffect for click outside handler for coming soon popup
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowcommingsoonPopup(false);
      }
    };

    if (showcommingsoonPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showcommingsoonPopup]);

  // Add useEffect for click outside handler for generate popup
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        generatePopupRef.current &&
        !generatePopupRef.current.contains(event.target)
      ) {
        setShowGeneratePopup(false);
      }
    };

    if (showGeneratePopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showGeneratePopup]);

  const renderSearchBar = () => (
    <div className="flex justify-between items-center min-w-[280px] w-full dark:bg-[#262729]">
      <div className="flex items-center justify-between w-full gap-2 sm:justify-between">
        <div className="flex w-full gap-2">
          <input
            className="w-full h-[44px] bg-[#FFFFFF] dark:bg-[#29292B] border-2 border-[#D4D4D4] text-gray-700 py-2 px-6 rounded-lg focus:border-[#D4D4D4] focus:outline-none"
            placeholder="Search by name"
            style={
              theme === "dark"
                ? {
                  border: "1px solid",
                  borderImageSource:
                    "linear-gradient(180deg, #343236 0%, #38343F 100%)",
                }
                : { border: "1px solid #D4D4D4" }
            }
          />
          <div
            className="rounded-lg bg-white justify-center items-center dark:bg-[#29292B] p-[6px]"
            style={
              theme === "dark"
                ? { boxShadow: "-13px 8px 18px 0px #FFFFFF29 inset" }
                : {}
            }
          >
            <Image
              className="w-10 h-full p-1 md:w-8"
              src={serachIcon}
              alt="search"
              style={theme === "dark" ? { filter: "invert(1)" } : {}}
            />
          </div>
          <div
            className="rounded-lg bg-white dark:bg-[#29292B] p-[6px]"
            style={
              theme === "dark"
                ? { boxShadow: "-13px  8px 18px 0px #FFFFFF29 inset" }
                : {}
            }
          >
            <Image
              className="w-10 h-full p-1 md:w-8"
              src={filterIcons}
              alt="filter"
              style={theme === "dark" ? { filter: "invert(1)" } : {}}
            />
          </div>
        </div>
        <Link className="hidden ml-20 w-fit h-fit md:flex" href="/upload-video">
          <div
            className="flex w-[313px] h-[51px] justify-center items-center py-4 px-12 rounded-full"
            style={
              theme === "dark"
                ? {
                  background: "#FFFFFF08",
                  boxShadow: "-2px 2px 20px 0px #FFFFFFEB inset",
                  border: "1px solid #373739",
                }
                : {
                  background: "#1F1F1F",
                  boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                }
            }
          >
            <div>
              <Lottie
                options={{
                  loop: true,
                  autoplay: true,
                  animationData: animationData,
                  rendererSettings: {
                    preserveAspectRatio: "xMidYMid slice",
                  },
                }}
                height={24}
                width={24}
              />
            </div>
            <h1 className="ml-2 text-white">Upload New video</h1>
          </div>
        </Link>
      </div>
    </div>
  );

  const renderVideoGrid = () => (
    <div className="w-full space-y-8">
      <div>
        <h2 className="mb-2 text-xl font-semibold text-left">Latest Edits</h2>

        <div
          className="max-h-[600px] overflow-y-auto overflow-x-visible pr-2 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent"
          style={{ overflowClipMargin: "200px" }}
        >
          <div className="grid grid-cols-2 gap-7 md:grid-cols-5 md:gap-12 h-full bg-[#F7F7F7] dark:bg-black">
            {showSkeleton ? (
              renderSkeletons(5)
            ) : videos.length === 0 ? (
              <div className="w-[165px] h-[169px]">
                <div className="w-full h-full rounded-lg" />
              </div>
            ) : (
              renderVideos(videos)
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSmartclips = () => {
    <div className="w-full space-y-8">
      <div>
        <h2 className="mb-4 text-xl font-semibold text-left">Latest Edits</h2>
        <div className="grid h-full grid-cols-2 gap-4 md:grid-cols-5 md:gap-12">
          {showSkeleton ? renderSkeletons(5) : renderVideos(videos)}
        </div>
      </div>
    </div>;
  };

  const renderVideos = (videoList) =>
    videoList.map((video, index) => (
      <ProjectContainer
        key={video.id}
        videoUrl={video.videoUrl}
        thumbnailUrl={video.thumbnailUrl || "/thumbnail.webp"}
        createdAt={formatDate(video.createdAt)}
        projectid={video.id}
        hadleEditvideo={handleEditvideo}
        deleteVideo={() => deleteVideo(video.id)}
        videoindex={index}
        status={video.status}
        downloadVideo={() => downloadVideo(video.id)}
        updateVideoName={updateVideoName}
        outputVideoUrl={video.outputVideoUrl}
        videoName={video.name || "video"}
      />
    ));

  const renderSkeletons = (count) =>
    [...Array(count)].map((_, index) => (
      <div key={index} className="w-[165px] h-[169px]">
        <Skeleton
          className="w-full h-full rounded-lg"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
                : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
          }}
        />
      </div>
    ));

  const renderMobileUploadButton = () => (
    <>
      <div className="fixed bottom-0 left-0 w-full h-20 md:hidden">
        <div
          style={{
            opacity: "32%",
            content: '""',
            position: "absolute",
            top: "-10px",
            left: "-10px",
            right: "-10px",
            bottom: "-10px",
            background:
              "linear-gradient(90deg, rgba(255, 205, 131, 0.65) 24.07%, rgba(0, 255, 209, 0.66) 46.29%, #A9A4FF 96.44%)",
            borderRadius: "12px",
            filter: "blur(4px)",
          }}
        />
      </div>
    </>
  );

  return (
    <>
      <div className="w-full h-full relative">
        {isLoadingEditVideo && (
          <Loader isCounting={true} count={loadingProgress} />
        )}
        {showcommingsoonPopup && (
          <div ref={popupRef}>
            <ComingSoonPopup
              showcommingsoonPopup={showcommingsoonPopup}
              setShowcommingsoonPopup={setShowcommingsoonPopup}
            />
          </div>
        )}
        {showLoginPopup && (
          <LoginPopup onClose={() => setShowLoginPopup(false)} />
        )}
        {showGeneratePopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black bg-opacity-50"></div>
            <div ref={generatePopupRef} className="relative z-50">
              <GeneratePopup onClose={() => setShowGeneratePopup(false)} />
            </div>
          </div>
        )}
        <div className=" flex flex-col md:items-start items-center md:justify-start w-full h-full bg-[#F7F7F7] dark:bg-black md:p-0 ">
          <div className="flex flex-col md:items-start w-full items-start min-h-full md:pt-5 mt-[16px] md:mt-0 md:px-11">
            {/* {renderDragDropArea()} */}
            {/* {renderSearchBar()} */}
            {/* {rendermagicLink()} */}
            <div className="p-4 mt-[10px]  w-full space-y-4">
              <h1 className="font-bold text-[20px]">Lets start...</h1>
              <div className="flex flex-col md:flex-row justify-between items-center my-[10px] md:my-[20px] gap-10">
                <div
                  className="flex items-center justify-between border bg-white w-full h-[120px] rounded-[10px] overflow-hidden dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] cursor-pointer"
                  onClick={() => {
                    if (loggedIn) {
                      router.push("/upload-video");
                    } else {
                      setShowLoginPopup(true);
                    }
                  }}
                >
                  <div className="flex flex-col px-5 md:px-10">
                    <div className="md:text-[20px] text-[16px] font-bold">
                      Generate Subtitles
                    </div>
                    <div className="md:text-[16px] text-[14px] text-[#6B6B6B]">
                      Add subtitle in few seconds of time
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-end h-full">
                    <Image
                      src="https://cdn.capsai.co/images/Cluster 2.png"
                      alt="generate-subtitle"
                      width={110}
                      height={110}
                      className="md:w-[110px] md:h-[110px]  w-[90px] h-[90px] object-cover rounded-tl-[16px] rounded-br-[9px]"
                    />
                  </div>
                </div>
                <Link
                  className="flex border  items-center justify-between relative bg-white w-full h-[120px] rounded-[10px] dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                  href="/smart-clips"
                >
                  <div className="flex flex-col px-5 md:px-10">
                    <div className="md:text-[20px] text-[16px] font-bold">
                      Smart Clips
                    </div>
                    <div className="md:text-[16px] text-[14px] text-[#6B6B6B]">
                      Extract highlights from a longer video
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-end h-full">
                    <Image
                      src="https://cdn.capsai.co/images/cluster2.png"
                      alt="generate-subtitle"
                      width={110}
                      height={110}
                      className="md:w-[110px] md:h-[110px] w-[90px] h-[90px] object-cover"
                    />
                  </div>
                </Link>
              </div>
              {!hideBar && renderVideoGrid()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Project;

function formatDate(timestamp) {
  const date = new Date(
    timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000,
  );
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear().toString().slice(-2);
  return `${day}/${month}/${year}`;
}
