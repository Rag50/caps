import Link from "next/link";
import Button from "../common/Button";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
// import UploadVideoButton from "../UploadVideoButton";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { sidebarContext } from "@/app/layout";
import { useContext } from "react";
export default function Hero() {
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  console.log(user, "hero");
  return (
    <div>
      <div className="flex justify-center">
        <div
          className="bg-pink-100 py-1 px-6 rounded-l-full rounded-r-full overflow-hidden relative"
          style={{ width: "300px", }}
        >
          <div
            className=" flex"
            style={{
              animation: "slide 10s linear infinite",
              whiteSpace: "nowrap",
            }}
          >
            <div
              className="w-fit bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
              style={{
                display: "inline-block", fontFamily: "Anton, sans-serif"
              }}
            >
              #made by GenZ for GenZ creators #made by GenZ for GenZ creators
            </div>
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 0%, rgba(255,255,255,0) 10%, rgba(255,255,255,0) 90%, white 100%)",
            }}
          ></div>
        </div>
        <style jsx>{`
          @keyframes slide {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </div>

      <div className="mt-5 ">
        <h1
          className="text-3xl md:text-5xl lg:text-6xl text-slate-800 text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Instantly Craft Your Reels
        </h1>
        <h1
          className="lg:mt-5 text-3xl md:text-5xl lg:text-6xl text-slate-800 text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          with{" "}
          <span
            className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            AI Brilliance!
          </span>
          <span className=" text-5xl mb-1"> ✨ </span>
        </h1>
      </div>

      <div className="mt-4 lg:mt-7 flex justify-center">
        <div className=" md:text-lg text-secondary text-center px-5">
          <p>Capsai offers fast and accurate AI-powered </p>
          <p>subtitle generation for your videos</p>{" "}
        </div>
      </div>

      <div className="mt-10 flex justify-center items-center gap-6">
        <div className="hidden lg:block">
          <Button buttonType={1} name={"View Tutorial"} />
        </div>
        {user ? (
          <Link className=" w-fit h-fit" href="/upload-video">
            {/* <Button name={"Create video for free"} buttonColor={"bg-primary"}>
            <Image src={videoIcon} alt="Video Icon" className=" w-6 py-0.5" />
          </Button> */}


            <div
              className="flex w-[255px] h-[56px] justify-center items-center py-4 px-9 bg-[#1F1F1F] rounded-full"
              style={{
                background: "#1F1F1F",
                boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
              }}
            >
              <div className="">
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
        ) : (
          <>
            <Link className=" w-fit h-fit" href="/login">
              <div
                className="flex w-[255px] h-[56px] justify-center items-center py-4 px-9 bg-[#1F1F1F] rounded-full"
                style={{
                  background: "#1F1F1F",
                  boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                }}
              >
                <div className="">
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

                <h1 className="text-white ml-2">Login First</h1>
              </div>

            </Link>
          </>
        )}
      </div>
    </div>
  );
}
