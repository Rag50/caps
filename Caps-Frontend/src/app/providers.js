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

// Import components
import Navbar from "../components/common/Navbar";
import SidebarMenu from "../components/common/SidebarMenu";

// Import hooks and utilities
import useUserData from "@/hooks/useUserData";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "../utils/firebaseConfig";
import { isMobile } from "react-device-detect";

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
  const [loading, setLoading] = useState(true); // 1. Add loading state for auth check
  const { userData } = useUserData(user?.uid);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // This effect now only handles setting the user state from Firebase
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user || null);
      setLoading(false); // 2. Stop loading once auth state is known
    });
    return () => unsubscribe();
  }, []); // Run only once on mount

  // 3. Define the routes that DO NOT require login
  const publicRoutes = useMemo(() => [
    '/',
    '/pricing',
    '/feedback',
    '/privacy-policy',
    '/terms-and-conditions',
    '/blog',
    '/youTube-short-downloader',
    '/youTube-thumbnail-downloader',
    '/instagram-reels-downloader'
  ], []);

  // 4. This new useEffect handles all routing logic
  useEffect(() => {
    // Wait until the authentication check is complete
    if (loading) {
      return;
    }

    const isPublicPage = publicRoutes.includes(pathname);

    // Rule 1: If user is not logged in and tries to access a private page
    if (!user && !isPublicPage) {
      router.push('/login'); // Redirect to your login page
    }

    // Rule 2: If user is logged in and is on the homepage, redirect to dashboard
    if (user && pathname === '/') {
        router.push('/workspace/projects');
    }

  }, [user, loading, pathname, router, publicRoutes]);


  const hideNavbarRoutes = useMemo(() => [
    "/projects", "/workspace", "/edit-video", "/onboarding",
    "/onboarding/projects", "/onboarding/pricing", "/workspace/projects",
    "/workspace/help", "/workspace/pricing", "/workspace/dashboard",
    "/workspace/referEarn", "/workspace/p",
  ], []);

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname) && !isMobile;
  
  // 5. While loading, show a loader to prevent screen flicker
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