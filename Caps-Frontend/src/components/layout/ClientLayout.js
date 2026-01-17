"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { signOut as nextAuthSignOut } from "next-auth/react";
import { app } from "../../utils/firebaseConfig";
import { Toaster } from "react-hot-toast";
import { deleteCookie } from "../../utils/cookieUtil";
import useUserData from "@/hooks/useUserData";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";

// ✅ Step 1: Import your REAL providers, including the one from your context file
import { SidebarProvider } from "../../context/SidebarContext";
import { VideoProvider } from "../../context/videoContext";
import { ExportProvider } from "../../context/exportContext";

// Import UI Components
import Navbar from "../common/Navbar";
import SidebarMenu from "../common/SidebarMenu";

export default function ClientLayout({ children }) {
  // State management remains here
  const [user, setUser] = useState(null);
  // Initialize loggedIn as null to represent "loading" state
  const [loggedIn, setLoggedIn] = useState(null); 
  const pathname = usePathname();
  const router = useRouter();
  const auth = getAuth(app);
  const { userData } = useUserData(user?.uid);

  // ✅ Step 2: Use a SINGLE useEffect for all authentication logic
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // --- User is LOGGED IN ---
        setUser(currentUser);
        setLoggedIn(true);

        // Redirect from homepage to dashboard only once
        const redirected = sessionStorage.getItem("redirected");
        if (!redirected && pathname === "/") {
          sessionStorage.setItem("redirected", "true");
          router.push("/workspace/projects");
        }
      } else {
        // --- User is LOGGED OUT ---
        setUser(null);
        setLoggedIn(false);
        sessionStorage.removeItem("redirected");

        // Redirect from a protected subdomain to the main site if logged out
        const currentHost = window.location.hostname;
        if (currentHost === "app.capsai.co") {
          // Use window.location.href for external navigation
          window.location.href = "https://capsai.co";
        }
      }
    });

    // Cleanup the listener when the component unmounts
    return () => unsubscribe();
  }, [auth, pathname, router]); // Dependencies are stable and safe

  const handleLogout = useCallback(async () => {
    try {
      // Clear access token cookie
      deleteCookie("accessToken");
      
      // Sign out from both Firebase and NextAuth simultaneously
      await Promise.all([
        signOut(auth),
        nextAuthSignOut({ redirect: false })
      ]);
      
      // Clear any session storage
      sessionStorage.removeItem("redirected");
      
      // Force redirect to home page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      // Fallback: still redirect even if there's an error
      window.location.href = "/";
    }
  }, [auth]);

  // We can derive this without a memo hook for simplicity
  const hideNavbarRoutes = ["/workspace", "/edit-video"];

  const shouldHideNavbar = hideNavbarRoutes.some(route => pathname.startsWith(route));

  // Don't render anything until the auth state is determined
  if (loggedIn === null) {
    return <div>Loading...</div>; // Or a spinner component
  }

  return (
    // ✅ Step 3: Use your imported providers correctly
    <ExportProvider>
      <VideoProvider>
        <ThemeProvider attribute="class" defaultTheme="light">
          <SessionProvider>
            <SidebarProvider>
              <Toaster />
              {/* Pass necessary props to child components */}
              <SidebarMenu handleLogout={handleLogout} userData={userData} />
              {!shouldHideNavbar && <Navbar />}
              {children}
            </SidebarProvider>
          </SessionProvider>
        </ThemeProvider>
      </VideoProvider>
    </ExportProvider>
  );
}