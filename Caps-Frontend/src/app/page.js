// page.js

"use client";

import { useEffect, useState } from "react";
import nextDynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect"; // This import is okay with the useEffect pattern below

// Import your components
import CardSection1 from "../components/home/CardSection1";
import CardSection2 from "../components/home/CardSection2";
import CardSection3 from "../components/home/CardSection3";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import ImageList from "../components/home/ImageList";
import Review from "../components/home/reviews";
import HowitworksSection from "../components/home/HowitworksSection";
import LogoListOfCompanys from "../components/home/CustoemrLogosSection";
import CTAfooter from "@/components/home/CTAfooter";

// Import assets
import { getCookie, setCookie } from "../utils/cookieUtil";
import { createAccessToken } from "../apis/userApis";
import languageSupport from "../assets/home/languageSupport.svg";

// Dynamically import Lottie to prevent SSR issues
const Lottie = nextDynamic(() => import("lottie-react"), {
  ssr: false,
  loading: () => <div className="w-6 h-6 bg-gray-300 rounded animate-pulse"></div>
});

// Dynamically import animation data to prevent SSR issues
const getAnimationData = () => import("../assets/exportanimation.json");

export const dynamic = "force-dynamic";

export default function Home() {
  const { data: session } = useSession();
  const { theme } = useTheme();
  const [showAppBar, setShowAppBar] = useState(false);
  const [appbarcolor, setAppbarcolor] = useState(false);
  const [animationData, setAnimationData] = useState(null);
  
  // This state management for mobile detection is the correct pattern
  const [isClientMobile, setIsClientMobile] = useState(false);

  // This useEffect correctly sets the mobile status only on the client side,
  // preventing the server-side rendering error.
  useEffect(() => {
    setIsClientMobile(isMobile);
  }, []);

  // Load animation data on client side
  useEffect(() => {
    const loadAnimationData = async () => {
      try {
        const data = await getAnimationData();
        setAnimationData(data.default);
      } catch (error) {
        console.error('Failed to load animation data:', error);
      }
    };
    
    loadAnimationData();
  }, []);

  // This useEffect handles session and cookie logic, which is fine as it runs client-side.
  useEffect(() => {
    const fetchData = async () => {
      const accessToken = getCookie("accessToken");
      const sessionId = getCookie("sessionId");
      if (session && !accessToken) {
        const body = {
          iss: "https://accounts.google.com",
          azp: process.env.NEXT_CLIENT_ID,
          aud: process.env.NEXT_CLIENT_ID,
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

        const loginData = await createAccessToken(body);
        const newAccessToken = loginData?.result?.accessToken?.id;
        setCookie("accessToken", newAccessToken);
      }
    };

    fetchData();
  }, [session]);

  // *** FIX and IMPROVEMENT ***
  // We've combined the two scroll-related useEffects into one for better performance and readability.
  // This single hook now manages both the floating app bar's visibility and color change.
  useEffect(() => {
    // A single guard clause ensures none of this runs on the server.
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const handleScroll = () => {
      // Logic for showing the bottom app bar
      const headerHeight = document.querySelector("header")?.offsetHeight || 0;
      setShowAppBar(window.scrollY > headerHeight);

      // Logic for changing the app bar color when near the footer
      const footer = document.querySelector("footer");
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        setAppbarcolor(footerTop > window.innerHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // The cleanup function removes the single event listener.
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // The empty dependency array means this effect runs only once after the initial render.


  return (
    <div>
      <div className="md:pt-20 pt-1 w-full bg-[linear-gradient(282.98deg,rgba(231,255,238,0.4)_2.46%,rgba(229,234,255,0.4)_51.52%,rgba(251,230,243,0.4)_95.11%)]">
        <div className="w-full h-full">
          <div className="relative">
            <Image
              src="https://capsaistore.blob.core.windows.net/capsaiassets/images/image11.svg"
              alt="Top Decoration"
              className="absolute top-0 right-0 md:block hidden md:w-[286px] md:h-[175px]"
              width={285}
              height={100}
            />
            <Image
              src="https://capsaistore.blob.core.windows.net/capsaiassets/image1.svg"
              alt="Bottom Decoration"
              className="absolute bottom-0 left-0 md:block hidden md:w-[286px] md:h-[160px]"
              width={285}
              height={100}
            />
            <Hero />
          </div>
          <div className="flex flex-col items-center mt-5 md:mx-24 lg:mx-32">
            <ImageList />
          </div>
        </div>
      </div>

      <div className="dark:bg-[#121214] dark:bg-[url('/assets/dark-mode/common-bg.png')] dark:bg-no-repeat dark:bg-cover">
        <div className="flex flex-col justify-center items-end py-10 mt-10">
          <LogoListOfCompanys />
          <Image
            src={languageSupport}
            alt="Image"
            className="md:mr-12 mr-4 md:w-[316px] md:h-[65px] w-[180px] h-[35px]"
          />
        </div>

        <div className="flex flex-col justify-center items-center w-full md:mb-20 md:mx-30">
          <div
            className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 ${
              isClientMobile ? "w-[110px]" : "w-[130px]"
            } px-2 rounded-full`}
          >
            <div
              className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E] font-semibold text-center ${
                isClientMobile ? "text-[14px]" : "text-[18px]"
              }`}
            >
              How it works
            </div>
          </div>
          <HowitworksSection bgimageget={""} isHome={true} />
        </div>

        <div className="flex flex-col gap-8 pt-10 pb-5 md:pt-0 lg:gap-16 md:mx-24 lg:mx-32 md:pb-10" id="features">
          <CardSection1 />
          <CardSection2 />
          <CardSection3 />
        </div>

        <div className="flex flex-col gap-4 pt-5 pb-16 mx-5 md:pt-10 lg:gap-8 md:mx-24 lg:mx-32">
          <div
            className="md:text-[32px] text-[24px] md:text-start text-center"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Trusted by <span className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]">10,000+</span> Creators Across India
          </div>
          <Review />
        </div>
      </div>

      <div className="px-4 mx-0 mb-20 md:px-20 md:mx-14">
        <CTAfooter />
      </div>

      <footer>
        <Footer />
      </footer>

      {/* Mobile-only bottom navigation bar */}
      <div
        className={`fixed flex md:hidden ${appbarcolor ? "bg-white" : "bg-[#29292B]"} dark:bg-[#29292B] bottom-0 left-0 right-0 h-17 justify-around items-center py-4 transition-transform duration-300 ${showAppBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <Link className="w-fit h-fit" href="/upload-video">
          <div
            className="flex w-[313px] h-[51px] justify-center items-center py-4 px-12 rounded-full"
            style={
              theme === "dark"
                ? {
                    background: "#FFFFFF08",
                    boxShadow: "-2px 2px 20px 0px #FFFFFFEB inset",
                    border: "1px solid #373739",
                  }
                : {
                    background: "#1F1F1F",
                    boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                  }
            }
          >
            {animationData && (
              <Lottie
                options={{
                  loop: true,
                  autoplay: true,
                  animationData: animationData,
                  rendererSettings: {
                    preserveAspectRatio: "xMidYMid slice",
                  },
                }}
                height={24}
                width={24}
              />
            )}
            <h1 className="ml-2 text-white">Start Creating Now</h1>
          </div>
        </Link>
      </div>
    </div>
  );
}