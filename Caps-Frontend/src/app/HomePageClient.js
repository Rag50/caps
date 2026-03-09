"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useTheme } from 'next-themes';
import { isMobile } from 'react-device-detect';
import { getCookie, setCookie } from '../utils/cookieUtil';
import { createAccessToken } from '../apis/userApis';
import MaintenanceModal from '../components/MaintenanceModal/MaintenanceModal';

export default function HomePageClient() {
  const { data: session } = useSession();
  const { theme } = useTheme();
  const [showAppBar, setShowAppBar] = useState(false);
  const [appbarcolor, setAppbarcolor] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false); // Show by default, user can close it
  
  // This hook is kept for functional consistency, but CSS is preferred for responsiveness.
  const [isClientMobile, setIsClientMobile] = useState(false);
  useEffect(() => {
    setIsClientMobile(isMobile);
  }, []);
  
  // Effect for handling access token creation
  useEffect(() => {
    const accessToken = getCookie("accessToken");
    if (!session || accessToken) return;
    
    const fetchData = async () => {
      const sessionId = getCookie("sessionId");
      const body = {
        iss: "https://accounts.google.com",
        azp: process.env.NEXT_PUBLIC_CLIENT_ID,
        aud: process.env.NEXT_PUBLIC_CLIENT_ID,
        email: session.user?.email,
        email_verified: true,
        name: session.user?.name,
        picture: session.user?.image,
        sessionId,
        identity: "google",
        ref: "/",
        role: "consumer",
        context: "app",
      };

      try {
        const loginData = await createAccessToken(body);
        const newAccessToken = loginData?.result?.accessToken?.id;
        if (newAccessToken) {
          setCookie("accessToken", newAccessToken);
        }
      } catch (error) {
        console.error("Failed to create access token:", error);
      }
    };
    fetchData();
  }, [session]);

  // Effect for handling scroll events to show/hide the mobile app bar
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const headerHeight = document.querySelector("header")?.offsetHeight || 0;
          setShowAppBar(window.scrollY > headerHeight);
          const footer = document.querySelector("footer");
          if (footer) {
            setAppbarcolor(footer.getBoundingClientRect().top > window.innerHeight);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // This component only returns the JSX that depends on client-side state
  return (
    <>
      {/* Maintenance Modal */}
      <MaintenanceModal 
        isOpen={showMaintenanceModal} 
        onClose={() => setShowMaintenanceModal(false)} 
      />

      {/* Mobile App Bar */}
      <div
        className={`fixed z-10 flex md:hidden ${appbarcolor ? "bg-white" : "bg-[#29292B]"} dark:bg-[#29292B] bottom-0 left-0 right-0 h-17 justify-around items-center py-4 transition-transform duration-300 ${showAppBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <Link className="w-fit h-fit" href="/workspace/projects">
          <div
            className="flex w-[313px] h-[51px] justify-center items-center py-4 px-12 rounded-full"
            style={
              theme === "dark"
                ? { background: "#FFFFFF08", boxShadow: "-2px 2px 20px 0px #FFFFFFEB inset", border: "1px solid #373739" }
                : { background: "#1F1F1F", boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)" }
            }
          >
            <img
              src="https://img.icons8.com/arcade/64/bard.png"
              alt="AI icon for creating subtitles"
              className="w-[24px] h-[24px]"
            />
            <h1 className="ml-2 text-white">Start Creating Now</h1>
          </div>
        </Link>
      </div>
    </>
  );
}