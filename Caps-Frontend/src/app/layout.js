"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import Navbar from "../components/common/Navbar";
import MaintenanceModal from "../components/MaintenanceModal/MaintenanceModal";
import { createContext, useCallback, useEffect, useState, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import { Toaster } from "react-hot-toast";
import { deleteCookie } from "../utils/cookieUtil";
import useUserData from "@/hooks/useUserData";
import SidebarMenu from "../components/common/SidebarMenu";
import { useTheme } from "next-themes";
import Script from 'next/script';
import { isMobile } from "react-device-detect";
import { VideoProvider } from "../context/videoContext";
import { ExportProvider } from "../context/exportContext";
import { ThemeProvider } from '../context/ThemeContext';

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
  const { theme } = useTheme();

  // Maintenance modal state
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(true); // Set to true to show maintenance modal
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  useEffect(() => {
    if (theme) {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }
  }, [theme]);

  // Check maintenance mode on component mount
  useEffect(() => {
    if (isMaintenanceMode) {
      setShowMaintenanceModal(true);
    }
  }, [isMaintenanceMode]);

  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState();
  const [user, setUser] = useState(null);
  const [video, setVideo] = useState("");

  const pathname = usePathname();
  const router = useRouter();
  const { userData } = useUserData(user?.uid);

  const handleMaintenanceModalClose = () => {
    setShowMaintenanceModal(false);
  };

  useEffect(() => {
    setVideo(sessionStorage.getItem("video") || "");
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const currentHost = window.location.hostname;
      const isCapsaiCo = currentHost === "capsai.co";
      const isAppCapsaiCo = currentHost === "app.capsai.co";

      if (user) {
        setLoggedIn(true);
        setUser(user);

        const redirected = sessionStorage.getItem("redirected");
        const storedVideo = sessionStorage.getItem("video");
        if (storedVideo) setVideo(storedVideo);

        // 🚀 Redirect only from homepage if not already redirected
        if (!redirected && pathname === "/") {
          sessionStorage.setItem("redirected", "true");
          router.push("/workspace/projects");
        }

        // 🚀 Host-based redirect logic
        const targetPath = isMobile ? "/projects" : "/workspace/projects";
        if (isAppCapsaiCo) {
          router.push(`https://capsai.co${targetPath}`);
          // 💡 Comment out localhost in production:
          // router.push(`http://localhost:3004${targetPath}`);
        }

      } else {
        setLoggedIn(false);
        setUser(null);
        sessionStorage.removeItem("redirected");

        if (isAppCapsaiCo) {
          // 🔄 Send back to main site
          router.push("https://capsai.co");
          // router.push("http://localhost:3004");
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);



  const hideNavbarRoutes = useMemo(() => [
    "/projects",
    "/workspace",
    "/edit-video",
    "/onboarding",
    "/onboarding/projects",
    "/onboarding/pricing",
    "/workspace/projects",
    "/workspace/help",
    "/workspace/pricing",
    "/workspace/dashboard",
    "/workspace/referEarn",
    "/workspace/p",
  ], []);

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;

  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:wght@400;700&family=Gilroy:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <Script
          strategy="lazyOnload"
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
        <Script
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7039378945132607"
          crossOrigin="anonymous"
        />
        <title>CapsAI</title>
        <meta name="description" content={metadata.description} />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.className} min-h-screen`}
      >
        <div className="animation-container"></div>
        {/* <ExportProvider> */}
        <ExportProvider>
          <VideoProvider>
            <ThemeProvider>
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
                  {/* Maintenance Modal */}
                  <MaintenanceModal 
                    isOpen={showMaintenanceModal} 
                    onClose={handleMaintenanceModalClose} 
                  />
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