"use client";

import { useEffect } from "react";
import CardSection1 from "../components/home/CardSection1";
import CardSection2 from "../components/home/CardSection2";
import CardSection3 from "../components/home/CardSection3";
import Footer from "../components/home/Footer";
import Hero from "../components/home/Hero";
import ImageList from "../components/home/ImageList";
import { useSession } from "next-auth/react";
import { getCookie, setCookie } from "../utils/cookieUtil";
import { createAccessToken } from "../apis/userApis";
import LogoListOfCompanys from "../components/home/CustoemrLogosSection";
import ellipseImage from "../assets/home/Group 1686552836 (1).png";
export default function Home() {
  const { data: session } = useSession();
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
        console.log("login token created");
      }
    };

    fetchData();
  }, [session]);
  return (
    <div>
      <div className="md:mx-24 lg:mx-32 md:mb-16 mb-0">
        <header
          className="mt-20 md:mb-25 mb-0 flex flex-col justify-center items-center bg-center bg-no-repeat bg-contain"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dczcbvfux/image/upload/v1724612453/Group_1686552836_1_bvc7gg.png')",
          }}
        >
          <Hero />

          <ImageList />
        </header>
        {/* <div className="mt-10 flex flex-col font-[20px] items-center justify-center py-16">
          <h1 className=""
            style={{
              fontFamily: "Gilroy",
             
              fontWeight: 600,
              lineHeight: "29.4px",
              textAlign: "center",
              marginBottom: "42px",
            }}
          >
            Trusted by top teams & creators at
          </h1>
          <LogoListOfCompanys />
        </div> */}
      </div>
      <div className="dark:bg-[#121214] h-fit">
        <div className="dark:bg-[url('/assets/dark-mode/common-bg.png')] dark:bg-no-repeat dark:bg-cover">
          <div
            className="pt-20 flex flex-col lg:gap-16 gap-8 md:mx-24 lg:mx-32 pb-16"
            id="features"
          >
            <CardSection1 />
            <CardSection2 />
            <CardSection3 />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
