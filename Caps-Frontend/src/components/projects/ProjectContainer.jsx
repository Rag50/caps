"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import Skeleton from "@mui/material/Skeleton";
import Lottie from "lottie-react";
import axios from "axios";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  deleteDoc,
} from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { signOut as nextAuthSignOut } from "next-auth/react";
import { useTheme } from "next-themes";
import toast from "react-hot-toast";
import Button from "../common/Button";
import CustomToast from "../editVideo/common/toast";
import SuccessToast from "../editVideo/common/donetoast";
import Project from "./Projects";
import useUserData from "@/hooks/useUserData";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { app } from "../../utils/firebaseConfig";
import animationData from "../../assets/exportanimation.json";
import { useRouter } from "next/navigation";
import { useVideoContext } from "../../context/videoContext";
import videoIcon from "../../assets/video/video-icon-black.png";
import videoIconDark from "../../components/upload-video/video-icon-dark.svg";
import serachIcon from "./search-icon.svg";
import filterIcons from "./filter-icons.svg";
import logoDark from "../../assets/logo-dark.svg";
import logo from "../../assets/logo.svg";
import arrow from "../../assets/icon/logoutArrow.png";
import iIcon from "../../assets/icon/iIcon.png";
import timeIcon from "../../assets/Vector.png";

const db = getFirestore(app);
const auth = getAuth(app);

const menuItems = [
  {
    icon: "https://cdn.capsai.co/folderIcon.png",
    label: "My Videos",
    href: "/projects",
  },
  {
    icon: "https://cdn.capsai.co/fuelMinIcon.png",
    label: "Fuel Mins",
    href: "/pricing",
  },
  {
    icon: "https://cdn.capsai.co/helpIcon.png",
    label: "Help",
    href: "/feedback",
  },
];

export default function ProjectContainer() {
  const { theme } = useTheme();
  const [videos, setVideos] = useState([]);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  // const [VideoData, setVideoData] = useState(null);
  const isMobile = useIsMobile();
  const user = auth.currentUser;
  const { userData, loading, error } = useUserData(user?.uid);
  const router = useRouter();
  const { setVideoData } = useVideoContext();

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

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    console.log("Dropped files:", files);
  }, []);

  const handleClickLogoutBtn = useCallback((event) => {
    setOpen((prev) => !prev);
    setAnchor(event.currentTarget);
  }, []);
  const handleMouseLeave = useCallback(() => {
    setOpen(false); // Close the dropdown menu
    setAnchor(null); // Reset the anchor element
  }, []);
  
  const handleLogout = useCallback(async () => {
    try {
      // Sign out from both Firebase and NextAuth simultaneously
      await Promise.all([
        signOut(auth),
        nextAuthSignOut({ redirect: false })
      ]);
      
      // Clear any session storage
      sessionStorage.removeItem("redirected");
      
      // Force redirect to home page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      // Fallback: still redirect even if there's an error
      window.location.href = "/";
    }
  }, []);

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

  const downloadVideo = useCallback(
    async (videoId) => {
      console.log(videoId);
      try {
        const userRef = doc(db, "users", user.uid);
        const videoDocRef = doc(userRef, "videos", videoId);
        const videoDoc = await getDoc(videoDocRef);

        if (videoDoc.exists()) {
          // setVideoData(videoDoc.data());
          console.log("Video not found", videoDoc.data());
          const loadingToastId = toast.custom(<CustomToast />, {
            duration: Infinity,
          });
          try {
            // console.log("Captions:", captions);
            // console.log("Transcriptions:", transcriptions);

            const captionsToSend = videoDoc.data().transcriptions;
            const font = videoDoc.data().fontadded;
            const srtUrl = videoDoc.data().srt;
            let inputVideo = videoDoc.data().videoUrl;
            const uid = user?.uid;
            const save = "false";
            const isOneword = "false";
            const response = await axios.post(
              //`${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}change-style`,
              `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style-remotion`,
              {
                inputVideo,
                Fontsize,
                srtUrl,
                font,
                color: selectedfontcolor,
                xPosition,
                yPosition,
                userData,
                uid,
                save,
                keyS3,
                transcriptions: captionsToSend,
                isOneword,
              }
            );

            let vid = response.data.videoUrl;

            console.log(" setShowWelcome(true)", showWelcome);
            let playvid = vid.replace(
              "http://localhost:3000",
              "https://capsaicoop.shop"
            );
            inputVideo = playvid;
            await downloadMp4FileFromUrl(inputVideo);
            toast.dismiss(loadingToastId);
            toast.custom(<SuccessToast />);

            // if (userdata.videomins <= 1) {
            //   sendCreditsRefuleemail(userData.name, userData.email);
            // }
          } catch (error) {
            console.error("Error customizing subtitles: ", error);
            // setShowWelcome(false);
            // const loadingToastId = toast.custom(<CustomToast />, {
            //   id: loadingToastId,
            // });
            // alert("Failed to customize subtitles");
          } finally {
            // setShowWelcome(false);
            toast.dismiss(loadingToastId);
          }
        } else {
          console.log("Video not found");
        }
      } catch (err) {
        console.error("Error fetching video data: ", err);
        console.log("Failed to fetch video data");
      }
    },
    [user]
  );
  const downloadMp4FileFromUrl = async (url) => {
    try {
      const response = await fetch(url);
      const mp4Data = await response.arrayBuffer();
      const file = new Blob([mp4Data], { type: "video/mp4" });

      const element = document.createElement("a");
      element.href = URL.createObjectURL(file);
      element.download = "video-" + Date.now() + ".mp4";

      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error("Error downloading the MP4 file:", error);
      setShowWelcome(false);
    }
  };

  const renderSidebar = () => (
    <div className="hidden md:block">
      <div className="flex flex-col gap-7 h-[100vh] bg-white dark:bg-[#29292B] dark:border-[#29292B] justify-between p-5 pl-7 sm:pl-15">
        <div className="">
          <div className="flex items-center justify-between text-black">
            <Link href="/" className="">
              <Image
                width={120}
                height={60}
                src={theme === "dark" ? logoDark : logo}
                alt="Logo"
              />
            </Link>
          </div>
          <div className="flex flex-col mt-[64px]">
            <ul className="">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="flex items-center p-4 hover:text-black hover:font-bold rounded-[8px] gap-4 text-gray-700 hover:bg-[#F5F5F5] dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    {item.icon && (
                      <Image
                        src={item.icon}
                        alt="Item Icon"
                        width={24} // Replace with your desired width
                        height={24} // Replace with your desired height
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {renderUserInfo()}
      </div>
    </div>
  );

  const renderUserInfo = () => (
    <div
      className="w-[252px] mt-[50px] p-5 rounded-lg flex flex-col gap-0"
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="flex flex-col items-start justify-center h-full gap-4">
        {userData && (
          <div
            className={`font-bold font-anton px-2 py-1 text-[14px] rounded-full ${
              userData.usertype === "free"
                ? "text-[#3FB81B] bg-[#E8FFE7]"
                : "bg-[#FFFFFF] text-[#A043E4]"
            }`}
          >
            {userData.usertype === "free" ? "Free" : "Premium"}
          </div>
        )}
        <div className="w-full">
          <div>
            <span className="font-semibold mr-2 text-stone-800 dark:text-[#EDEDED]">
              {userData?.videomins ?? 5}
            </span>
            <span className="text-stone-600 dark:text-[#EDEDED]">
              mins remaining
            </span>
          </div>
          {renderProgressBar()}
        </div>
        <div className="w-full">
          <div>
            <span className="font-semibold mr-2 text-stone-800 dark:text-[#EDEDED]">
              {userData?.magicmins ?? 0}
            </span>
            <span className="text-stone-600 dark:text-[#EDEDED]">
              magic mins remaining
            </span>
          </div>
          {renderMagicProgressBar()}
        </div>
        {renderUserTypeInfo()}
      </div>
    </div>
  );

  const renderProgressBar = () => (
    <div className="w-full bg-[#C9E3CB] rounded-full h-2 mt-2">
      <div
        className={`h-2 rounded-full ${
          userData?.usertype === "free"
            ? userData?.videomins <= 2
              ? "bg-red-500"
              : "bg-[#2E7D32]"
            : getBackgroundColor(userData?.videomins)
        }`}
        style={{
          width: `${
            userData?.usertype === "free"
              ? getBackgroundColor(userData?.videomins)
              : getDynamicWidth(userData?.videomins)
          }%`,
        }}
      />
    </div>
  );

  const renderMagicProgressBar = () => (
    <div className="w-full bg-[#E3D4F4] rounded-full h-2 mt-2">
      <div
        className={`h-2 rounded-full ${
          userData?.magicmins <= 10
            ? "bg-red-500"
            : "bg-[#9333EA]"
        }`}
        style={{
          width: `${getMagicMinsDynamicWidth(userData?.magicmins)}%`,
        }}
      />
    </div>
  );

  const renderUserTypeInfo = () =>
    userData?.usertype === "free" ? (
      <div className="bg-[#FFFFFF] p-3 flex gap-2 item-center justify-center w-full rounded-lg dark:bg-black">
        <Image src={iIcon} className="w-[20px] h-[20px] mt-2" alt="Info Icon" />
        <span className="text-[#007BFF] flex gap-1 font-semibold text-[14px]">
          Never run out of mins switch to Premium
        </span>
      </div>
    ) : (
      <div className="bg-[#FFFFFF] p-3 item-center dark:bg-black justify-center flex gap-2 text-[14px] text-center font-bold   w-full rounded-lg">
        <Image
          src={timeIcon}
          className="w-[20px] h-[20px] mt-1"
          alt="Time Icon"
        />
        {/* <span className="text-[#9898A8] mt-1">valid till</span>{" "}
        <span className="text-[#007BFF]  mt-1">{userData?.validity ?? 10}</span> */}
        <span className="text-[#9898A8] mt-1">Increse Limit</span>
      </div>
    );

  const renderHeader = () => (
    <div className="hidden w-full md:block">
      <div className="flex flex-row justify-between w-full py-4 bg-white px-11 item-center">
        <h1 className="text-[20px] font-[#000000] text-center item-center p-1">
          Hello {userData ? userData.name : "User"}👋🏼,
        </h1>
        <div
          onMouseEnter={handleClickLogoutBtn}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex items-center border rounded-[24px] p-[6px]">
            {userData ? (
              <div className="px-1">
                <Image
                  width={25}
                  height={25}
                  src={userData.image}
                  alt="User"
                  className="object-cover rounded-full"
                />
              </div>
            ) : (
              <div className="px-2 py-1 font-semibold text-white rounded-full">
                <h1>C</h1>
              </div>
            )}
            <IoIosArrowDown
              className="text-stone-600"
              onClick={handleClickLogoutBtn}
            />
          </div>
          <BasePopup
            id={open ? "simple-popup" : undefined}
            open={open}
            anchor={anchor}
            placement="bottom-start"
          >
            <div className="items-center shadow-lg rounded-[12px] bg-white dark:bg-[#29292B] p-5 w-60">
              {/* <div className="border-b border-b-[#F4F4F4] py-1">
              {userData?.usertype === "premium" && (
                <div className="bg-[#F4F4F4] p-2 mt-1 rounded-full w-full">
                  <span className="text-[#9898A8]">valid till</span>{" "}
                  <span className="text-[#007BFF]">
                    {userData ? userData.validity : 10}
                  </span>
                </div>
              )}
            </div> */}
              <Link
                href="/"
                className="flex justify-center gap-3 p-3 border rounded-full item-center border-stone-300 text-stone-700 dark:text-stone-400"
                onClick={handleLogout}
              >
                <p>Logout</p>
                <Image src={arrow} alt="logout" className="w-4 h-4 mt-[5px]" />
              </Link>
            </div>
          </BasePopup>
        </div>
      </div>
    </div>
  );

  const renderDragDropArea = () => (
    <div
      className={`hidden md:block bg-white rounded-3xl border-2 border-dotted border-gray-300 w-full items-center mb-8 ${
        isDragging ? "bg-blue-50 border-blue" : ""}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center py-4 text-center">
        <div className="flex mt-4 font-semibold leading-6 text-gray-800 dark:text-white">
          <label htmlFor="video-upload">
            <div className="flex items-center justify-center">
              <Image
                src={theme === "dark" ? videoIconDark : videoIcon}
                className="w-8 h-8"
                alt="video"
              />
            </div>
            <p className="mt-1 text-[16px]">
              Drag and drop video or{" "}
              <span className="text-[#0A7BFF]">browse</span>
            </p>
          </label>
        </div>
        <p className="text-[14px] mt-1 text-gray-600 dark:text-[#9898A8]">
          9:16 & MP4,MOV formats accepted
        </p>
      </div>
    </div>
  );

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
        <h2 className="mb-4 text-xl font-semibold text-left">Latest Edits</h2>
        <div className="grid h-full grid-cols-2 gap-4 md:grid-cols-5 md:gap-12">
          {showSkeleton ? renderSkeletons(5) : renderVideos(videos)}
        </div>
      </div>
    </div>
  );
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

  const renderVideos = (videoList) =>
    videoList.map((video, index) => (
      <Project
        key={video.id}
        videoUrl={video.videoUrl}
        thumbnailUrl={video.thumbnailUrl}
        createdAt={formatDate(video.createdAt)}
        projectid={video.id}
        hadleEditvideo={() => hadleEditvideo(video.id)}
        deleteVideo={() => deleteVideo(video.id)}
        videoindex={index}
        downloadVideo={() => downloadVideo(video.id)}
      />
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
      <div className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-4 bg-white md:hidden dark:bg-black h-17">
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
            <h1 className="ml-2 text-white">Upload New video</h1>
          </div>
        </Link>
      </div>
    </>
  );

  return (
    <div className="flex flex-row md:items-start md:justify-start justify-center md:bg-[#F7F7F7]">
      {renderSidebar()}
      <div className="bg-[#F0F0F0] p-[1px] h-[100vh]" />
      <div className="flex flex-col items-center w-full h-full p-2 md:items-start md:justify-start md:p-0">
        {renderHeader()}
        <div className="hidden md:flex bg-[#F0F0F0] p-[1px] w-full" />
        <div className="flex flex-col md:items-start w-full items-start min-h-full md:pt-11 mt-[16px] md:mt-0 md:px-11">
          {/* {renderDragDropArea()} */}
          {renderSearchBar()}
          <div className="mt-[20px]">
            {/* <h1 className="font-semibold pt-[20px]">Latest Edits</h1> */}
            {renderVideoGrid()}
          </div>
        </div>
        {renderMobileUploadButton()}
        {/* <div className="h-[230px]"></div> */}
      </div>
    </div>
  );
}

function formatDate(timestamp) {
  const date = new Date(
    timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
  );
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear().toString().slice(-2);
  return `${day}/${month}/${year}`;
}

function getBackgroundColor(videomins) {
  const width = getDynamicWidth(videomins);
  if (width < 30) return "bg-red-500";
  return "bg-[#2E7D32]";
}

function getDynamicWidth(videomins) {
  const maxMins = 10;
  if (videomins === undefined || videomins <= 0) return 0;
  const cappedMins = Math.min(videomins, maxMins);
  return (cappedMins / maxMins) * 100;
}

function getMagicMinsDynamicWidth(magicmins) {
  const maxMagicMins = 60;
  if (magicmins === undefined || magicmins <= 0) return 0;
  const cappedMins = Math.min(magicmins, maxMagicMins);
  return (cappedMins / maxMagicMins) * 100;
}
