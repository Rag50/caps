"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider, useSession } from "next-auth/react";
import Navbar from "../components/common/Navbar";
import Adpopup from "../components/common/adpopup";
import { createContext, useCallback, useEffect, useState } from "react";
import Button from "../components/common/Button";
import { useRouter, usePathname } from "next/navigation";
// import UploadVideoButton from "../components/UploadVideoButton";
import Link from "next/link";
import logoMenu from "../assets/common/logo_menu.png";
import Image from "next/image";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import { Toaster } from "react-hot-toast";
import { deleteCookie } from "../utils/cookieUtil";
import useUserData from "@/hooks/useUserData";
import { ThemeProvider } from "next-themes";
import { useTheme } from "next-themes";
import logo1 from "../assets/logo1.png";
import logo from "../assets/logo.svg";
import logoDark from "../assets/logo-dark.svg";
import logoutArrow from "../assets/icon/logoutArrow.png";
import { RxCross1 } from "../components/common/Icons";
const inter = Inter({ subsets: ["latin"] });

// Removed Export For Using State
const metadata = {
  title: "Caps AI",
  description: "Free AI Subtitle Generator",
};

export const sidebarContext = createContext();

const auth = getAuth(app);

export default function RootLayout({ children, pageProps }) {
  const { theme, systemTheme, setTheme } = useTheme();

  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    setRefresh((prev) => prev + 1);
  }, [theme]);

  useEffect(() => {
    const hour = new Date().getHours();

    // If the user system theme is detected, prioritize it over time-based theme
    // if (systemTheme === "dark") {
    //   setTheme("dark");
    // } else if (systemTheme === "light") {
    //   setTheme("light");
    // } else {
    // Time-based theme logic: Set to dark after 7 PM, light otherwise

    if (hour >= 19 || hour <= 6) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
    // }
  }, [theme]);

  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState();
  const [user, setUser] = useState(null);
  const [video, setVideo] = useState("");

  const pathname = usePathname();
  const router = useRouter();
  const auth = getAuth(app);
  const { userData, loading, error } = useUserData(user?.uid);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        setUser(user);
      } else {
        setLoggedIn(false);
        setUser(null);
      }
      setVideo(sessionStorage.getItem("video") || "");
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setVideo(sessionStorage.getItem("video") || "");
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const [anchor, setAnchor] = useState(null);

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, []);
  const calculateWidth = (videomins) => {
    if (videomins === 0) return 0;
    if (videomins <= 1) return 33 * videomins;
    if (videomins <= 2) return 33 + 33 * (videomins - 1);
    return 66 + 34 * (videomins - 2);
  };

  const getBarStyle = (videomins) => {
    const backgroundColor =
      videomins <= 2
        ? videomins <= 1
          ? "bg-red-500"
          : "bg-[#00BE13]"
        : "bg-[#00BE13]";
    const width = calculateWidth(videomins);
    return { backgroundColor, width: `${width}%` };
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        setUser(user);

        // Check if the user has already been redirected
        const redirected = sessionStorage.getItem("redirected");

        if (!redirected && pathname === "/") {
          sessionStorage.setItem("redirected", "true");
          router.push("/projects");
        }
      } else {
        setLoggedIn(false);
        setUser(null);
        sessionStorage.removeItem("redirected"); // Clear redirection status on logout
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  // User-agent detection for Instagram or Facebook browser
  // useEffect(() => {
  //   const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  //   const isInstagram = userAgent.includes("Instagram");
  //   const isFacebook = userAgent.includes("FB");

  //   if (/android/i.test(userAgent) && (isInstagram || isFacebook)) {
  //     // Create a download link and auto-click
  //     const link = document.createElement("a");
  //     link.href = "https://capsai.co/";
  //     link.target = "_blank";
  //     link.download = true;
  //     link.textContent = "Please wait. Proceed to Chrome";
  //     document.body.appendChild(link);
  //     link.click();
  //   }
  // }, []);

  return (
    <html lang="en">
      <head>
        {/* <link
          href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
          rel="stylesheet"
        /> */}
        {/* <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Black+Han+Sans&family=Cinzel&family=Luckiest+Guy&family=Montserrat:wght@900&family=Rubik+One&family=Rubik+Glitch&family=SF+Pro+Display&family=Work+Sans:wght@500&family=Chewy&display=swap"
          rel="stylesheet"
        /> */}
       <link
  href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Black+Han+Sans&family=Cinzel&family=Luckiest+Guy&family=Montserrat:wght@900&family=Rubik+One&family=Rubik+Glitch&family=SF+Pro+Display&family=Work+Sans:wght@500&family=Chewy&family=Monoton&family=Aboreto&family=Noto+Color+Emoji&family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&family=Shojumaru&family=Zilla+Slab+Highlight:wght@400;700&display=swap"
  rel="stylesheet"
/>


        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "nmzds8jd41");
          `,
          }}
        />

        <title>CapsAI</title>
        <meta name="description" content={metadata.description} />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.className} min-h-screen dark:bg-[#121214]`}
        key={refresh}
      >
        <div className="animation-container"></div>
        <ThemeProvider attribute="class" defaultTheme="light">
          <SessionProvider session={pageProps?.session}>
            <sidebarContext.Provider
              value={{
                open,
                setOpen,
                loggedIn,
                setLoggedIn,
                user,
                video,
                setVideo,
              }}
            >
              {" "}
              <Toaster />
              {open && (
                <div
                  className="fixed inset-0 bg-[#29292B] opacity-70 z-40"
                  onClick={() => setOpen(false)}
                ></div>
              )}
              <div
                className={`md:hidden fixed top-0 left-0 ${
                  open ? "visible" : "-translate-x-[50rem] invisible"
                } flex flex-col gap-7 h-screen w-[80%] z-50 bg-transperant  dark:bg-[#29292B] dark:border-[#29292B] duration-300 p-5 pl-7 sm:pl-15`}
              >
                <div className="text-black flex justify-between items-center">
                  <Link href="/">
                    <Image
                      width={150}
                      height={60}
                      src={theme !== "dark" ? logoDark : logo}
                      alt="Logo"
                    />
                  </Link>
                  <button
                    onClick={() => setOpen(false)}
                    className="bg-tertiary rounded"
                  >
                    <RxCross1
                      className="font-bold text-xl h-[35px] w-[35px] p-[8px] dark:text-white dark:bg-[#FFFFFF0F] dark:border dark:border-[#29292B] rounded-lg"
                      style={{
                        boxShadow:
                          theme === "dark"
                            ? "-13px 8px 18px 0px #FFFFFF29 inset"
                            : "",
                      }}
                    />
                  </button>
                </div>

                <div className="mt-[50px] flex flex-col gap-7">
                  {loggedIn ? (
                    <>
                      <Link href="/projects">My folder</Link>
                      <Link href="/pricing">Increase min</Link>
                      <Link href="/feedback">Feedback</Link>
                    </>
                  ) : (
                    <>
                      <Link href="/pricing">Pricing</Link>
                      <Link href="/#features">Features</Link>
                    </>
                  )}
                </div>

                {loggedIn && (
                  <div className="h-full flex flex-col justify-end items-center py-4">
                    <div className="text-stone-800 dark:text-[#EDEDED]">
                      <span className="font-semibold mr-2">
                        {userData ? userData.videomins : 5}
                      </span>
                      <span className="text-stone-600 dark:text-[#EDEDED]">
                        mins remaining
                      </span>
                    </div>
                    <div className="w-[200px] bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className={`h-2 rounded-full ${
                          userData?.videomins <= 2
                            ? userData.videomins === 0
                              ? "bg-red-500"
                              : "bg-[#00BE13]"
                            : getBackgroundColor(userData?.videomins)
                        }`}
                        style={{
                          width: `${
                            userData
                              ? userData.videomins <= 2
                                ? userData.videomins * 33
                                : 66 + 34 * (userData.videomins - 2)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                    <div className="border border-stone-300 dark:border-[#FFFFFF14] mt-3 rounded-full p-2 flex items-center justify-between w-[208px]">
                      <div className="flex items-center">
                        {userData ? (
                          <Image
                            width={25}
                            height={25}
                            src={userData.image}
                            alt="User"
                            className="rounded-full object-cover"
                          />
                        ) : (
                          <div className="font-semibold py-1 px-2 text-white rounded-full bg-gray-800">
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
                      </div>
                      <Link
                        href="/"
                        className="flex items-center gap-1 cursor-pointer"
                        onClick={handleLogout}
                      >
                        <p className="text-stone-700 dark:text-white font-medium">
                          Logout
                        </p>
                        <Image
                          src={logoutArrow}
                          alt="Logout"
                          style={{
                            filter: theme === "dark" ? "invert(1)" : "",
                          }}
                        />
                      </Link>
                    </div>
                    <div className="space-x-3 text-[12px] mt-2">
                      <Link href="/terms-conditions" className="text-[#72727]">
                        Terms & Conditions
                      </Link>
                      <Link href="/privacy-policy" className="text-[#72727]">
                        Privacy Policy
                      </Link>
                    </div>
                  </div>
                )}

                {!loggedIn && (
                  <Button
                    name="Get Started"
                    buttonColor={
                      theme !== "dark"
                        ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                        : "bg-black"
                    }
                    onClick={() => router.push("/login")}
                  />
                )}
              </div>
              {/* {loggedIn ? <Adpopup /> : <div></div>} */}
              <Navbar />
              <div className="">
                <div className="w-full h-1px bg-[#29292B]"></div>
              </div>
              {children}
            </sidebarContext.Provider>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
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
