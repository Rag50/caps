import Link from "next/link";
import { sidebarContext } from "@/app/layout";
import { useContext } from "react";

export default function  Hero() {
  const { loggedIn } = useContext(sidebarContext);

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
        <div className="max-w-sm mx-auto text-center text-white px-7 md:max-w-md">
          <p>
            Capsai offers fast and accurate AI-powered subtitle generation for
            your videos.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 pb-10 mt-5 md:mt-10 lg:flex-row md:gap-6">
        <div className="p-1 rounded-[36px] border border-white inline-block mb-6 mt-4">
        <Link
          className="order-1 md:order-2 w-fit h-fit"
          href={loggedIn ? "/workspace/projects" : "/onboarding/projects"}
        >
          <div
            className="ml-15 font-black bg-white gap-2 flex justify-center items-center text-black px-[49px] md:px-[75px] py-[10px] md:py-4 text-[14px] md:text-lg rounded-[32px]"
          >
            <h1 className="ml-2 font-black text-black">Start Creating Now</h1>
          </div>
        </Link>
        </div>
      </div>
    </div>
  );
}
