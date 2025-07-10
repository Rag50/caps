"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useContext, useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import Button from "./Button";
import logo from "../../assets/logo.svg";
import logoDark from "../../assets/logo-dark.svg";
import { IoMenu } from "../common/Icons";
import { sidebarContext } from "../../app/layout";
import Link from "next/link";
import arrow from "../../assets/icon/logoutArrow.png";
import { deleteCookie } from "../../utils/cookieUtil";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import { styled } from "@mui/system";
import useUserData from "@/hooks/useUserData";
import { useTheme } from '../../context/ThemeContext';
// import ThemeToggle from '../../components/ui/ThemeToggle'


import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  getAuth,
} from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import { useExportContext } from "../../context/exportContext";
import MobileNavbar from "./MobileNavbar";

const auth = getAuth(app);

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);


  const { loggedIn, user } = useContext(sidebarContext);
  const [open, setOpen] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const { userData, loading, error } = useUserData(user?.uid);
  const { exportData, setExportData, processExportData } = useExportContext();
  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isInstagram = userAgent.includes("Instagram");
    const isFacebook = userAgent.includes("FB");
    const isEdge = userAgent.includes("Edg"); // Check for Edge browser
    if (/android/i.test(userAgent) && (isInstagram || isFacebook || isEdge)) {
      // Create a download link and auto-click
      setShowBottomSheet(false);
      return;
    }
  }, []);

  const [routeText, setRouteText] = useState("");
  useEffect(() => {
    switch (pathname) {
      case "/pricing":
        setRouteText("Pricing");
        break;
      case "/projects":
        setRouteText("My Projects");
        break;
      case "/feedback":
        setRouteText("Rate Us");
        break;
      case "/login":
        setRouteText("Login");
        break;
      case "/signup":
        setRouteText("Signup");
        break;
      case "/upload-video":
        setRouteText("Upload Video");
        break;
      case "/edit-video":
        setRouteText("Edit Video");
        break;
      case "/edit":
        setRouteText("Edit Video");
        break;
      default:
        setRouteText("");
    }
  }, [pathname]);

  const homepath = pathname === "/";
  const UploadvideoPath = pathname === "/upload-video";
  const editVideoPath = pathname === "/edit-video";
  const isHomePage = pathname === "/";

  // useEffect(() => {
  //   const handleStorageChange = () => {
  //     setVideo(sessionStorage.getItem("video") || "");
  //   };

  //   window.addEventListener("storage", handleStorageChange);

  //   return () => {
  //     window.removeEventListener("storage", handleStorageChange);
  //   };
  // }, []);

  const handleSelect = (path) => {
    setIsOpen(false);
    router.push(path);
  };

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, []);

  const [anchor, setAnchor] = useState(null);

  const handleexport = () => {
    const result = processExportData();
    // console.log(result);
  };
  const handleClickLogoutBtn = (event) => {
    setOpen(!open);
    setAnchor(event.currentTarget);
  };
  // const open = Boolean(anchor);
  const id = open ? "simple-popup" : undefined;

  return (
    <div
      className={`w-full ${
        isHomePage
          ? "bg-[linear-gradient(282.98deg,_rgba(231,_255,_238,_0.4)_2.46%,_rgba(229,_234,_255,_0.4)_51.52%,_rgba(251,_230,_243,_0.4)_95.11%)]"
          : "bg-white"
      }`}
    >
      <div className="relative  flex justify-between items-center md:py-3 md:px-20 md:pt-8 md:mb-[0px] mb-[60px]">
        <>
          <Link href="/" className="hidden md:flex">
            <Image
              width={140}
              height={140}
              src={theme === "dark" ? logoDark : logo}
              alt="Image"
            />
          </Link>
          <div className="hidden md:flex md:gap-10 md:items-center">
            <Link href="/pricing" className="dark:font-black dark:text-black">
              Pricing
            </Link>
            {loggedIn ? (
              <>
                {/* <Link href="/workspace/projects" className="">
                  Workspace
                </Link>
                <Link href="/feedback" className="dark:text-[#EDEDED]">
                  Feedback
                </Link> */}
                <div className="flex items-center justify-center gap-5">
                  <div
                    className= {`flex items-center gap-2 border p-2 ${isHomePage ? "bg-black text-white" : "bg-white border-stone-300"} border-stone-300 dark:bg-[#29292B] dark:border-[#29292B] p-1 rounded-full cursor-pointer`}
                    // onClick={handleClickLogoutBtn}
                    onClick={() => router.push("/workspace/projects")}
                  >
                    <div className="flex items-center ">
                      {userData ? (
                        <div className="px-1">
                          <Image
                            width={25}
                            height={25}
                            src={userData.image}
                            alt="edit"
                            className="object-cover rounded-full"
                          />
                        </div>
                      ) : (
                        <div className="px-2 py-1 font-semibold text-white rounded-full">
                          <h1>C</h1>
                        </div>
                      )}
                      {isHomePage ? (
                        <div className="text-[16px] text-white font-bold">Go to Workspace</div>
                      ) : (
                        userData && (
                          <div
                            className={`font-semibold px-2 py-1 text-[14px] rounded-full ${
                              userData.usertype === "free"
                                ? "text-[#3FB81B] bg-[#E8FFE7]"
                                : "text-[#FFFFFF] bg-[#D100D5]"
                            }`}
                          >
                            {userData.usertype === "free" ? "Free" : "Premium"}
                          </div>
                        )
                      )}
                    </div>

                    {!isHomePage && (
                      <IoIosArrowDown
                        className=" text-stone-600"
                        onClick={handleClickLogoutBtn}
                      />
                    )}
                  </div>
                  {/* //settheme buttons */}
                  {/* <div className="flex items-center space-x-2 dark:bg-black bg-[#EDEDED] p-1 rounded-full w-[84px] h-[36px]">
                    <button
                      className={`p-1 rounded-full  ${
                        theme === "dark" ? "bg-gray-600" : ""
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                      <Image
                        src={theme == "light" ? MoonF : Moon}
                        className="w-6 h-6 "
                      />
                    </button>
                    <button
                      className={`p-1 rounded-full ${
                        theme === "light" ? "bg-[#000000]" : ""
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <Image
                        src={theme == "dark" ? SunF : Sun}
                        className="w-6 h-6"
                      />
                    </button>
                  </div> */}
                </div>
                <BasePopup id={id} open={open} anchor={anchor}>
                  <div className="flex flex-col items-center shadow-md rounded bg-white dark:bg-[#29292B] px-3 pb-3 w-48">
                    <div className="border-b border-b-[#F4F4F4] py-1">
                      <div>
                        <span className="mr-2 font-semibold text-stone-800 dark:text-stone-100">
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
                                width: `${getDynamicWidth(
                                  userData?.videomins
                                )}%`,
                              }}
                            />
                          </div>
                        </>
                      )}

                      {userData?.usertype === "premium" && (
                        <>
                          <div className="bg-[#F4F4F4] p-2 mt-1 rounded-full w-full">
                            {/* <span className="text-[#9898A8] ">valid till</span>
                            {"  "}
                            <span className="text-[#007BFF]">
                              {userData ? userData.validity : 10}
                            </span> */}
                            <span>Increse Limit</span>
                          </div>
                        </>
                      )}
                    </div>

                    <Link
                      href="/"
                      className="flex items-center gap-3 px-5 py-2 my-3 border rounded-full border-stone-300 text-stone-700 dark:text-stone-400"
                      onClick={handleLogout}
                    >
                      <p>Logout</p>
                      <Image src={arrow} alt="logout" />
                    </Link>
                  </div>
                </BasePopup>
              </>
            ) : (
              <>
                {" "}
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="px-4 py-2 rounded-md dark:font-black dark:text-black"
                  >
                    Free Tools  ▾
                  </button>

                  {isOpen && (
                    <div className="absolute -left-12 top-9 z-10 mt-2 w-60 bg-white dark:bg-[#1f1f1f] rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                      <div className="">
                        <button
                          onClick={() => handleSelect('/youtube-short-downloader')}
                          className="block w-full px-4 py-2 text-sm font-black text-left text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          YouTube Shorts Downloader
                        </button>
                        <button
                          onClick={() => handleSelect('/youtube-thumbnail-downloader')}
                          className="block w-full px-4 py-2 text-sm font-black text-left text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          YouTube Thumbnail Downloader
                        </button>
                        {/* Add more tools here as needed */}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-center gap-5">
                  <Button
                    name={"Get Started"}
                    buttonColor={
                      theme === "dark"
                        ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                        : "bg-black"
                    }
                    onClick={() => router.push("/login")}
                  >
                    {" "}
                  </Button>
                  
                  {/* <ThemeToggle/> */}

                  
                  {/* <div className="flex items-center space-x-2 dark:bg-black bg-[#EDEDED] p-1 rounded-full w-[84px] h-[36px]">
                    <button
                      className={`p-1 rounded-full  ${
                        theme === "dark" ? "bg-gray-600" : ""
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                      <Image
                        src={theme == "light" ? MoonF : Moon} 
                        className="w-6 h-6 "
                      />
                    </button>
                    <button
                      className={`p-1 rounded-full ${
                        theme === "light" ? "bg-[#000000]" : ""
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <Image
                        src={theme == "dark" ? SunF : Sun}
                        className="w-6 h-6"
                      />
                    </button>
                  </div> */}
                </div>
              </>
            )}
          </div>
        </>
        <div
          className={`fixed top-0 left-0  z-50 flex justify-between items-center md:hidden bg-white dark:bg-[#121214] border-b dark:border-[#48484C] border-[#d5d5d5] w-full px-5 py-[10px]`}
        >
          {open && (
            <div
              className="fixed inset-0 z-40 bg-black/10"
              onClick={() => setOpen(false)}
            />
          )}
          {routeText === "" || pathname === "/upload-video" ? (
            <>
              <Link href="/" className="">
                <Image
                  width={100}
                  src={theme === "dark" ? logoDark : logo}
                  alt="Image"
                />
              </Link>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="p-2 text-2xl border rounded-full border-slate-400"
              >
                <IoMenu />
              </button>
            </>
          ) : pathname === "/edit" || pathname === "/edit-video" ? (
            <>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="p-2 text-2xl border rounded-full border-slate-400"
              >
                <IoMenu />
              </button>

              <div className="flex gap-3">
                <Link
                  href="/upload-video"
                  className=" py-2 px-4 rounded-[8px] text-stone-700 dark:text-white bg-white dark:bg-[#1D1C20] border border-stone-300 font-medium"
                >
                  Upload new
                </Link>
                <div
                  className="flex gap-2 py-2 px-4 rounded-[8px] text-white bg-[#1D1C20]  font-medium"
                  //onClick={handleexport}
                >
                  <Image
                    width={18}
                    height={18}
                    src={
                      "https://capsaistore.blob.core.windows.net/capsaiassets/icons/exporticon.png"
                    }
                    alt="Image"
                    className="w-[18px] h-[18px] mt-1"
                  />{" "}
                  Export
                </div>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="p-2 text-2xl border rounded-full border-slate-400"
              >
                <IoMenu />
              </button>
              <p className="text-2xl" style={{ fontFamily: "Anton" }}>
                {routeText}
              </p>
              <Link href="/feedback">
                <Image
                  src={require("./chat-icon.svg")}
                  width={24}
                  style={{ filter: theme === "dark" ? "invert(1)" : "" }}
                />
              </Link>
            </>
          )}
        </div>
      </div>
      <MobileNavbar
        open={open}
        setOpen={setOpen}
        loggedIn={loggedIn}
        userData={userData}
        theme={theme}
        handleLogout={handleLogout}
        router={router}
      />
    </div>
  );
}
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

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

const blue = {
  200: "#99CCFF",
  300: "#66B2FF",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
  700: "#0066CC",
};

const PopupBody = styled("div")(
  ({ theme }) => `
  width: max-content;
  padding: 12px 16px;
  margin: 8px;
  border-radius: 8px;
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  background-color: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
  box-shadow: ${
    theme.palette.mode === "dark"
      ? `0px 4px 8px rgb(0 0 0 / 0.7)`
      : `0px 4px 8px rgb(0 0 0 / 0.1)`
  };
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  z-index: 1;
`
);

const ButtonComponent = styled("button")(
  ({ theme }) => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  line-height: 1.5;
  background-color: ${blue[500]};
  padding: 8px 16px;
  border-radius: 8px;
  color: white;
  transition: all 150ms ease;
  cursor: pointer;
  border: 1px solid ${blue[500]};
  box-shadow: 0 2px 4px ${
    theme.palette.mode === "dark"
      ? "rgba(0, 0, 0, 0.5)"
      : "rgba(0, 127, 255, 0.5)"
  }, inset 0 1.5px 1px ${blue[400]}, inset 0 -2px 1px ${blue[600]};

  &:hover {
    background-color: ${blue[600]};
  }

  &:active {
    background-color: ${blue[700]};
    box-shadow: none;
  }

  &:focus-visible {
    box-shadow: 0 0 0 4px ${
      theme.palette.mode === "dark" ? blue[300] : blue[200]
    };
    outline: none;
  }

  &.disabled {
    opacity: 0.4;
    cursor: not-allowed;
    box-shadow: none;
    &:hover {
      background-color: ${blue[500]};
    }
  }
`
);
