"use client";
import Image from "next/image";
import { FaFacebook, FaLinkedin, RiInstagramFill } from "../common/Icons";
import logoDark from "../../assets/logo-dark.svg";
import Link from "next/link";

export default function Footer() {
  // const [theme, setTheme] = useState('light');

  return (
    <>
      {/* mobile footer */}
      <div className="md:hidden flex flex-col justify-center items-center gap-8 bg-[#1D1C20] text-white pt-14 pb-8">
        <div className="flex justify-center">
          <Image width={140} height={140} src={logoDark} alt="Image" />
        </div>

        <h1
          className="px-10 text-2xl text-center md:text-3xl md:px-0"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        >
          Save around hundreds of hours with CapsAI
        </h1>

        <div className="flex items-center justify-center gap-5">
          <IconButton
            onClick={() =>
              window.open("https://www.instagram.com/caps_ai_/", "_blank")
            }
          >
            <FaFacebook />
          </IconButton>
          <IconButton
            onClick={() =>
              window.open("https://www.instagram.com/caps_ai_/", "_blank")
            }
          >
            <RiInstagramFill />
          </IconButton>
          <IconButton
            onClick={() =>
              window.open(
                "https://www.linkedin.com/company/capsai-co/",
                "_blank"
              )
            }
          >
            <FaLinkedin />
          </IconButton>
        </div>

        <div className="items-center justify-center md:hidden">
          <h3 className="text-center md:hidden ">Powered by</h3>
          <img
            src="https://cdn.capsai.co/images/Poweredbyimages.png"
            className="w-[300px] h-full m-auto mt-2"
          />
        </div>
        <div className="flex flex-col mb-6 item-center justify-center text-center gap-[24px]">
          <Link href={"/auto-subtitle-generator"}>
            Subtitles in any language
          </Link>
          <Link href={"/instagram-video-downloader"}>Instagram Video Downloader</Link>
          <Link href={"/blog"}>Blogs</Link>
        </div>
        <div className="flex items-center justify-center gap-5 mb-2 text-sm font-light">
          <Link href={"/terms-and-conditions"} className="duration-300 ">
            Terms & Conditions
          </Link>
          <Link href={"/privacy-policy"} className="duration-300 ">
            Privacy Policy
          </Link>
          <a href="mailto:support@capsai.co" className="duration-300">
            Contact Us
          </a>
        </div>
        <div className="flex items-center flex-col">
          <Link
            href={"/video-subtitle-generator"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            AI Video Subtitle-Generator
          </Link>
          <Link
            href={"/subtitle"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            Auto-Subtitle-Generator
          </Link>
          <Link
            href={"/auto-subtitle-generator"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            Subtitles in any language
          </Link>
          <Link
            href={"/subtitle-generator"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            Free Auto Subtitle Generator
          </Link>
          <Link
            href={"/long-video-to-short-video"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            AI Long Video to Short Video
          </Link>
          <Link
            href={"/long-video-into-viral-short"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            Long Videos into Viral Shorts
          </Link>
          <Link
            href={"/clips-cutter"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            AI Clips Cutter
          </Link>
          <Link
            href={"/auto-caption-generator"}
            className="hover:text- duration-300 py-2.5 whitespace-nowrap"
          >
            AI Caption Generator
          </Link>
        </div>

        <div className="flex justify-center items-center gap-5 mb-5 text-[12px] text-[#B3B3B3] font-light">
          Made with love in 🇮🇳 - ©Copyright 2024 Capsai.co
        </div>
      </div>

      {/* desktop footer */}
      <div>
        <div className="md:flex hidden flex-col bg-[#1D1C20] text-white px-[30px] ">
          <div className="flex flex-row justify-between py-10 ">
            <div className="flex flex-col justify-between">
              {" "}
              <Image width={140} height={140} src={logoDark} alt="Image" />
              <h1 className="mt-5 text-xl ">
                Save around hundreds of hours with CapsAI
              </h1>
              <div className="mt-5 ">
                <h3 className="mb-2">Powered by</h3>
                <img
                  src="https://cdn.capsai.co/images/Poweredbyimages.png"
                  className="w-1/2 h-2/3"
                  alt="Powered by capsai"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center justify-end gap-6">
                <IconButton
                  onClick={() =>
                    window.open("https://www.instagram.com/caps_ai_/", "_blank")
                  }
                >
                  <FaFacebook />
                </IconButton>
                <IconButton
                  onClick={() =>
                    window.open("https://www.instagram.com/caps_ai_/", "_blank")
                  }
                >
                  <RiInstagramFill />
                </IconButton>
                <IconButton
                  onClick={() =>
                    window.open(
                      "https://www.linkedin.com/company/capsai-co/",
                      "_blank"
                    )
                  }
                >
                  <FaLinkedin />
                </IconButton>
              </div>
              <div className="flex flex-row w-full gap-10 mt-4">
                <div className="text-[14px] flex flex-col items-end justify-end">
                  <Link
                    href={"/clips-cutter"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    AI Clips Cutter
                  </Link>
                  <Link
                    href={"/video-subtitle-generator"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    AI Video Subtitle-Generator
                  </Link>
                  <Link
                    href={"/auto-subtitle-generator"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Auto-Subtitle-Generator
                  </Link>
                  <Link
                    href={"/instagram-video-downloader"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Instagram Video Downloader
                  </Link>
                  <Link
                    href={"/youtube-short-downloader"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Youtube short downloader
                  </Link>
                  <Link
                    href={"/subtitle"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Subtitles in any language
                  </Link>
                  <Link
                    href={"/long-video-into-viral-short"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Long Videos into Viral Shorts
                  </Link>
                </div>
                <div className="text-[14px] flex flex-col items-end">
                  <Link
                    href={"/blog"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Blogs
                  </Link>
                  <Link
                    href={"/"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Contact Us
                  </Link>

                  <Link
                    href={"/privacy-policy"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Privacy policy
                  </Link>
                  <Link
                    href={"/terms-and-conditions"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Terms & Conditions
                  </Link>
                  <Link
                    href={"/subtitle-generator"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    Free Auto Subtitle Generator
                  </Link>
                  <Link
                    href={"/long-video-to-short-video"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    AI Long Video to Short Video
                  </Link>
                  <Link
                    href={"/auto-caption-generator"}
                    className="hover:text- duration-300 py-2.5 whitespace-nowrap"
                  >
                    AI Caption Generator
                  </Link>
                </div>
              </div>
            </div>
          </div>{" "}
          <div>
            {" "}
            <hr class="border-t border-[#545454]  " />
            <div className="flex justify-center items-center gap-5 m-5 text-[12px] text-[#B3B3B3] font-light">
              Made with love in 🇮🇳 - ©Copyright 2025 Capsai.co
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function IconButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-white bg-[#000000] px-4 py-4 hover:bg-gray-800 duration-300 rounded-full text-3xl"
    >
      {children}
    </button>
  );
}

//theme toggle buttons

{
  /* <div className="flex items-center justify-center p-2 space-x-2 rounded-full">
        <span className="font-medium text-white cursor-pointer">Preferences</span>
        <div className="flex items-center p-1 space-x-2 bg-black rounded-full">
          <button
            className={`p-2 rounded-full ${theme === 'dark' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('dark')}
          >
            <Image src={theme == "light" ? MoonF : Moon} className="h-7 w-7" />
          </button>
          <button
            className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('light')}
          >
            <Image src={theme == "light" ? SunF : Sun} className="h-7 w-7" />
          </button>
          <button
            className={`p-2 rounded-full ${theme === 'system' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('system')}
          >
            <Image src={theme == "light" ? DeskF : Desk} className="h-7 w-7" />
          </button>
        </div>
      </div> */
}

//theme toggle buttons

{
  /* <div className="flex items-center justify-center p-2 space-x-2 rounded-full">
        <span className="font-medium text-white cursor-pointer">Preferences</span>
        <div className="flex items-center p-1 space-x-2 bg-black rounded-full">
          <button
            className={`p-2 rounded-full ${theme === 'dark' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('dark')}
          >
            <Image src={theme == "light" ? MoonF : Moon} className="h-7 w-7" />
          </button>
          <button
            className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('light')}
          >
            <Image src={theme == "light" ? SunF : Sun} className="h-7 w-7" />
          </button>
          <button
            className={`p-2 rounded-full ${theme === 'system' ? 'bg-gray-600' : ''}`}
            onClick={() => setTheme('system')}
          >
            <Image src={theme == "light" ? DeskF : Desk} className="h-7 w-7" />
          </button>
        </div>
      </div> */
}
