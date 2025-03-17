"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider, useSession } from "next-auth/react";
import Navbar from "../components/common/Navbar";
import { createContext, useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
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
import { ExportProvider } from "../context/exportContext";
const inter = Inter({ subsets: ["latin"] });

const metadata = {
  title: { default: "Caps AI", template: "%s - Caps AI" },
  description: "Free AI Subtitle Generator",
  twitter: {
    card: "summary_large_image",
    site: "@capsai_co",
    title: "Caps AI",
    description: "Free AI Subtitle Generator",
    image: "https://capsai.co/",
  },
  keywords:
    " Auto caption generator, AI auto caption generator, best auto caption generator, Bangla auto caption generator, free auto caption generator without watermark, Instagram auto caption generator, Hindi auto caption generator free, free auto caption generator app, Urdu auto caption generator, Marathi auto caption generator, auto caption generator CapCut, auto caption generator AI, auto caption generator app, auto caption generator APK, auto caption generator app free, auto caption generator AI in Hindi, auto caption generator Adobe, auto caption generator Arabic, auto caption generator app mod APK, auto caption generator Android, automatic caption generator app, AI auto caption generator for Instagram, Adobe auto caption generator, AI auto caption generator for Instagram video, AI auto caption generator mod APK, Arabic auto caption generator, audio auto caption generator, auto caption generator mod APK, auto caption generator Bangla, auto caption generator Blink, best auto caption generator free, best auto caption generator app, Bangla auto caption generator app, best auto caption generator Reddit, best AI auto caption generator, best free auto caption generator Reddit, best free auto caption generator app, best free auto caption generator, best Hindi auto caption generator, auto caption generator Canva, auto subtitle generator Chrome extension, auto subtitle generator CapCut, auto subtitle generator Canva, auto subtitle generator Clipchamp, auto subtitle generator Chinese, automatic subtitle generator Canva, automatic subtitle generator CapCut, automatic subtitle generator Chrome, Canva auto caption generator, CapCut auto caption generator, closed caption auto generator, what does auto generated captions mean, what are auto generated captions, cartoon caption examples, caption auto generated meaning, auto generate captions Instagram, auto caption generator DaVinci Resolve, auto caption generator download, auto subtitle generator download, auto subtitle generator DaVinci Resolve free, auto subtitle generator DaVinci, automatic subtitle generator DaVinci, closed caption creator download, auto caption generator free download, auto caption generator APK download, free automatic subtitle generator download, auto caption generator for video free download, how to auto generate captions, what are auto captions, how to auto generate captions on Instagram, auto caption generator free, auto caption generator extension, auto caption generator English India, auto caption generator English Hindi, auto caption generator English, automatic subtitle generator extension, auto caption generator with emoji, auto subtitle generator Firefox extension, closed caption generator Chrome extension, auto subtitle generator After Effects, YouTube auto subtitle generator extension, English India auto caption generator, auto caption generator Hindi to English, how to auto generate captions on YouTube, how to turn on auto generated captions on YouTube, what is auto caption in Word, auto caption generator for video free without watermark, auto caption generator free Reddit, auto caption generator for photo, auto caption generator for video Hindi, auto caption generator for Instagram post, auto caption generator free AI, auto caption generator free app, auto caption generator for video free in Urdu, auto caption generator free in Hindi, free auto caption generator, free AI auto caption generator, free Hindi auto caption generator, free auto caption generator Reddit, free auto caption generator APK, free auto caption generator app for Android, free auto caption generator apps, free Urdu auto caption generator, free auto caption generator for Android, auto caption generator Gujarati, auto caption generator GitHub, auto subtitle generator Google, auto subtitle generator Google extension, AI caption generator free, IG caption generator free, auto quote generator, Gujarati auto caption generator.",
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
        // console.log("email-user", user);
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
          router.push("/workspace/projects");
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
    const currentHost = window.location.hostname;
    const isCapsaiCo = currentHost === "capsai.co";
    const isAppCapsaiCo = currentHost === "app.capsai.co";

    if (loggedIn) {
      const targetPath = isMobile ? "/projects" : "/workspace/projects";
      router.push(`https://capsai.co${targetPath}`);
      router.push(`http://localhost:3004${targetPath}`);
    } else if (!loggedIn && isAppCapsaiCo) {
      router.push("http://localhost:3004");
      router.push("https://capsai.co");
    }
  }, []);

  const hideNavbarRoutes = [
    "/projects",
    "/workspace",
    "/edit-video",
    "/workspace/projects",
    "/workspace/help",
    "/workspace/pricing",
    "/workspace/dashboard",
    "/workspace/referEarn",
    "/workspace/p",
  ]; // Updated to /projects
  // console.log("router.pathname", pathname);
  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;
  // Add this state/function for export handling
  const [handleExportFunction, setHandleExportFunction] = useState(null);

  return (
    <html lang="en">
      <head>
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
        {/* <ExportProvider> */}
        <ExportProvider>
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
                </sidebarContext.Provider>
              </SessionProvider>
            </ThemeProvider>{" "}
          </VideoProvider>{" "}
        </ExportProvider>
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
