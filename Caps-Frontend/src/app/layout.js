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
import SidebarMenu from "../components/common/SidebarMenu";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";
import { VideoProvider } from "../context/videoContext";
const inter = Inter({ subsets: ["latin"] });

// Removed Export For Using State
const metadata = {
  title: "Caps AI",
  description: "Free AI Subtitle Generator",
};

export const sidebarContext = createContext();
export const ExportContext = createContext();
const auth = getAuth(app);

export default function RootLayout({ children, pageProps }) {
  const { theme, systemTheme, setTheme } = useTheme();

  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    setRefresh((prev) => prev + 1);
  }, [theme]);

  useEffect(() => {
    const hour = new Date().getHours();
    const preferredTheme =
      systemTheme || (hour >= 19 || hour <= 6 ? "dark" : "light");

    if (theme !== preferredTheme) {
      setTheme(preferredTheme);
    }
  }, [systemTheme, theme, setTheme]);

  useEffect(() => {
    if (theme) {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }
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
        console.log("email-user", user);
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

  //  redirection to loggedIn
  useEffect(() => {
    if (loggedIn && window.location.hostname === "capsai.co") {
      // Redirect logged-in users to app.capsai.co
      router.push(`https://app.capsai.co/projects`);
    } else if (!loggedIn && window.location.hostname === "app.capsai.co") {
      // Redirect logged-out users to capsai.co
      router.push(`https://capsai.co`);
    }
  }, []);

  const hideNavbarRoutes = ["/projects", "/edit-video"]; // Updated to /projects
  // console.log("router.pathname", pathname);
  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;
  // Add this state/function for export handling
  const [handleExportFunction, setHandleExportFunction] = useState(null);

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
        <VideoProvider>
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
                <ExportContext.Provider
                  value={{ handleExportFunction, setHandleExportFunction }}
                >
                  {" "}
                  <Toaster />
                  {open && (
                    <div
                      className="fixed inset-0 bg-[#29292B] opacity-70 z-40"
                      onClick={() => setOpen(false)}
                    ></div>
                  )}
                  <SidebarMenu
                    open={open}
                    setOpen={setOpen}
                    loggedIn={loggedIn}
                    userData={userData}
                    theme={theme}
                    handleLogout={handleLogout}
                    router={router}
                  />
                  {/* {loggedIn ? <Adpopup /> : <div></div>} */}
                  {!shouldHideNavbar && <Navbar />}
                  {/* <Navbar /> */}
                  <div className="">
                    <div className="w-full h-1px bg-[#29292B]"></div>
                  </div>
                  {children}
                </ExportContext.Provider>
              </sidebarContext.Provider>
            </SessionProvider>
          </ThemeProvider>{" "}
        </VideoProvider>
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
