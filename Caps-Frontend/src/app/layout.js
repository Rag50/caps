"use client"
import { Inter } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import Navbar from "../components/common/Navbar";
import { createContext, useCallback, useEffect, useState,useMemo } from "react";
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
import { bangers, blackHanSans, voyage, futura } from '../lib/fonts'

const inter = Inter({ subsets: ["latin"] });

export const sidebarContext = createContext();

const auth = getAuth(app);

export default function RootLayout({ children, pageProps }) {
  const { theme } = useTheme();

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
  const { userData } = useUserData(user?.uid);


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
        if (isCapsaiCo || isAppCapsaiCo) {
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
          href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:wght@400;700&family=Luckiest+Guy&family=Rubik+Glitch&family=Zilla+Slab+Highlight&family=Montserrat:wght@400;500;600;700&display=swap"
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
      </head>

      <body
        className={`${inter.className} min-h-screen ${bangers.variable} ${blackHanSans.variable} ${voyage.variable} ${futura.variable}`}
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