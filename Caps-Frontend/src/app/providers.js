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
import { app } from "../utils/firebaseConfig";
import { isMobile } from "react-device-detect";

// A simple loader component to show while checking authentication
const FullScreenLoader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <p>Loading...</p> {/* You can replace this with a nice spinner */}
  </div>
);


export function Providers({ children }) {
  const { theme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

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

  // Determine if the current route is public
  const isPublicPage = useMemo(() => publicRoutes.some(route => {
    if (route === '/') return pathname === route;
    return pathname.startsWith(route);
  }), [pathname, publicRoutes]);

  const [user, setUser] = useState(null);
  // Do not block loading on public pages
  const [loading, setLoading] = useState(!isPublicPage);
  const { userData } = useUserData(user?.uid);


  useEffect(() => {
    let unsubscribe = () => { };

    const initAuth = async () => {
      try {
        const { getAuth, onAuthStateChanged } = await import("firebase/auth");
        const auth = getAuth(app);
        unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user || null);
          setLoading(false);
        });
      } catch (error) {
        console.error("Failed to load Firebase Auth", error);
        setLoading(false);
      }
    };

    initAuth();

    return () => unsubscribe();
  }, []);

  // --- THIS IS THE UPDATED LOGIC ---
  useEffect(() => {
    if (loading) {
      return; // Wait until authentication check is complete
    }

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

  }, [user, loading, pathname, router, isPublicPage]);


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
