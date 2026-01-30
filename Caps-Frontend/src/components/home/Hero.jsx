"use client";
import Link from "next/link";
import { useAppContext } from '@/context/AppContext';

export default function  Hero() {
  const { loggedIn } = useAppContext();

  return (
    <div className="">
      <div className="py-2 sm:py-6">
        <h1
          className="text-4xl md:text-5xl lg:text-[111px] text-[#EDEDED] text-center mt-8 md:mt-20"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          AI SUBTITLE GENERATOR
        </h1>
      </div>

      <div className="flex justify-center">
        <div className="max-w-lg mx-auto text-center text-white px-7">
          <p className="text-[14px] md:text-[20px]">
            Capsai offers fast and accurate AI-powered subtitle generation for
            your videos.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 pb-10 mt-5 md:mt-10 lg:flex-row md:gap-6">
        <div className="p-1 rounded-[1000px] border border-white/60 inline-block mb-6 mt-4">
        <Link
          className="order-1 md:order-2 w-fit h-fit"
          href={loggedIn ? "/workspace/projects" : "/onboarding/projects"}
        >
          <div
            className="ml-15 font-black bg-white gap-2 flex justify-center items-center text-black px-[49px] md:px-[75px] py-[15px] md:py-6 text-[14px] md:text-lg rounded-[1000px]"
          >
            <h1 className="ml-2 font-black text-black">Start Creating Now</h1>
          </div>
        </Link>
        </div>
      </div>
    </div>
  );
}
