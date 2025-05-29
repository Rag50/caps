"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import { Toaster } from "react-hot-toast";
import { deleteCookie } from "../../utils/cookieUtil";
import useUserData from "@/hooks/useUserData";
import { ThemeProvider, useTheme } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { VideoProvider } from "../../context/videoContext";
import { ExportProvider } from "../../context/exportContext";
import Navbar from "../common/Navbar";
import SidebarMenu from "../common/SidebarMenu";
import { isMobile } from "react-device-detect";

export const sidebarContext = createContext();

export default function ClientLayout({ children, pageProps }) {
  const { theme, systemTheme, setTheme } = useTheme();
  const [refresh, setRefresh] = useState(0);
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState();
  const [user, setUser] = useState(null);
  const [video, setVideo] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const auth = getAuth(app);
  const { userData, loading, error } = useUserData(user?.uid);

  useEffect(() => {
    setRefresh((prev) => prev + 1);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hour = new Date().getHours();
      const preferredTheme =
        systemTheme || (hour >= 19 || hour <= 6 ? "dark" : "light");

      if (theme !== preferredTheme) {
        setTheme(preferredTheme);
      }
    }
  }, [systemTheme, theme, setTheme]);

  useEffect(() => {
    if (typeof document !== "undefined" && theme) {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        setUser(user);
        if (typeof sessionStorage !== "undefined") {
          setVideo(sessionStorage.getItem("video") || "");
        }
      } else {
        setLoggedIn(false);
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (typeof sessionStorage !== "undefined") {
      setVideo(sessionStorage.getItem("video") || "");
    }
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");
    signOut(auth);
  }, [auth]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        setUser(user);

        if (typeof sessionStorage !== "undefined") {
          const redirected = sessionStorage.getItem("redirected");

          if (!redirected && pathname === "/") {
            sessionStorage.setItem("redirected", "true");
            router.push("/workspace/projects");
          }
        }
      } else {
        setLoggedIn(false);
        setUser(null);
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.removeItem("redirected");
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router, auth]);

  useEffect(() => {
    if (typeof window !== "undefined") {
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
    }
  }, [loggedIn, router]);

  const hideNavbarRoutes = [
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
  ];

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;

  return (
    <div className="animation-container">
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
                {!shouldHideNavbar && <Navbar />}
                <div className="">
                  <div className="w-full h-1px bg-[#29292B]"></div>
                </div>
                {children}
              </sidebarContext.Provider>
            </SessionProvider>
          </ThemeProvider>
        </VideoProvider>
      </ExportProvider>
    </div>
  );
}
