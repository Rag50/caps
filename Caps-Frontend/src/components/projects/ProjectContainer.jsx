"use client";
import React, { useCallback, useEffect, useState } from "react";
import Button from "../common/Button";
import Image from "next/image";
import Link from "next/link";
import Projects from "./Projects";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import videoIcon from "../../assets/video/video-icon-black.png";
import deleteIcon from "../../assets/icon/deleteIcon.png";
import heroImg from "../../assets/home/heroImage1.png";
import UseInput from "@/hooks/search";
import serachIcon from "./search-icon.svg";
import filterIcons from "./filter-icons.svg";
import imagebg from "../../assets/imagebg.png";
import { Settings } from "@mui/icons-material";
import settingIcon from "../../assets/SettingsButton.png";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { sidebarContext } from "@/app/layout";
import CustomToast from "../editVideo/common/toast";
import SuccessToast from "../editVideo/common/donetoast";
import toast from "react-hot-toast";
import axios from "axios";
import timeIcon from "../../assets/Vector.png";
import iIcon from "../../assets/icon/iIcon.png";
import { IoIosArrowDown } from "react-icons/io";
import videoIconDark from "../../components/upload-video/video-icon-dark.svg";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  deleteDoc,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import Project from "./Projects";
import Skeleton from "@mui/material/Skeleton";
import folderIcon from "../../assets/FolderIcon.png";
import useUserData from "@/hooks/useUserData";
import { useTheme } from "next-themes";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import logoDark from "../../assets/logo-dark.svg";
import logo from "../../assets/logo.svg";
import arrow from "../../assets/icon/logoutArrow.png";
const db = getFirestore(app);
const auth = getAuth(app);

const ProjectContainer = () => {
  const { theme } = useTheme();
  const [videos, setVideos] = useState([]);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [videoData, setVideoData] = useState(null);
  const isMobile = useIsMobile();
  // const [loading, setLoading] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);
  // const [underCons, setunderCons] = useState(true);
  const [Fontsize, setFontsize] = useState(isMobile ? 24 : 30);
  const [color, setColor] = useState("#FFFFFF");
  const user = auth.currentUser;
  const { userData, loading, error } = useUserData(user?.uid);
  console.log("userData type", userData);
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
          const sortedVideosList = videosList.sort((a, b) => {
            return b.createdAt.toDate() - a.createdAt.toDate();
          });
          setVideos(sortedVideosList);
          console.log("Rendering skeleton: try ", showSkeleton);
        }
      } catch (error) {
        console.error("Error fetching videos: ", error);
        console.log("Rendering skeleton: catc", showSkeleton);
      } finally {
        console.log("Rendering skeleton: final", showSkeleton);
      }
    };

    // Show skeleton loader for 2 seconds before starting API call
    const timer = setTimeout(() => {
      setShowSkeleton(false);
      fetchVideos();
    }, 2000);

    // Clear the timer if the component is unmounted
    return () => clearTimeout(timer);
  }, []);

  const downloadVideo = async (videoId) => {
    try {
      const user = auth.currentUser;
      if (user && videoId) {
        // console.log(
        //   `Fetching video data for user: ${user.uid}, video ID: ${videoId}`
        // );
        const videoDocRef = doc(db, "users", user.uid, "videos", videoId);

        // Fetch the document
        const docSnap = await getDoc(videoDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          // console.log("Fetched video data:", data); // Debugging log
          setVideoData(data);
        } else {
          console.log("No such document!");
          setError("No such document!");
          setVideoData(null);
        }
      }

      exportvideo();
    } catch (error) {
      console.error("Error downloading video: ", error);
    }
  };

  const exportvideo = async () => {
    let save = false;
    // event.preventDefault();
    const xPosition = "45.6";
    const yPosition = "200";
    console.log("videoData for export video", videoData.fontadded);
    const font = videoData.fontadded;
    const uid = user?.uid;
    let keyS3 = videoData.key;
    let userdata;
    if (userData) {
      userdata = userData;
    }
    if (userData.videomins <= 0) {
      router.push("/");
      return;
    }

    let srtUrl = videoData.srt;
    let inputVideo = videoData.videoUrl;

    let transcriptions = videoData.transcriptions;
    //const captionsToSend =  transcriptions;
    // const loadingToastId = toast.custom(<CustomToast />, {
    //   duration: Infinity,
    // });
    try {
      const response = await axios.post(
        //`${process.env.NEXT_PUBLIC_CAPS_TEST_SERVER_API}change-style`,
        `${process.env.NEXT_PUBLIC_CAPS_LIVE_SERVER_API}change-style`,
        {
          inputVideo,
          Fontsize,
          srtUrl,
          font,
          color,
          xPosition,
          yPosition,
          userdata,
          uid,
          save,
          keyS3,
          transcriptions,
        }
      );

      console.log(response, "naya ayaya");

      let vid = response.data.videoUrl;

      console.log("setShowWelcome(true)", showWelcome);
      let playvid = vid.replace(
        "http://localhost:3000",
        "https://captioncraftbackend.lol"
      );
      inputVideo = playvid;

      await downloadMp4FileFromUrl(inputVideo);

      // const loadingToastId = toast.custom(<CustomToast />, {
      //   id: loadingToastId,
      // });
      // toast.dismiss(loadingToastId);
      toast.custom(<SuccessToast />);
    } catch (error) {
      console.error("Error customizing subtitles:", error);

      toast.error("Error customizing subtitles");
      // const loadingToastId = toast.custom(<CustomToast />, {
      //   id: loadingToastId,
      // });
    } finally {
      toast.dismiss();
    }
  };

  const deleteVideo = async (videoId) => {
    try {
      console.log("u");
      console.log("first", videoId);
      if (user) {
        const userRef = doc(db, "users", user.uid);
        console.log("u", user.uid);
        const videoDocRef = doc(userRef, "videos", videoId);

        await deleteDoc(videoDocRef);

        // Optionally, you can update the state to remove the deleted video from the UI
        setVideos((prevVideos) =>
          prevVideos.filter((video) => video.id !== videoId)
        );

        console.log("Video deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting videos: ", error);
    }
  };

  useEffect(() => {
    console.log(videos, "user vids ");
  }, [videos]);
  const menuItems = [
    { icon: "📁", label: "My Videos", href: "/projects" },
    // { icon: "📊", label: "Dashboard", href: "/" },
    { icon: "🎟️", label: "Fuel Mins", href: "/pricing" },
    // { icon: "🎁", label: "Refer & Earn", href: "/refer" },
    { icon: "❓", label: "Help", href: "/feedback" },
  ];
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    console.log(isDragging);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    console.log(isDragging);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    console.log(isDragging);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;

    console.log("Dropped files:", files);
  };
  const [open, setOpen] = useState(false);

  const [anchor, setAnchor] = useState(null);
  const handleClickLogoutBtn = (event) => {
    setOpen(!open);
    setAnchor(event.currentTarget);
  };
  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, []);
  const id = open ? "simple-popup" : undefined;
  return (
    <div className="flex flex-row md:items-start md:justify-start justify-center ">
      <div className="hidden md:block">
        <div className=" flex flex-col gap-7 h-[100vh] bg-white dark:bg-[#29292B] dark:border-[#29292B] justify-around duration-300 p-5 pl-7 sm:pl-15">
          <div className="text-black flex justify-between items-center">
            <Link href="/" className=" ">
              <Image
                width={120}
                height={60}
                src={theme === "dark" ? logoDark : logo}
                alt="Image"
              />
            </Link>
          </div>
          <div className="flex flex-col">
            <ul className="py-8">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="flex items-center  mt-2 p-3 hover:text-black hover:font-bold rounded-[8px] text-gray-700 hover:bg-[#F5F5F5] dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    <span className="mr-3 text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div
            className=" w-[252px] h-[191px] mt-[50px] p-5 rounded-lg flex flex-col gap-0"
            style={{
              background:
                "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
            }}
          >
            <div className="h-full flex flex-col justify-center gap-4  items-start ">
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

                {userData?.usertype === "free" ? (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full ${
                        userData?.videomins <= 2 ? "bg-red-500" : "bg-[#00BE13]"
                      }`}
                      style={{
                        width: `${getBackgroundColor(userData?.videomins)}%`,
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full ${getBackgroundColor(
                        userData?.videomins
                      )}`}
                      style={{
                        width: `${getDynamicWidth(userData?.videomins)}%`,
                      }}
                    />
                  </div>
                )}
              </div>

              {userData?.usertype === "free" ? (
                <>
                  <div className="bg-[#FFFFFF] p-3  flex gap-2 item-center justify-center ">
                    <Image src={iIcon} className="w-[24px] h-[24px] mt-2" />
                    <span className="text-[#007BFF] flex gap-1 font-semibold text-[14px]">
                      Never run out of mins switch to Premium
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-[#FFFFFF] p-2 flex gap-2 font-bold">
                    <Image src={timeIcon} className="w-[24px] h-[24px]" />
                    <span className="text-[#9898A8]">valid till</span>{" "}
                    <span className="text-[#007BFF]">
                      {userData?.validity ?? 10}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:items-start items-center md:justify-start w-full md:bg-[#F7F7F7] md:p-0 p-2">
        {/* {userData?.usertype === "free" || userData === null ? (
          <div className="flex items-center gap-2 bg-[#F1F7FF] dark:bg-[#29292B] w-fit mt-[10px] ml-auto mr-auto py-3 px-5 rounded-xl max-w-[92vw]">
            <span>
              <svg
                width="16"
                height="17"
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0.5C6.41775 0.5 4.87103 0.969192 3.55544 1.84824C2.23985 2.72729 1.21447 3.97672 0.608967 5.43853C0.00346629 6.90034 -0.15496 8.50887 0.153721 10.0607C0.462403 11.6126 1.22433 13.038 2.34315 14.1569C3.46197 15.2757 4.88743 16.0376 6.43928 16.3463C7.99113 16.655 9.59966 16.4965 11.0615 15.891C12.5233 15.2855 13.7727 14.2602 14.6518 12.9446C15.5308 11.629 16 10.0822 16 8.5C16 6.37827 15.1571 4.34344 13.6569 2.84315C12.1566 1.34285 10.1217 0.5 8 0.5ZM8.16667 3.83333C8.36445 3.83333 8.55779 3.89198 8.72224 4.00186C8.88669 4.11174 9.01486 4.26792 9.09055 4.45065C9.16624 4.63338 9.18604 4.83444 9.14745 5.02842C9.10887 5.2224 9.01363 5.40059 8.87378 5.54044C8.73392 5.68029 8.55574 5.77553 8.36176 5.81412C8.16778 5.8527 7.96671 5.8329 7.78399 5.75721C7.60126 5.68152 7.44508 5.55335 7.3352 5.3889C7.22532 5.22445 7.16667 5.03111 7.16667 4.83333C7.16667 4.56812 7.27203 4.31376 7.45956 4.12623C7.6471 3.93869 7.90145 3.83333 8.16667 3.83333ZM9.66667 12.8333H7C6.82319 12.8333 6.65362 12.7631 6.5286 12.6381C6.40357 12.513 6.33334 12.3435 6.33334 12.1667C6.33334 11.9899 6.40357 11.8203 6.5286 11.6953C6.65362 11.5702 6.82319 11.5 7 11.5H7.5C7.5442 11.5 7.5866 11.4824 7.61785 11.4512C7.64911 11.4199 7.66667 11.3775 7.66667 11.3333V8.33333C7.66667 8.28913 7.64911 8.24674 7.61785 8.21548C7.5866 8.18422 7.5442 8.16667 7.5 8.16667H7C6.82319 8.16667 6.65362 8.09643 6.5286 7.9714C6.40357 7.84638 6.33334 7.67681 6.33334 7.5C6.33334 7.32319 6.40357 7.15362 6.5286 7.02859C6.65362 6.90357 6.82319 6.83333 7 6.83333H7.66667C8.02029 6.83333 8.35943 6.97381 8.60948 7.22386C8.85953 7.4739 9 7.81304 9 8.16667V11.3333C9 11.3775 9.01756 11.4199 9.04882 11.4512C9.08007 11.4824 9.12247 11.5 9.16667 11.5H9.66667C9.84348 11.5 10.013 11.5702 10.1381 11.6953C10.2631 11.8203 10.3333 11.9899 10.3333 12.1667C10.3333 12.3435 10.2631 12.513 10.1381 12.6381C10.013 12.7631 9.84348 12.8333 9.66667 12.8333Z"
                  fill="#0A7BFF"
                />
              </svg>
            </span>
            <p className="text-[#0A7BFF]">
              Your video’s will be stored for 24 hours, download now to keep it
              safe! 📥
            </p>
          </div>
        ) : (
          <div className="md:h-[50px] h-[12px]"></div>
        )} */}
        <div className="hidden md:block w-full ">
          <div className="flex flex-row justify-between w-full py-5 px-11 bg-white">
            <h1 className="text-[20px] font-[#000000]">
              Hello {userData ? userData.name : "User"}👋🏼,
            </h1>
            <div className="flex items-center border rounded-[24px] p-[6px]">
              {userData ? (
                <div className="px-1">
                  <Image
                    width={25}
                    height={25}
                    src={userData.image}
                    alt="edit"
                    className="rounded-full object-cover"
                  />
                </div>
              ) : (
                <div className="font-semibold py-1 px-2 text-white rounded-full">
                  <h1>C</h1>
                </div>
              )}
              <IoIosArrowDown
                className=" text-stone-600"
                onClick={handleClickLogoutBtn}
              />
            </div>
            <BasePopup id={id} open={open} anchor={anchor}>
              <div className="flex flex-col items-center shadow-md rounded bg-white dark:bg-[#29292B] px-3 pb-3 w-48">
                <div className="border-b border-b-[#F4F4F4] py-1">
                  <div>
                    <span className="font-semibold mr-2 text-stone-800 dark:text-stone-100">
                      {userData ? userData.videomins : 5}
                    </span>
                    <span className="text-stone-600 dark:text-stone-300">
                      mins remaining
                    </span>
                  </div>

                  {userData?.usertype === "free" ? (
                    <div className="w-full bg-[#F4F4F4] rounded-full h-2 m-2">
                      <div
                        className={`h-2 rounded-full ${
                          userData
                            ? userData.videomins <= 2
                              ? "bg-red-500"
                              : "bg-[#00BE13]"
                            : "bg-[#00BE13]"
                        }`}
                        style={{
                          width: `${
                            userData
                              ? userData.videomins === 0
                                ? 0
                                : userData.videomins <= 1
                                ? 33 * userData.videomins
                                : userData.videomins <= 2
                                ? 33 + 33 * (userData.videomins - 1)
                                : 66 + 34 * (userData.videomins - 2)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="w-full bg-[#F4F4F4rounded-full h-2 mt-2">
                        <div
                          className={`h-2 rounded-full ${getBackgroundColor(
                            userData?.videomins
                          )}`}
                          style={{
                            width: `${getDynamicWidth(userData?.videomins)}%`,
                          }}
                        />
                      </div>
                    </>
                  )}

                  {userData?.usertype === "premium" && (
                    <>
                      <div className="bg-[#F4F4F4] p-2 mt-1 rounded-full w-full">
                        <span className="text-[#9898A8] ">valid till</span>
                        {"  "}
                        <span className="text-[#007BFF]">
                          {userData ? userData.validity : 10}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <Link
                  href="/"
                  className="flex items-center gap-3 my-3 border border-stone-300 rounded-full px-5 py-2 text-stone-700 dark:text-stone-400"
                  onClick={handleLogout}
                >
                  <p>Logout</p>
                  <Image src={arrow} alt="logout" />
                </Link>
              </div>
            </BasePopup>
          </div>
        </div>
        <div className="flex flex-col md:items-start w-full items-center min-h-full md:mt-5 mt-[16px] md:px-16">
          <div
            className={`hidden md:block bg-white rounded-3xl border-2 border-dotted border-gray-300 w-full items-center mb-8 ${
              isDragging ? "border-blue bg-blue-50" : ""
            }`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <div className="text-center py-4 flex flex-col items-center">
              <div className="mt-4 flex leading-6 text-gray-800 dark:text-white font-semibold">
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
          {/* search bar  */}
          <div className="flex justify-between items-center min-w-[280px] w-full ">
            <div className="flex justify-start w-full  sm:justify-start items-center gap-2 ">
              <input
                className="w-full h-[44px] bg-[#FFFFFF] dark:bg-[#29292B] border-2 border-[#D4D4D4] text-gray-700 p-2 rounded-lg focus:border-[#D4D4D4] focus:outline-none"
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
                className="rounded bg-white dark:bg-[#29292B] p-[6px]"
                style={
                  theme === "dark"
                    ? { boxShadow: "-13px 8px 18px 0px #FFFFFF29 inset" }
                    : {}
                }
              >
                <Image
                  className="w-10 md:w-8 p-1"
                  src={serachIcon}
                  alt="search"
                  style={theme === "dark" ? { filter: "invert(1)" } : {}}
                />
              </div>
              <div
                className="rounded bg-white dark:bg-[#29292B] p-[6px]"
                style={
                  theme === "dark"
                    ? { boxShadow: "-13px 8px 18px 0px #FFFFFF29 inset" }
                    : {}
                }
              >
                <Image
                  className="w-10 md:w-8 p-1"
                  src={filterIcons}
                  alt="search"
                  style={theme === "dark" ? { filter: "invert(1)" } : {}}
                />
              </div>
            </div>

            {/* <Link className="w-fit h-fit" href="/upload-video">
              <div
                className="hidden md:flex w-[313px] h-[51px] justify-center items-center py-4 px-12 bg-[#1F1F1F] rounded-full "
                style={
                  theme === "dark"
                    ? {
                        background: "#FFFFFF08",
                        boxShadow: "-2px 2px 20px 0px #FFFFFFEB inset",
                        border: "1px solid #373739",  
                      }
                    : {
                        background: "#1F1F1F",
                        boxShadow:
                          "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                      }
                }
              >
                <div className="">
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

                <h1 className="text-white ml-2">Upload New Video</h1>
              </div>
            </Link> */}
          </div>
          {/* start */}{" "}
          <div className="mt-[10px]">
            <h1 className="font-semibold pt-[20px]"> Latest Edits</h1>

            <div className="grid grid-cols-2 gap-4 mt-[20px] rounded-full md:flex md:gap-6 md:flex-wrap">
              {showSkeleton
                ? [...Array(12)].map((_, index) => (
                    <div key={index} className="w-[165px] h-[169px]">
                      <Skeleton
                        variant="rounded"
                        width={165}
                        height={169}
                        sx={{
                          background:
                            theme === "dark"
                              ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
                              : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
                        }}
                      />
                    </div>
                  ))
                : videos.slice(0, 5).map((video, index) => (
                    <div key={video.id}>
                      {console.log("project id", video.id)}
                      <Project
                        videoUrl={video.videoUrl}
                        createdAt={formatDate(video.createdAt)}
                        projectid={video.id}
                        deleteVideo={() => {
                          console.log("Deleting video with id: ", video.id);
                          deleteVideo(video.id);
                        }}
                        videoindex={index}
                      />
                    </div>
                  ))}
            </div>

            <div className="md:hidden h-20 fixed bottom-0 left-0 w-full">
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
            <div className="fixed flex md:hidden bg-white dark:bg-black bottom-0 left-0 right-0 h-17 justify-around items-center py-4">
              <Link className=" w-fit h-fit" href="/upload-video">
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
                          boxShadow:
                            "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                        }
                  }
                >
                  <div className="">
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

                  <h1 className="text-white ml-2">Upload New video</h1>
                </div>
              </Link>
            </div>
          </div>
          {/* ENd */}
        </div>
        <div className="h-[230px]"></div>
      </div>
    </div>
  );

  function formatDate(timestamp) {
    // Convert the seconds to milliseconds and create a new Date object
    const date = new Date(
      timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000
    );

    // Extract the day, month, and year
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear().toString().slice(-2); // Get last two digits of year

    // Return the formatted date as dd/mm/yy
    return `${day}/${month}/${year}`;
  }
};

export default ProjectContainer;
function getBackgroundColor(videomins) {
  const width = getDynamicWidth(videomins);
  if (width < 30) return "bg-red-500";
  return "bg-[#00BE13]";
}
function getDynamicWidth(videomins) {
  const maxMins = 10; // Set the max minutes
  if (videomins === undefined || videomins <= 0) return 0;

  // Cap the videomins at the maxMins
  const cappedMins = Math.min(videomins, maxMins);

  // Calculate the width percentage based on the capped videomins
  return (cappedMins / maxMins) * 100;
}
