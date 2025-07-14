import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { sidebarContext } from "@/app/layout";

export default function Card() {
  const { loggedIn } = useContext(sidebarContext);

  return (
    <div className="items-center justify-center space-y-10">
      {/* 🔹 Two Cards (Emoji + Language) */}
      <div className="flex flex-col items-center justify-center mx-5 gap-9 lg:flex-row md:mx-0">
        {/* Card 1: Emoji */}
          <Image
            src="https://capsaistore.blob.core.windows.net/capsaiassets/card1.png"
            alt="Card 1"
            width={646}
            height={535}
            className="rounded-[24px]"
          />
        {/* Card 2: Languages */}
          <Image
            src="https://capsaistore.blob.core.windows.net/capsaiassets/card2.png"
            alt="Card 2"
            width={646}
            height={535}
            className="rounded-[24px]"
          />
      </div>

      {/* 🔹 Fullscreen Card */}
      <div className="relative w-[90%] rounded-[32px] pl-10 bg-gradient-to-br from-[#8ACAF9] to-[#DCEEFF] flex flex-col lg:flex-row items-center justify-between overflow-hidden mx-auto">
        {/* Left Text Content */}
        <div className="w-full sm:space-y-6 space-y-2 lg:w-[40%] mt-[24px] md:mb-24 md:ml-8 md:mt-[89px]">
          <h1
            className="text-[30px] md:text-[45px] lg:text-[56px] text-[#124D7A] sm:leading-tight sm:racking-tighter"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Increasing average <br /> viewer watch time
          </h1>
          <p className="text-[#124D7A] text-md md:text-lg pb-2 md:pb-20">
            Adding subtitles can significantly boost average viewer watch time by keeping audiences engaged – even without sound.
          </p>
          <Link
            href={loggedIn ? "/workspace/projects" : "/onboarding/projects"}
            className="inline-block bg-[#124D7A] text-white text-md font-semibold px-6 py-3 rounded-3xl"
          >
            Start Creating Now
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex justify-center w-full lg:w-[48%] lg:mt-20">
          <Image
            loading="lazy"
            src="https://capsaistore.blob.core.windows.net/capsaiassets/girl.png"
            alt="Girl"
            width={467}
            height={482}
            className="z-10 object-contain"
          />
        </div>

        {/* eye image */}
        <Image
            loading="lazy"
            src="https://capsaistore.blob.core.windows.net/capsaiassets/eye.png"
            alt="Eye"
            width={234}
            height={84}
            className="absolute object-contain z-0 -left-[15px] md:left-[600px] bottom-[184px]  md:bottom-[123px] w-[180px] h-[76px] md:w-[334px] md:h-[124px]"
          />
      </div>
    </div>
  );
}
