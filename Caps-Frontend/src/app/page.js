"use client";
import dynamic from "next/dynamic";
// const Hero = dynamic(() => import("../components/home/Hero"), { ssr: false });
// const ImageList = dynamic(() => import("../components/home/ImageList"), { ssr: false });
const LogoListOfCompanys = dynamic(() => import("../components/home/CustoemrLogosSection"), { ssr: false });
const CardSection1 = dynamic(() => import("../components/home/CardSection1"), { ssr: false });
const CardSection2 = dynamic(() => import("../components/home/CardSection2"), { ssr: false });
const FAQSection = dynamic(() => import("../components/home/FAQSection"), { ssr: false });
const Card = dynamic(() => import("../components/home/Card"), { ssr: false });
const TestimonialCarousel = dynamic(() => import("../components/home/TestimonialCarousel"), { ssr: false });
const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), { ssr: false });
const Footer = dynamic(() => import("../components/home/Footer"), { ssr: false });

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";
// import CardSection1 from "../components/home/CardSection1";
// import CardSection2 from "../components/home/CardSection2";
// import CardSection3 from "../components/home/CardSection3";
// import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import ImageList from "../components/home/ImageList";
// import Review from "../components/home/reviews";
// import HowitworksSection from "../components/home/HowitworksSection";
// import LogoListOfCompanys from "../components/home/CustoemrLogosSection";
// import CTAfooter from "@/components/home/CTAfooter";
import { getCookie, setCookie } from "../utils/cookieUtil";
import { createAccessToken } from "../apis/userApis";
import languageSupport from "../assets/home/languageSupport.svg";

export default function Home() {
  const { data: session } = useSession();
  const { theme } = useTheme();
  const [showAppBar, setShowAppBar] = useState(false);
  const [appbarcolor, setAppbarcolor] = useState(false);
  const [isClientMobile, setIsClientMobile] = useState(false);

  
  useEffect(() => {
    setIsClientMobile(isMobile);
  }, []);


  useEffect(() => {
    const accessToken = getCookie("accessToken");
    if (!session || accessToken) return; // ✅ early exit if unnecessary
    
    const fetchData = async () => {
      const sessionId = getCookie("sessionId");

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


  useEffect(() => {
  if (typeof window === "undefined") return;

  let ticking = false;

  const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const headerHeight = document.querySelector("header")?.offsetHeight || 0;
          const scrollY = window.scrollY;
          setShowAppBar(scrollY > headerHeight);

          const footer = document.querySelector("footer");
          if (footer) {
            const footerTop = footer.getBoundingClientRect().top;
            setAppbarcolor(footerTop > window.innerHeight);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);



  return (
    <div className="dark:bg-black">
      <div className="relative mt-[75px] sm:mt-0 mx-3 md:mx-5 bg-center bg-no-repeat bg-cover rounded-3xl h-[393px] md:h-[781px] bg-[url('https://capsaistore.blob.core.windows.net/capsaiassets/bgmobile.png')] md:bg-[url('https://capsaistore.blob.core.windows.net/capsaiassets/Bg%20for%20the%20main%20Banner%20(3).png')]">
        <div className="w-full h-full">
          <div className="relative">
            <Hero />
          </div>
          <div className="absolute flex flex-col items-center mt-8 md:mx-0 mx-2 top-[65%] md:top-[55%] md:left-[20%]">
            <ImageList />
          </div>
        </div>
      </div>

      <div className="mt-[160px] md:mt-[390px]">
        <div className="flex flex-col items-center justify-center w-full md:mb-20 md:mx-30">
          <Card/>
        </div>
        <h1 className="text-center text-[44px] md:text-6xl px-2 md:px-0 mt-6 md:mt-[120px] leading-[1.2] md:leading-[1] tracking-[-0.02em] md:tracking-[0]" style={{ fontFamily: "Anton, sans-serif" }}>Trusted by <br className="block md:hidden"/> 10,000 + Creators Across India</h1>
        <TestimonialCarousel/>
      </div>

      <FAQSection/>

      <div className="md:mb-[120px] mb-[80px] md:mt-[120px] ">
        <CTAfooter />
      </div>

      <footer>
        <Footer />
      </footer>

      {/* Mobile-only bottom navigation bar */}
      <div
        className={`fixed z-10 flex md:hidden ${appbarcolor ? "bg-white" : "bg-[#29292B]"} dark:bg-[#29292B] bottom-0 left-0 right-0 h-17 justify-around items-center py-4 transition-transform duration-300 ${showAppBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <Link className=" w-fit h-fit" href="/upload-video">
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
              <img
                src="https://img.icons8.com/arcade/64/bard.png"
                alt="bard"
                className="w-[24px] h-[24px]"
              />
            <h1 className="ml-2 text-white">Start Creating Now</h1>
          </div>
        </Link>
      </div>
    </div>
  );
}