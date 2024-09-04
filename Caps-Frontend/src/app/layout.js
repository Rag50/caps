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
  title: "Free AI Subtitle Generator",
  description: "FREE | AI-powered subtitle generator",
};

export const sidebarContext = createContext();

const auth = getAuth(app);

export default function RootLayout({ children, pageProps }) {
  const { theme, systemTheme, setTheme } = useTheme();

  useEffect(() => {
    if (systemTheme === "dark") setTheme("dark");
    else if (systemTheme === "light") setTheme("light");
    else setTheme("light");
  }, [systemTheme]);

  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    setRefresh((prev) => prev + 1);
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

  return (
    <html lang="en">
      <head>
        {/* <link
          href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
          rel="stylesheet"
        /> */}
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Black+Han+Sans&family=Cinzel&family=Luckiest+Guy&family=Montserrat:wght@900&family=Rubik+One&family=Rubik+Glitch&family=SF+Pro+Display&family=Work+Sans:wght@500&family=Chewy&display=swap"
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
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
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
                  className="fixed inset-0 bg-[#00000080] opacity-70 z-40"
                  onClick={() => setOpen(false)}
                ></div>
              )}
              <div
                className={`md:hidden fixed top-0 left-0 
              ${open ? "visible" : "-translate-x-[50rem] invisible"} 
              flex flex-col gap-7 h-[100vh] 
              w-[80%] z-50 
              bg-[#FFFFFF] dark:bg-[#29292B] 
              border-r-2 dark:border-[#29292B] 
              duration-300 p-5 pl-7 sm:pl-15`}
              >
                <div className="text-black flex justify-between items-center">
                  <Link href="/" className=" ">
                    <Image
                      width={150}
                      height={60}
                      src={theme !== "dark" ? logoDark : logo}
                      alt="Image"
                    />
                  </Link>
                  <button
                    onClick={() => setOpen(false)}
                    className="bg-tertiary rounded"
                  >
                    <RxCross1
                      className="font-bold text-xl h-[35px] w-[35px] p-[8px] dark:text-white dark:bg-[#FFFFFF0F] dark:border-1 dark:border-[#29292B] rounded-lg"
                      style={{
                        boxShadow:
                          theme === "dark"
                            ? "-13px 8px 18px 0px #FFFFFF29 inset"
                            : "",
                      }}
                    />
                  </button>
                </div>

                {loggedIn ? (
                  <div className="mt-[50px] flex flex-col gap-7">
                    <Link href="/projects" className=" w-fit">
                      My folder
                    </Link>
                    <Link href="/pricing" className=" w-fit">
                      Increase min
                    </Link>
                    <Link href="/feedback" className=" w-fit">
                      Feedback
                    </Link>
                  </div>
                ) : (
                  <div className="mt-[50px] flex flex-col gap-7">
                    <Link href="/pricing" className=" w-fit">
                      Pricing
                    </Link>
                    <Link href="/" className=" w-fit">
                      Blogs
                    </Link>
                    {/* <Link href="/features" className=" w-fit">
                    How it Works
                  </Link> */}
                  </div>
                )}

                {loggedIn ? (
                  <div className="h-full flex flex-col justify-end item-center py-4">
                    <div>
                      <span className="font-semibold mr-2 text-stone-800 dark:text-[#EDEDED]">
                        {userData ? userData.videomins : 5}
                      </span>
                      <span className="text-stone-600 dark:text-[#EDEDED]">
                        mins remaining
                      </span>
                    </div>
                    {userData?.usertype === "free" ? (
                      <div className="w-[200px] bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className={`h-2 rounded-full${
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
                        ></div>
                      </div>
                    ) : (
                      <>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div
                            className={`h-2 rounded-full ${getBackgroundColor(
                              userData?.videomins
                            )}`}
                            style={{
                              width: `${getDynamicWidth(userData?.videomins)}%`,
                            }}
                          ></div>
                        </div>
                      </>
                    )}
                    <div className="border border-stone-300 dark:border-[#FFFFFF14] mt-3 rounded-full p-2 flex items-center justify-between w-[208px]">
                      <div className="flex">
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
                        className=" space-x-1 flex items-center gap-1 cursor-pointer"
                        onClick={handleLogout}
                      >
                        <p className=" text-stone-700 dark:text-white font-medium">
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
                    <div className=" space-x-3 text-[12px]">
                      <Link
                        href="/terms-conditions"
                        className=" text-[#72727] "
                      >
                        Terms & Conditions
                      </Link>
                      <Link href="/privacy-policy" className=" text-[#72727] ">
                        Privacy policy
                      </Link>
                    </div>
                  </div>
                ) : (
                  <Button
                    name={"Get Started"}
                    buttonColor={
                      theme !== "dark"
                        ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                        : "bg-black"
                    }
                    onClick={() => router.push("/login")}
                  />
                )}
                {/* <UploadVideoButton /> */}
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
