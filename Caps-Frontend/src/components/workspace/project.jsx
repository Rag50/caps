"use client";
import React, { useCallback, useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
export const dynamic = 'force-dynamic';
import { useTheme } from "next-themes";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { app } from "../../utils/firebaseConfig";
import useUserData from "@/hooks/useUserData";
import serachIcon from "./icons/search-icon.svg";
import filterIcons from "./icons/filter-icons.svg";
import Lottie from "lottie-react";
import animationData from "../../assets/exportanimation.json";
import Skeleton from "@mui/material/Skeleton";
import ProjectContainer from "./projectcontainer";
const db = getFirestore(app);
const auth = getAuth(app);
import { usePathname } from "next/navigation";
import ComingSoonPopup from "./commingsoonPopup";
const HIDE_NAVBAR_ROUTES = [
  "/onboarding",
  "/onboarding/projects",
  "/onboarding/pricing",
];
const Project = ({}) => {
  const { theme } = useTheme();
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [videos, setVideos] = useState([]);
  const user = auth.currentUser;
   const pathname = usePathname();
  const { userData, loading, error } = useUserData(user?.uid);
  const router = useRouter();
  const [showcommingsoonPopup, setShowcommingsoonPopup] = useState(false);
  const hideBar = HIDE_NAVBAR_ROUTES.includes(pathname);

  const hadleEditvideo = useCallback(async (videoId) => {
    router.push("/edit-video");
    try {
      const user = auth.currentUser;

      if (user && videoId) {
        console.log(
          `Fetching video data for user: ${user.uid}, video ID: ${videoId}`
        );
        const videoDocRef = doc(db, "users", user.uid, "videos", videoId);

        // Fetch the document
        const docSnap = await getDoc(videoDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          // console.log("Fetched video data:", data); // Debugging log

          setVideoData({
            inputFile: data.videoUrl,
            transcription: data.transcriptions,
            raw: data.transcriptions,
            srt: data.srt,
            lang: data.lang,
            key: data.key,
            isOneword: "true",
          });
        } else {
          console.log("No such document!");
          // setError("No such document!");
          setVideoData(null);
        }
      }
    } catch (error) {
      console.error("Error fetching video:", error);
      // setError("Error fetching video.");
    }
  });
  const updateVideoName = async (videoId, newName) => {
    try {
      if (!user || !videoId) {
        throw new Error("User or video ID is missing");
      }

      const videoDocRef = doc(db, "users", user.uid, "videos", videoId);

      // First check if the document and name field exist
      const docSnap = await getDoc(videoDocRef);

      if (!docSnap.exists()) {
        throw new Error("Video document not found");
      }

      const videoData = docSnap.data();

      // Check if name field exists
      if (!videoData.hasOwnProperty("name")) {
        // Create name field if it doesn't exist
        await updateDoc(videoDocRef, {
          name: newName || `Video ${videoId.slice(0, 6)}`, // Default name if none provided
          updatedAt: serverTimestamp(),
        });
        console.log("Name field created successfully");
      } else {
        // Update existing name
        await updateDoc(videoDocRef, {
          name: newName,
          updatedAt: serverTimestamp(),
        });
        console.log("Name updated successfully");
      }

     // Update local state
      setVideos(prevVideos =>
        prevVideos.map(video =>
          video.id === videoId
            ? { ...video, name: newName || `Video ${videoId.slice(0, 6)}` }
            : video
        )
      );

      return true;
    } catch (error) {
      console.error("Error updating video name:", error);
      return false;
    }
  };
  const deleteVideo = useCallback(
    async (videoId) => {
      try {
        if (user) {
          const userRef = doc(db, "users", user.uid);
          const videoDocRef = doc(userRef, "videos", videoId);
          await deleteDoc(videoDocRef);
          setVideos((prevVideos) =>
            prevVideos.filter((video) => video.id !== videoId)
          );
        }
      } catch (error) {
        console.error("Error deleting video: ", error);
      }
    },
    [user]
  );

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        if (user) {
          const userRef = doc(db, "users", user.uid);
          const videosCollectionRef = collection(userRef, "videos");
          const videosSnapshot = await getDocs(videosCollectionRef);
          const videosList = videosSnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          const sortedVideosList = videosList.sort(
            (a, b) => b.createdAt.toDate() - a.createdAt.toDate()
          );
          setVideos(sortedVideosList);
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

  // Add useRef for popup container
  const popupRef = useRef(null);

  // Add useEffect for click outside handler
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

  const renderSearchBar = () => (
    <div className="flex justify-between items-center min-w-[280px] w-full">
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

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-12 h-full bg-[#F7F7F7]">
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
        createdAt={formatDate(video.createdAt)}
        projectid={video.id}
        hadleEditvideo={() => hadleEditvideo(video.id)}
        deleteVideo={() => deleteVideo(video.id)}
        videoindex={index}
        downloadVideo={() => downloadVideo(video.id)}
        updateVideoName={updateVideoName}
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
      {/* <div className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-4 bg-white md:hidden dark:bg-black h-17">
        <Link className="w-fit h-fit" href="/upload-video">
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
            <h1 className="ml-2 text-white">Upload New vsdsdsdideo</h1>
          </div>
        </Link>
      </div> */}
    </>
  );
  return (
    <>
      {showcommingsoonPopup && (
        <div ref={popupRef}>
          <ComingSoonPopup
            showcommingsoonPopup={showcommingsoonPopup}
            setShowcommingsoonPopup={setShowcommingsoonPopup}
          />
        </div>
      )}
      <div className="flex flex-col md:items-start items-center md:justify-start w-full h-full bg-[#F7F7F7] md:p-0 p-2">
        <div className="flex flex-col md:items-start w-full items-start min-h-full md:pt-5 mt-[16px] md:mt-0 md:px-11">
          {/* {renderDragDropArea()} */}
          {/* {renderSearchBar()} */}
          {/* {rendermagicLink()} */}
          <div className="mt-[10px] w-full space-y-4">
            <h1 className="font-bold text-[20px]">Lets...</h1>
            <div className="flex flex-col md:flex-row justify-between items-center my-[10px] md:my-[20px] gap-10">
              <Link
                className="flex items-center justify-between border bg-white w-full h-[120px] rounded-[10px] overflow-hidden "
                href= {!hideBar ? "/upload-video" : "/login"}
              >
                <div className="flex flex-col px-5 md:px-10">
                  <div className="md:text-[20px] text-[16px] font-bold">
                    Generate Subtitles
                  </div>
                  <div className="md:text-[16px] text-[14px] text-[#6B6B6B]">
                    Add subtitle in few seconds of time
                  </div>
                </div>
                <div className="flex flex-col items-end justify-end h-full ">
                  <Image
                    src="https://capsaistore.blob.core.windows.net/capsaiassets/images/Cluster 2.png"
                    alt="generate-subtitle"
                    width={110}
                    height={110}
                    className="md:w-[110px] md:h-[110px]  w-[90px] h-[90px] object-cover rounded-tl-[16px] rounded-br-[9px]"
                  />
                </div>
              </Link>
              <div
                className="flex border  items-center justify-between relative bg-white w-full h-[120px] rounded-[10px]"
                onClick={() => setShowcommingsoonPopup(true)}
              >
                <div className="flex flex-col px-5 md:px-10">
                  <div className="md:text-[20px] text-[16px] font-bold">
                    Smart Clips
                  </div>
                  <div className="md:text-[16px] text-[14px] text-[#6B6B6B]">
                    Extract highlights from a longer video
                  </div>
                </div>
                <div className="flex flex-col items-end justify-end h-full ">
                  <Image
                    src="https://capsaistore.blob.core.windows.net/capsaiassets/images/cluster2.png"
                    alt="generate-subtitle"
                    width={110}
                    height={110}
                    className="md:w-[110px] md:h-[110px] w-[90px] h-[90px] object-cover"
                  />
                </div>
              </div>

              {/* <div
                className="flex border  items-center justify-between relative bg-white w-full h-[120px] rounded-[10px]"
                onClick={() => router.push('/avatar')}
              >
                <div className="flex flex-col px-5 md:px-10">
                  <div className="md:text-[20px] text-[16px] font-bold">
                    Avatar Video
                  </div>
                  <div className="md:text-[16px] text-[14px] text-[#6B6B6B]">
                    Turn a script into a talking avatar video
                  </div>
                </div>
                <div className="flex flex-col items-end justify-end h-full ">
                  <Image
                    src="https://capsaistore.blob.core.windows.net/capsaiassets/images/cluster2.png"
                    alt="generate-subtitle"
                    width={110}
                    height={110}
                    className="md:w-[110px] md:h-[110px] w-[90px] h-[90px] object-cover"
                  />
                </div>
              </div> */}


            </div>
            { !hideBar && renderVideoGrid()}
          </div>
        </div>
        {/* {renderMobileUploadButton()} */}
      </div>
    </>
  );
};

export default Project;
function formatDate(timestamp) {
  const date = new Date(
    timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
  );
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear().toString().slice(-2);
  return `${day}/${month}/${year}`;
}
