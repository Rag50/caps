import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { app } from "../utils/firebaseConfig";
import useUserData from "@/hooks/useUserData";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";
import logoDark from "../assets/logo-dark.svg";
import logo from "../assets/logo.svg";
import timeIcon from "../assets/Vector.png";
import UsageTracker from "./UsageTracker";

const auth = getAuth(app);
const db = getFirestore(app);

const HIDE_NAVBAR_ROUTES = [
  "/onboarding",
  "/onboarding/projects",
  "/onboarding/pricing",
];
const MAX_VIDEO_MINS = 3;

const AppSideBar = () => {
  const { theme } = useTheme();
  const pathname = usePathname();
  const user = auth.currentUser;
  const { userData } = useUserData(user?.uid);
  const [selectedItem, setSelectedItem] = useState(null);

  const isOnboarding = pathname.includes("/onboarding");
  const isMagicEditVideo = pathname.includes("magicEditVideo");
  const hideBar = 
  HIDE_NAVBAR_ROUTES.includes(pathname) && !isMagicEditVideo;
  const menuItems = useMemo(() => {
    const baseItems = [
      {
        icon: "https://cdn.capsai.co/folderIcon.png",
        label: "My Videos",
        href: `${isOnboarding ? "/onboarding/projects" : "/workspace/projects"}`,
      },
    ];
    // if (isOnboarding) {
    //   baseItems.push({
    //     icon: "https://cdn.capsai.co/images/referEarn/Refer & Earn Icon.png",
    //     label: "Get Free Minutes",
    //     href: "/onboarding/pricing",
    //   });
    // }
    if (!hideBar) {
      baseItems.push(
        // {
        //   icon: "https://cdn.capsai.co/icons/Dashboard.png",
        //   label: "Dashboard",
        //   href: "/workspace/dashboard",
        // },
        // {
        //   icon: "https://cdn.capsai.co/icons/Refer & Earn Icon.svg",
        //   label: "Earn Free Mins",
        //   href: "/workspace/referEarn",
        // },
        {
          icon: "https://cdn.capsai.co/Fuel.png",
          label: "Fuel Mins",
          href: "/workspace/pricing",
        },
        {
          icon: "https://cdn.capsai.co/helpIcon.png",
          label: "Help",
          href: "/workspace/help",
        },
      );
    }

    return baseItems;
  }, [pathname]);

  const handleMenuItemClick = (index) => setSelectedItem(index);

  const renderUserInfo = () => {
    return (
      <div 
        className={`w-[252px] mt-[50px] px-3 py-5 rounded-lg ${
          theme === "dark" ? "bg-[#27272A]" : "bg-custom-light-gradient"
        }`}
      >
        {hideBar || !userData ? (
          <div className="flex flex-col items-center justify-between h-full space-y-3 text-center">
            <div className="flex flex-col space-y-1">
              <h1
                className="text-[16px] dark:text-white"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Level Up Your Content with AI
              </h1>
              <h3 className="text-[13px] text-[#7f7f7f] px-6">
                Save hours. Create better. Publish faster.
              </h3>
            </div>
            <div
              className="w-[70%] rounded-lg flex flex-col gap-0"
              style={{
                background: "#FFFFFF",
                border: "1px solid #FFFFFF",
              }}
            />
            <Link
              href="/login"
              className="px-14 py-3 text-[#FFFFFF] rounded-full font-semibold relative overflow-hidden"
              style={{
                background: "#000000",
                boxShadow: "0px 4px 10px 0px #0000001A",
              }}
            >
              <span className="relative z-10">Login/Signup</span>
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shine"
                style={{
                  transform: "translateX(-100%)",
                }}
              />
            </Link>
            <style jsx>{`
              @keyframes shine {
                0% {
                  transform: translateX(-100%);
                }
                100% {
                  transform: translateX(100%);
                }
              }
              .animate-shine {
                animation: shine 2s infinite;
              }
            `}</style>
          </div>
        ) : (
          <UsageTracker userData={userData} theme={theme} />
        )}
      </div>
    );
  };

  return (
    <div className="hidden md:block  dark:border-r-2 dark:border-r-[#262729] dark:bg-[#262729]">
      <div className="flex flex-col gap-7 h-[100vh] bg-white dark:bg-[#131416] dark:border-[#29292B] justify-between p-5 pl-7 sm:pl-15">
        <div>
          <div className="flex items-center justify-between text-black dark:text-white">
            <Link href="/">
              <Image
                width={120}
                height={60}
                src={theme === "dark" ? logoDark : logo}
                alt="Logo"
              />
            </Link>
          </div>
          <div className="flex flex-col mt-[64px]">
            <ul className="space-y-1">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    onClick={() => handleMenuItemClick(index)}
                    className={`flex items-center p-4 rounded-[8px] gap-4 ${
                      selectedItem === index
                        ? "text-black dark:text-white font-bold bg-[#F5F5F5] dark:bg-[#27272A]"
                        : "text-gray-700 hover:text-black hover:bg-[#F5F5F5] hover:font-bold dark:text-white dark:hover:bg-[#27272A]"
                    }`}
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
            </ul>
          </div>
        </div>
        {renderUserInfo()}
      </div>
    </div>
  );
};

export default AppSideBar;
