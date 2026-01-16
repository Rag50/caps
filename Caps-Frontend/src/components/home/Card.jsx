"use client";
import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import LangugageContainer from "./LangugageContainer";

export default function Card() {
  const { loggedIn } = useAppContext();

  return (
    <div className="items-center justify-center space-y-10">
      {/* 🔹 Two Cards (Emoji + Language) */}
      <div className="flex flex-col items-center justify-center gap-8 mx-5 md:gap-16 lg:flex-row md:mx-0">
        {/* Card 1: Emoji */}
        <div className="rounded-[24px] bg-gradient-to-tr from-[#FFE3C2] to-[#FAB1FA] w-[348px] h-[340px] md:w-[630px] md:h-[600px] flex flex-col pt-0 px-6">
          {/* Image centered horizontally, no top margin */}
          <div className="flex justify-center mt-0 mb-4">
            <Image
              src="https://cdn.capsai.co/frame1%20(1).webp"
              alt="Card 1"
              width={386}
              height={283}
              sizes="(max-width: 768px) 272px, 386px"
              className="w-[272px] h-[200px] md:w-[386px] md:h-[283px]"
              quality={75}
            />
          </div>

          {/* Title with emoji, left-aligned */}
          <div className="flex items-center mb-2 ml-5 space-x-2 md:mt-9">
            <h1
              className="text-[38px] md:text-[56px] font-bold text-[#400040]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              AI Emoji Sync
            </h1>
            {/* <img
                src="https://cdn.capsai.co/enjoy.png"
                alt="Celebrate emoji"
                className="h-[38px] w-[42px] md:h-[56px] md:w-[70px]"
              /> */}
          </div>

          {/* Paragraph text, left-aligned */}
          <p className="text-[#5A005A] w-full md:w-[90%] text-[14px] md:text-[20px] font-medium leading-snug md:mt-8 ml-5">
            Let your videos speak louder with auto-timed emojis, powered by AI
            Emoji Sync
          </p>
        </div>

        {/* Card 2: Languages */}
        <LangugageContainer />
      </div>

      {/* 🔹 Fullscreen Card */}
      <div className="relative w-[90%] rounded-[24px] pl-[18px] bg-gradient-to-br from-[#8ACAF9] to-[#DCEEFF] flex flex-col lg:flex-row items-center justify-between overflow-hidden mx-auto">
        {/* Left Text Content */}
        <div className="w-full sm:space-y-6 space-y-2 lg:w-[40%] mt-[24px] md:mb-24 md:ml-8 md:mt-[89px] pr-10 md:pr-0">
          <h1
            className="text-[30px] md:text-[45px] lg:text-[56px] text-[#124D7A] sm:leading-tight sm:racking-tighter"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Increasing average <br /> viewer watch time
          </h1>
          <p className="text-[#124D7A] text-[14px] md:text-lg pb-2 md:pb-20 tracking-tight">
            Adding subtitles can significantly boost average viewer watch time
            by keeping audiences engaged – even without sound.
          </p>
          <Link
            href={loggedIn ? "/workspace/projects" : "/onboarding/projects"}
            className="inline-block bg-[#124D7A] text-white text-md font-semibold px-9 py-3 md:py-6 rounded-[1000px]"
          >
            Start Creating Now
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex justify-center w-full lg:w-[48%] lg:mt-24 md:ml-0 ml-16">
          <Image
            loading="lazy"
            src="https://cdn.capsai.co/girl.webp"
            alt="Girl"
            width={350}
            height={361}
            sizes="(max-width: 768px) 100vw, 465px"
            className="z-10 object-contain w-[280px] md:w-[467px] md:h-[482px]"
          />
        </div>

        {/* eye image */}
        <Image
          loading="lazy"
          src="https://cdn.capsai.co/eye.png"
          alt="Eye"
          width={234}
          height={84}
          className="absolute object-contain z-0 -left-[10px] md:left-[600px] bottom-[100px]  md:bottom-[169px] w-[160px] h-[76px] md:w-[334px] md:h-[124px]"
        />
      </div>
    </div>
  );
}
