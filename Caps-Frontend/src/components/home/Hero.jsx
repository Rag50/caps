import Link from "next/link";
import Button from "../common/Button";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
import YouTube from "react-youtube";
// import UploadVideoButton from "../UploadVideoButton";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { sidebarContext } from "@/app/layout";
import { useContext, useState } from "react";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";
import { Close } from "@mui/icons-material";
export default function Hero() {
  const { theme } = useTheme();
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <div className="flex justify-center md:mt-0 mt-10">
        <div
          className={`bg-gradient-to-r bg-transparent from-[#f4ddf4] via-[#D6C8B4FF ] to-[#f6d3cf] py-1 ${
            isMobile ? "w-[193px]" : "w-[256px"
          } px-6 rounded-l-full rounded-r-full overflow-hidden relative`}
        >
          {/* <div className="text-slider flex">
            <div className="gradient-text">
               Plans Starts at Rz
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none overlay"></div> */}
          <div className="flex  justify-center items-center">
            <div
              className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E] font-semibold ${
                isMobile ? "text-[14px]" : "text-[18px]"
              } `}
            >
              Free Subtitle Tool
            </div>
          </div>
        </div>
        {/* <style jsx>{`
          @keyframes slide {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .text-slider {
            animation: slide 10s linear infinite;
            white-space: nowrap;
          }

          .gradient-text {
            background: linear-gradient(to right, #d100d5, #ff9820, #ff371e);
            -webkit-background-clip: text;
            color: transparent;
            font-family: Anton, sans-serif;
          }

          .overlay {
            background: linear-gradient(
              to right,
              white 0%,
              rgba(255, 255, 255, 0) 10%,
              rgba(255, 255, 255, 0) 90%,
              white 100%
            );
          }
        `}</style> */}
      </div>
      <div className="mt-5 ">
        <h1
          className="text-3xl md:text-5xl lg:text-6xl text-slate-800 dark:text-[#EDEDED] text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Transform Your Videos
        </h1>
        <h1
          className="lg:mt-5 text-3xl md:text-5xl lg:text-6xl text-slate-800 dark:text-[#EDEDED] text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          with{" "}
          <span
            className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            AI Subtitles!
          </span>
          <span className=" text-3xl md:text-5xl mb-1">✨ </span>
        </h1>
      </div>

      <div className="mt-4 lg:mt-7 flex justify-center">
        <div className="max-w-md md:max-w-md text-secondary dark:text-[#9898A8] text-center px-2 mx-auto">
          <p>
            Capsai offers fast and accurate AI-powered subtitle generation for
            your videos.
          </p>
        </div>

        {/* <div className="hidden md:flex md:text-lg text-secondary dark:text-[#9898A8] text-center px-5">
          <h3>Capsai offers fast and accurate AI-powered subtitle{" "} </h3> 
          <h3>{ "  "}generation for your videos.</h3>
        </div> */}
      </div>

      <div className="mt-10 flex  flex-col lg:flex-row justify-center items-center md:gap-6 gap-2">
        <div className="order-2 md:order-1">
          <button
            className={` bg-gray border-primary bg-transparent  py-3 rounded-l-full rounded-r-full  duration-300  font-semibold text-center`}
            onClick={() => openModal()}
          >
            View Tutorial
          </button>
        </div>
        <Modal isOpen={isModalOpen} onClose={closeModal} isMobile={isMobile} />

        <Link className="order-1 md:order-2 w-fit h-fit" href="/upload-video">
          {/* <Button name={"Create video for free"} buttonColor={"bg-primary"}>
            <Image src={videoIcon} alt="Video Icon" className=" w-6 py-0.5" />
          </Button> */}

          <div
            className="flex w-[255px] h-[56px] justify-center items-center py-4 px-9 rounded-full"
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
      </div>
    </div>
  );
}
const Modal = ({ isOpen, onClose, isMobile }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed  p-4 inset-0 bg-black bg-opacity-70 flex-col flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-2  max-w-3xl relative">
        {/* Close Button */}

        {/* YouTube Player */}
        <YouTube
          videoId="nBlCMpqDAvo"
          opts={{
            height: isMobile ? "420px" : "400px",
            width: isMobile ? "350px" : "500px",
          }}
        />
      </div>
      <div
        className="bg-black rounded-full mt-2 text-white p-3 pr-3 pl-3 text-2xl"
        onClick={onClose}
      >
        Close
        <Close />
      </div>
    </div>
  );
};
