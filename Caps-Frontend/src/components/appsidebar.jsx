import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  deleteDoc,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import useUserData from "@/hooks/useUserData";
import { useTheme } from "next-themes";
import logoDark from "../assets/logo-dark.svg";  
import logo from "../assets/logo.svg";
import timeIcon from "../assets/Vector.png";
import iIcon from "../assets/vectoe2.png";
const db = getFirestore(app);
const auth = getAuth(app);

const menuItems = [
  {
    icon: "https://capsaistore.blob.core.windows.net/capsaiassets/folderIcon.png",
    label: "My Videos",
    href: "/workspace/projects",
  },
  // {
  //   icon: "https://capsaistore.blob.core.windows.net/capsaiassets/icons/dashboardIcon.svg",
  //   label: "Dashboard",
  //   href: "/workspace/dashboard",
  // },
  {
    icon: "https://capsaistore.blob.core.windows.net/capsaiassets/fuelMinIcon.png",
    label: "Fuel Mins",
    href: "/workspace/pricing",
  },
  // {
  //   icon: "https://capsaistore.blob.core.windows.net/capsaiassets/icons/Refer & Earn Icon.svg",
  //   label: "Refer & Earn",
  //   href: "/workspace/referEarn",
  // },
  {
    icon: "https://capsaistore.blob.core.windows.net/capsaiassets/helpIcon.png",
    label: "Help",
    href: "/workspace/help",
  },
];
const AppSideBar = () => {
  const { theme } = useTheme();
  const user = auth.currentUser;

  const { userData } = useUserData(user?.uid);

  const [selectedItem, setSelectedItem] = useState(null);

  const handleMenuItemClick = (index) => {
    setSelectedItem(index);
  };
  const renderUserInfo = () => (
    <div
      className="w-[252px] h-[191px] mt-[50px] p-5 rounded-lg flex flex-col gap-0"
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="h-full flex flex-col justify-center gap-4 items-start">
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
              {userData?.videomins ?? ".."}
            </span>
            <span className="text-stone-600 dark:text-[#EDEDED]">
              mins remaining
            </span>
          </div>
          {renderProgressBar()}
        </div>
        {renderUserTypeInfo()}
      </div>
    </div>
  );
  const renderProgressBar = () => (
    <div className="w-full bg-[#C9E3CB] rounded-full h-2 mt-2">
      <div
        className={`h-2 rounded-full ${
          //   userData?.usertype === "free"
          //     ? userData?.videomins <= 2
          //       ? "bg-red-500"
          //       : "bg-[#2E7D32]"
          //     : getBackgroundColor(userData?.videomins)
          "bg-[#2E7D32]"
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
  const renderUserTypeInfo = () =>
    userData?.usertype === "free" ? (
      <div className="bg-[#FFFFFF] p-3 flex gap-2 item-center justify-center w-full rounded-lg">
        <Image src={timeIcon} className="w-[20px] h-[20px] mt-2" alt="Info Icon" />
        <span className="text-[#007BFF]  gap-1 font-semibold text-[14px]">
          Never run out of mins switch to <span className="underline font-bold">Premium</span>
        </span>
      </div>
    ) : (
      <div className="bg-[#FFFFFF] p-3 item-center justify-center flex gap-2 text-[14px] text-center font-bold   w-full rounded-lg">
        {/* <Image
          src={timeIcon}
          className="w-[20px] h-[20px] mt-1"
          alt="Time Icon"
        /> */}
        {/* <span className="text-[#9898A8] mt-1">valid till</span>{" "}
        <span className="text-[#007BFF]  mt-1">{userData?.validity ?? 10}</span> */}
        <Link className="text-[#007BFF]  underline text-[14px] font-semibold" href={"/workspace/pricing"}>Increase Minutes</Link>
      </div>
    );
  return (
    <>
      <div className="hidden md:block">
        <div className="flex flex-col gap-7 h-[100vh] bg-white dark:bg-[#29292B] dark:border-[#29292B] justify-between p-5 pl-7 sm:pl-15">
          <div className="">
            <div className="text-black flex justify-between items-center">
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
                      onClick={() => handleMenuItemClick(index)}
                      className={`flex items-center p-4 rounded-[8px] gap-4 ${
                        selectedItem === index
                          ? "text-black font-bold bg-[#F5F5F5] dark:bg-gray-800"
                          : "text-gray-700 hover:text-black hover:font-bold hover:bg-[#F5F5F5] dark:text-gray-200 dark:hover:bg-gray-800"
                      }`}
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
    </>
  );
};

export default AppSideBar;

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
