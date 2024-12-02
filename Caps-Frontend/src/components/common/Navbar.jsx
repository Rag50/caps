"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect, useState, useCallback } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { sidebarContext } from "../../app/layout";
import Link from "next/link";
import { useTheme } from "next-themes";
import { signOut, getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import { deleteCookie } from "../../utils/cookieUtil";
import useUserData from "@/hooks/useUserData";
import MobileNavbar from "./MobileNavbar";
import logo from "../../assets/logo.svg";
import logoDark from "../../assets/logo-dark.svg";
import { IoMenu } from "../common/Icons";
const auth = getAuth(app);

export default function Navbar() {
  const { systemTheme, theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { loggedIn, user } = useContext(sidebarContext);

  const [open, setOpen] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [routeText, setRouteText] = useState("");

  const { userData } = useUserData(user?.uid);

  useEffect(() => {
    setOpen(false);
    setRouteText(getRouteText(pathname));
  }, [pathname]);

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, []);

  const routePaths = {
    "/pricing": "Pricing",
    "/projects": "My Projects",
    "/feedback": "Rate Us",
    "/login": "Login",
    "/signup": "Signup",
    "/upload-video": "Upload Video",
    "/edit-video": "Edit Video",
    "/edit": "Edit Video",
  };

  const getRouteText = (path) => routePaths[path] || "";

  const NavbarLink = ({ href, text }) => (
    <Link href={href} className="text-secondary dark:text-[#EDEDED]">
      {text}
    </Link>
  );

  const UserProfile = () => (
    <div
      className="flex items-center gap-2 border border-stone-300 dark:bg-[#29292B] dark:border-[#29292B] p-1 rounded-full cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      {userData?.image ? (
        <Image
          width={25}
          height={25}
          src={userData.image}
          alt="User Avatar"
          className="rounded-full object-cover"
        />
      ) : (
        <div className="font-semibold py-1 px-2 text-white rounded-full">
          <h1>C</h1>
        </div>
      )}
      {userData && (
        <div
          className={`font-semibold px-2 py-1 text-[14px] rounded-full ${
            userData.usertype === "free"
              ? "text-[#3FB81B] bg-[#E8FFE7]"
              : "text-[#FFFFFF] bg-[#D100D5]"
          }`}
        >
          {userData.usertype === "free" ? "Free" : "Premium"}
        </div>
      )}
      <IoIosArrowDown className="text-stone-600" />
    </div>
  );

  const ThemeToggle = () => (
    <div className="flex items-center space-x-2 dark:bg-black bg-[#EDEDED] p-1 rounded-full w-[84px] h-[36px]">
      <button
        className={`p-1 rounded-full ${theme === "dark" ? "bg-gray-600" : ""}`}
        onClick={() => setTheme("dark")}
      >
        <Image src={theme === "light" ? SunF : Sun} className="h-6 w-6" />
      </button>
      <button
        className={`p-1 rounded-full ${
          theme === "light" ? "bg-[#000000]" : ""
        }`}
        onClick={() => setTheme("light")}
      >
        <Image src={theme === "dark" ? SunF : Sun} className="h-6 w-6" />
      </button>
    </div>
  );

  return (
    <div className="relative flex justify-between items-center md:py-3 md:px-20 mb-[60px]">
      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center justify-between w-full">
        <Link href="/">
          <Image
            width={140}
            height={140}
            src={theme === "dark" ? logoDark : logo}
            alt="Logo"
          />
        </Link>
        <div className="flex items-center gap-10">
          {loggedIn ? (
            <>
              <NavbarLink href="/projects" text="My Projects" />
              <NavbarLink href="/feedback" text="Feedback" />
              <UserProfile />
            </>
          ) : (
            <>
              <NavbarLink href="/#features" text="Features" />
              <button
                className={`py-2 px-5 rounded ${
                  theme === "dark" ? "bg-[#FFFFFF08]" : "bg-black text-white"
                }`}
                onClick={() => router.push("/login")}
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="fixed top-0 left-0 z-50 flex items-center justify-between md:hidden bg-white dark:bg-[#121214] border-b dark:border-[#48484C] w-full px-5 py-[10px]">
        {routeText === "" || pathname === "/upload-video" ? (
          <>
            <Link href="/">
              <Image
                width={100}
                src={theme === "dark" ? logoDark : logo}
                alt="Logo"
              />
            </Link>
            <button onClick={() => setOpen((prev) => !prev)} className="p-2">
              <IoMenu />
            </button>
          </>
        ) : pathname === "/edit" || pathname === "/edit-video" ? (
          <>
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="p-2 border border-slate-400 rounded-full text-2xl"
            >
              <IoMenu />
            </button>
            <div className="">
              <Link
                href="/upload-video"
                className=" p-3 rounded-[8px] text-stone-700 dark:text-white bg-white dark:bg-[#1D1C20] border border-stone-300 font-semibold text-xs"
              >
                Upload new
              </Link>
              <Link
                href="/upload-video"
                className="ml-2 py-3 px-4 rounded-[8px]  text-white bg-black dark:bg-[#1D1C20] border border-stone-300 font-semibold text-xs"
              >
                Export
              </Link>
            </div>
          </>
        ) : (
          <>
            <button onClick={() => setOpen((prev) => !prev)} className="p-2">
              <IoMenu />
            </button>
            <p className="text-2xl" style={{ fontFamily: "Anton" }}>
              {routeText}
            </p>
            <Link href="/feedback">
              <Image
                src={require("./chat-icon.svg")}
                width={24}
                alt="Feedback"
                style={{ filter: theme === "dark" ? "invert(1)" : "" }}
              />
            </Link>
          </>
        )}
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
