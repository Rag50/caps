"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { SessionProvider } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Toaster } from "react-hot-toast";
import { AppProvider } from '@/context/AppContext';

// Import your own contexts
import { SidebarProvider } from '@/context/SidebarContext'; // Using your own context
import { VideoProvider } from "../context/videoContext";
import { ExportProvider } from "../context/exportContext";

// Import components that need client-side data
import Navbar from "../components/common/Navbar";
import SidebarMenu from "../components/common/SidebarMenu";

// Import hooks and utilities
import useUserData from "@/hooks/useUserData";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import { deleteCookie } from "../utils/cookieUtil";
import { isMobile } from "react-device-detect";

const auth = getAuth(app);

export function Providers({ children }) {
  // All your state and hooks are moved here
  const { theme } = useTheme();
  const [user, setUser] = useState(null);
  const { userData } = useUserData(user?.uid);
  const pathname = usePathname();
  const router = useRouter();

  // Your existing useEffect and other hooks remain here
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        if (pathname === "/") {
            router.push("/workspace/projects");
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [pathname, router]);

  const hideNavbarRoutes = useMemo(() => [
    "/projects", "/workspace", "/edit-video", "/onboarding",
    "/onboarding/projects", "/onboarding/pricing", "/workspace/projects",
    "/workspace/help", "/workspace/pricing", "/workspace/dashboard",
    "/workspace/referEarn", "/workspace/p",
  ], []);

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;
  
  // This component now returns the nest of all your providers
  return (
    <AppProvider>
    <SessionProvider>
      <ExportProvider>
        <VideoProvider>
          <SidebarProvider>
            <Toaster />
            {/* You can now use the context from SidebarProvider */}
            {/* The SidebarMenu can now use useSidebarContext() internally */}
            <SidebarMenu userData={userData} />
            {!shouldHideNavbar && <Navbar />}
            <div className="">
              <div className="w-full h-1px bg-[#29292B]"></div>
            </div>
            {children}
          </SidebarProvider>
        </VideoProvider>
      </ExportProvider>
    </SessionProvider>
    </AppProvider>
  );
}