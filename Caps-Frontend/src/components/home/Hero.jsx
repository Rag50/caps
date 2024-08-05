import Link from "next/link";
import Button from "../common/Button";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
// import UploadVideoButton from "../UploadVideoButton";

export default function Hero() {
  return (
    <div>
      <div className="flex justify-center">
        <div
          className="bg-pink-100 py-1 px-6 rounded-l-full rounded-r-full overflow-hidden relative"
          style={{ width: "193px" }}
        >
          <div
            className=" flex"
            style={{
              animation: "slide 5s linear infinite", // Adjusted duration to increase speed
            }}
          >
            <div
              className="w-fit bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
              style={{
                display: "inline-block",
                whiteSpace: "nowrap",
                fontFamily: "Anton, sans-serif",
              }}
            >
              #made by GenZ for GenZ creators
            </div>
            <div
              className="w-fit bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
              style={{
                display: "inline-block",
                whiteSpace: "nowrap",
                marginLeft: "50px", // Adjust spacing as needed
                fontFamily: "Anton, sans-serif",
              }}
            >
              #made by GenZ for GenZ creators
            </div>
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 40%, white 100%)",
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
          <p>Capsai offers fast and accurate AI-powered subtitle</p>{" "}
          <p>generation for your videos</p>{" "}
        </div>
      </div>

      <div className="mt-10 flex justify-center items-center gap-6">
        <div className="hidden lg:block">
          <Button buttonType={1} name={"View Tutorial"} />
        </div>
        <Link className=" w-fit h-fit" href="/upload-video">
          <Button name={"Create video for free"} buttonColor={"bg-primary"}>
            <Image src={videoIcon} alt="Video Icon" className=" w-6 py-0.5" />
          </Button>
        </Link>
      </div>
      {/* <UploadVideoButton/> */}
    </div>
  );
}
