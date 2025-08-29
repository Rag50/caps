"use client";

import { useState, useEffect, useMemo } from "react";
import { SessionProvider } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Toaster } from "react-hot-toast";
import { AppProvider } from '@/context/AppContext';

// Import your own contexts
import { SidebarProvider } from '@/context/SidebarContext';
import { VideoProvider } from "../context/videoContext";
import { ExportProvider } from "../context/exportContext";
import { useAppContext } from '@/context/AppContext';

// Import components
import Navbar from "../components/common/Navbar";
import SidebarMenu from "../components/common/SidebarMenu";

// Import hooks and utilities
import useUserData from "@/hooks/useUserData";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import { isMobile } from "react-device-detect";
import LoginPage from "./login/page";

const auth = getAuth(app);

// A simple loader component to show while checking authentication
const FullScreenLoader = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading...</p> {/* You can replace this with a nice spinner */}
    </div>
);


export function Providers({ children }) {
  const { theme } = useTheme();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { userData } = useUserData(user?.uid);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user || null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const publicRoutes = useMemo(() => [
    '/',
    '/pricing',
    '/feedback',
    '/privacy-policy',
    '/terms-and-conditions',
    '/blog', // This will now match /blog/anything
    '/youTube-short-downloader',
    '/youTube-thumbnail-downloader',
    '/instagram-reels-downloader'
  ], []);

  // --- THIS IS THE UPDATED LOGIC ---
  useEffect(() => {
    if (loading) {
      return; // Wait until authentication check is complete
    }

    // UPDATED CHECK: Handle nested routes correctly
    const isPublicPage = publicRoutes.some(route => {
      // Use exact match for the homepage
      if (route === '/') {
        return pathname === route;
      }
      // Use startsWith for all other routes to include their sub-paths
      return pathname.startsWith(route);
    });

    // Rule 1: If user is not logged in and tries to access a private page
    // if (!isPublicPage && !user) {
    //   router.push('/login');
    // }

    // Rule 2: If user is logged in and is on the homepage, redirect to dashboard
    if (user && pathname === '/') {
      // Use a small delay to prevent redirect loops during logout
      const timeoutId = setTimeout(() => {
        router.push('/workspace/projects');
      }, 100);
      
      return () => clearTimeout(timeoutId);
    }

  }, [user, loading, pathname, router, publicRoutes]);


  const hideNavbarRoutes = useMemo(() => [
    "/projects", "/workspace", "/edit-video", "/onboarding",
    "/onboarding/projects", "/onboarding/pricing", "/workspace/projects",
    "/workspace/help", "/workspace/pricing", "/workspace/dashboard",
    "/workspace/referEarn", "/workspace/p",
  ], []);

  const shouldHideNavbar = hideNavbarRoutes.some(route => pathname.startsWith(route)) && !isMobile;
  
  if (loading) {
    return <FullScreenLoader />;
  }

  return (
    <AppProvider>
    <SessionProvider>
      <ExportProvider>
        <VideoProvider>
          <SidebarProvider>
            <Toaster />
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
