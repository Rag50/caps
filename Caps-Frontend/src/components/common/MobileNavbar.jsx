import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Button from "./Button";
import { useRouter,usePathname } from "next/navigation";
import { RxCross1 } from "./Icons";
import logoDark from "../../assets/logo-dark.svg";
import logo from "../../assets/logo.svg";
import { useTheme } from "../../context/ThemeContext";
import iIcon from "../../assets/icon/iIcon.png";
import timeIcon from "../../assets/Vector.png";
import arrow from "../../assets/icon/logoutArrow.png";
// ThemeToggle disabled due to inconsistent styling in dark mode
// TODO: Fix dark mode styling and re-enable
import ThemeToggle from "../ui/ThemeToggle";

const MobileNavbar = ({
  open,
  setOpen,
  loggedIn,
  userData,
  handleLogout,
  router,
}) => {
  const { systemTheme, theme, setTheme } = useTheme();
  const routerr = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = [
    {
      icon: "https://cdn.capsai.co/folderIcon.png",
      label: "My Videos",
      href: "/workspace/projects",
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
  const isProjectPage = pathname === "/workspace/projects";

  const handleNavigate = (path) => {
    setIsOpen(false);
    router.push(path);
  };

  return (
    <div
      className={`md:hidden fixed top-0 left-0 
                ${open ? " visible" : " -translate-x-[50rem] invisible"} 
                flex flex-col gap-3 h-[100vh] w-[68%] z-[100] bg-white duration-300 p-2 sm:pl-15 overflow-y-auto`}
    >
      <div className="flex items-center justify-between text-black">
        <Link href="/" className="px-5 mt-6">
          <Image width={100} height={60} src={logo} alt="Image" />
        </Link>
        <button onClick={() => setOpen(false)}>
          <RxCross1
            className="font-bold text-xl h-[35px] w-[35px] p-[8px] bg-[#F0F0F0] border-[#E6E6E6] dark:border-1 dark:border-[#29292B] rounded-lg"
            style={{
              boxShadow:
                theme === "dark" ? "-13px 8px 18px 0px #FFFFFF29 inset" : "",
            }}
          />
        </button>
      </div>

      <div
        className={`flex flex-col ${!loggedIn ? "mt-[50px] gap-7" : "mt-9"}`}
      >
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="flex items-center p-4 px-8 hover:text-black hover:font-bold rounded-[8px] gap-4 text-black hover:bg-[#F5F5F5] dark:hover:bg-gray-800"
              >
                {item.icon && (
                  <Image
                    src={item.icon}
                    alt="Item Icon"
                    width={24}
                    height={24}
                  />
                )}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}

          {/* Free Tools Menu Item */}
          <li className="relative">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex w-full items-center p-4 px-8 gap-4 text-black rounded-[8px] hover:bg-[#F5F5F5] hover:font-bold dark:hover:bg-gray-800"
            >
              <Image
                src="/assets/free-tool-icon.png"
                alt="Free Tools"
                width={24}
                height={24}
              />
              <span>Free Tools</span>
            </button>

            {/* Dropdown */}
            {isOpen && (
              <div className="mt-2 w-56 mx-auto bg-white dark:bg-[#1f1f1f] rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  <button
                    onClick={() => handleNavigate("/youtube-short-downloader")}
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    YouTube Shorts Downloader
                  </button>

                  <button
                    onClick={() =>
                      handleNavigate("/youtube-thumbnail-downloader")
                    }
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    YouTube Thumbnail Downloader
                  </button>

                  <button
                    onClick={() =>
                      handleNavigate("/instagram-reels-downloader")
                    }
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Instagram Reels Downloader
                  </button>
                </div>
              </div>
            )}
          </li>
        </ul>
      </div>

      {loggedIn ? (
        <div
          className="w-[240px] h-44 p-4 mx-auto mt-auto mb-1 rounded-lg flex flex-col gap-0"
          style={{
            background:
              "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
          }}
        >
          <div className="flex flex-col items-start justify-center h-full gap-2">
            {userData && (
              <div
                className={`font-bold font-anton px-2 py-1 text-[14px] rounded-full ${
                  userData.usertype === "free"
                  ? "text-[#3FB81B] bg-white"
                  : "bg-[#FFFFFF] text-[#A043E4] dark:bg-gray-900"
                  }`}
              >
                {userData.usertype === "free" ? "Free" : "Premium"}
              </div>
            )}

            <div className="w-full">
              <div>
                <span className="font-semibold mr-2 text-[#3B3B3B]">
                  {userData?.videomins ?? 5}
                </span>
                <span className="text-[#3B3B3B]">mins remaining</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#C9E3CB] rounded-full h-2 mt-2">
                <div
                  className={`h-2 rounded-full ${
                    getDynamicWidth(userData?.videomins) < 30
                    ? "bg-red-500"
                    : "bg-[#2E7D32]"
                    }`}
                  style={{
                    width: `${getDynamicWidth(userData?.videomins)}%`,
                  }}
                />
              </div>
            </div>

            {userData?.usertype === "free" ? (
              <div className="bg-[#FFFFFF] flex gap-2 py-3 mt-2 px-3 item-center justify-center w-full rounded-lg">
                <Image
                  src={iIcon}
                  className="w-[20px] h-[20px] mt-2"
                  alt="Info Icon"
                />
                <span className="text-[#007BFF] flex gap-1 font-semibold text-sm">
                  Never run out of mins switch to Premium
                </span>
              </div>
            ) : (
              <div className="bg-[#FFFFFF] dark:bg-gray-900 p-3 mt-4 item-center justify-center flex gap-2 text-[14px] text-center font-bold   w-full rounded-lg">
                <Image
                  src={timeIcon}
                  className="w-[20px] h-[20px] mt-1"
                  alt="Time Icon"
                />
                <span className="underline text-[#007BFF]">
                  Increase Minutes
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="px-8 mt-auto mb-[130%]">
          <Button
            name={"Get Started"}
            buttonColor={
              theme === "dark"
                ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                : "bg-black"
            }
            onClick={() => {
              if (isProjectPage) {
                routerr.push("/login");
              } else {
                routerr.push("/workspace/projects");
              }
            }}
          />
        </div>
      )}
      {loggedIn && (
        <Link
          href="/"
          className="flex items-center justify-center gap-3 px-0 mx-auto py-1.5 mb-20 -mt-1.5 border rounded-full border-stone-300 text-stone-700 dark:text-stone-400 w-[91%]"
          onClick={handleLogout}
        >
          <h2 className="font-bold">Logout</h2>
          <Image src={arrow} alt="logout" />
        </Link>
      )}
      {/* Comment out the theme because its not working on mobile navbar */}
      {/* <ThemeToggle/> */}
    </div>
  );
};

export default MobileNavbar;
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
