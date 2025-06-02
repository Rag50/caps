"use client";

import { useEffect, useState } from "react";
import CardSection1 from "../components/home/CardSection1";
import CardSection2 from "../components/home/CardSection2";
import CardSection3 from "../components/home/CardSection3";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import ImageList from "../components/home/ImageList";
import Review from "../components/home/reviews";
import HowitworksSection from "../components/home/HowitworksSection";
import { useSession } from "next-auth/react";
import { getCookie, setCookie } from "../utils/cookieUtil";
import { createAccessToken } from "../apis/userApis";
import LogoListOfCompanys from "../components/home/CustoemrLogosSection";
import ellipseImage from "../assets/home/Group 1686552836 (1).png";
import Lottie from "react-lottie";
import animationData from "../assets/exportanimation.json";
import Image from "next/image";
import languageSupport from "../assets/home/languageSupport.svg";
import Link from "next/link";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";
import CTAfooter from "@/components/home/CTAfooter";
import AdBanner from "@/components/common/AdBanner";
export default function Home() {
  const { data: session } = useSession();
  const { theme } = useTheme();
  const [showAppBar, setShowAppBar] = useState(false);
  const [appbarcolor, setAppbarcolor] = useState(false);
  // console.log("session", session);
  useEffect(() => {
    // console.log("home session creation....");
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
          sessionId: sessionId,
          identity: "google",
          ref: "/",
          role: "consumer",
          context: "app",
        };

        // console.log("calling api");
        const loginData = await createAccessToken(body);

        const accessToken = loginData?.result?.accessToken?.id;

        setCookie("accessToken", accessToken);
        // console.log("login token created");
      }
    };

    fetchData();
  }, [session]);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined" && typeof document !== "undefined") {
        const headerHeight =
          document.querySelector("header")?.offsetHeight || 0;
        const scrollPosition = window.scrollY;

        if (scrollPosition > headerHeight) {
          setShowAppBar(true); // Show the bottom app bar
        } else {
          setShowAppBar(false); // Hide the bottom app bar
        }
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined" && typeof document !== "undefined") {
        const footer = document.querySelector("footer");
        if (footer) {
          const footerTop = footer.getBoundingClientRect().top;
          const windowHeight = window.innerHeight;

          if (footerTop <= windowHeight) {
            setAppbarcolor(false); // Footer is visible, set to black
          } else {
            setAppbarcolor(true); // Footer is not visible, set to white
          }
        }
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  return (
    <div className="">
      {" "}
      <div className="md:pt-20 pt-1 w-full bg-[linear-gradient(282.98deg,rgba(231,255,238,0.4)_2.46%,rgba(229,234,255,0.4)_51.52%,rgba(251,230,243,0.4)_95.11%)]">
        <div className=" w-full h-full">
          {/* Hero Section */}
          <div className="relative">
            {/* Top Right Image */}
            <Image
              src="https://capsaistore.blob.core.windows.net/capsaiassets/images/image11.svg"
              alt="Top Decoration"
              className="absolute top-0 right-0 md:block hidden md:w-[286px] md:h-[175px]"
              width={285}
              height={100}
            />

            {/* Bottom Left Image */}
            <Image
              src="https://capsaistore.blob.core.windows.net/capsaiassets/image1.svg"
              alt="Bottom Decoration"
              className="absolute bottom-0 left-0 md:block hidden md:w-[286px] md:h-[160px]"
              width={285}
              height={100}
            />

            <Hero />
          </div>

          {/* Image List Section */}
          <div className="mt-5 md:mx-24 lg:mx-32 flex flex-col items-center">
            <ImageList />
          </div>
        </div>
      </div>
      <div className="dark:bg-[#121214]">
        <div className="dark:bg-[url('/assets/dark-mode/common-bg.png')] dark:bg-no-repeat dark:bg-cover">
          <div className="flex flex-col mt-10 py-10 justify-center items-end">
            <LogoListOfCompanys />
            <Image
              src={languageSupport}
              alt="Image"
              className="md:mr-12 mr-4 md:w-[316px] md:h-[65px] w-[180px] h-[35px]"
            />
          </div>

          {/* how it works section */}
          <div className="flex flex-col  justify-center items-center md:mb-20 md:mx-30 w-full">
            <div
              className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 ${
                isMobile ? "w-[110px]" : "w-[130px]"
              } px-2 rounded-full`}
            >
              <div
                className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E] font-semibold text-center ${
                  isMobile ? "text-[14px]" : "text-[18px]"
                } `}
              >
                How it works
              </div>
            </div>
            <HowitworksSection bgimageget={""} isHome={true} />
          </div>

          <div
            className="pt-10 md:pt-0 flex flex-col lg:gap-16 gap-8 md:mx-24 lg:mx-32 md:pb-10 pb-5"
            id="features"
          >
            <CardSection1 />
            <CardSection2 />
            <CardSection3 />
          </div>

          {/* review section */}
          <div className="md:pt-10 pt-5 flex flex-col lg:gap-8 gap-4 md:mx-24 mx-5 lg:mx-32 pb-16">
            <div
              className="md:text-[32px] text-[24px] md:text-start text-center"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              Trusted by{" "}
              <span
                className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                10,000+
              </span>{" "}
              Creators Across India
            </div>

            <Review />
            {/* <div className="">
              <VerticalScrollingCards />
            </div> */}
          </div>
        </div>
      </div>
      <div className="md:px-20 px-4 mb-20   md:mx-14 mx-0">
        <CTAfooter />
      </div>
      <footer>
        <Footer />
      </footer>
      {/* Bottom App Bar (only for mobile) */}
      <div
        className={`fixed flex md:hidden  ${
          appbarcolor ? "bg-white" : "bg-[#29292B]"
        } dark:bg-[#29292B] bottom-0 left-0 right-0 h-17 justify-around items-center py-4 transition-transform duration-300 ${
          showAppBar ? "translate-y-0" : "translate-y-full"
        }`}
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
            <div>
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
            </div>
            <h1 className="text-white ml-2">Start Creating Now</h1>
          </div>
        </Link>
      </div>
    </div>
  );
}
