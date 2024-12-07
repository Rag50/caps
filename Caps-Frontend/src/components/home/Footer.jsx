import Image from "next/image";
import { FaFacebook, FaLinkedin, RiInstagramFill } from "../common/Icons";
import logo from "../../assets/logo2.png";
import logoDark from "../../assets/logo-dark.svg";
import Link from "next/link";
import Sun from "../../assets/Frame-1.svg";
import Desk from "../../assets/Frame-2.svg";
import Moon from "../../assets/Frame-3.svg";
import SunF from "../../assets/Frame-1-fade.svg";
import DeskF from "../../assets/Frame-2-fade.svg";
import MoonF from "../../assets/Frame-3-fade.svg";
import { useTheme } from "next-themes";
import { FaLinkedinIn } from "react-icons/fa6";
// import { useState } from "react";

export default function Footer() {
  // const [theme, setTheme] = useState('light');

  return (
    <>
      {/* mobile footer */}
      <div className="md:hidden flex flex-col justify-center items-center gap-8 bg-[#1D1C20] text-white py-20">
        <button className="flex justify-center">
          <Image width={140} height={140} src={logoDark} alt="Image" />
        </button>

        <h1
          className=" text-center md:text-3xl text-2xl md:px-0 px-10"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        >
          Save around hundreds of hours with CapsAI
        </h1>

        <div className="flex justify-center items-center gap-5">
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

        <div className=" md:hidden justify-center items-center">
          <h3 className="text-center md:hidden ">Powered by</h3>
          <img
            src="https://capsaistore.blob.core.windows.net/capsaiassets/Group 1686554468 1.png"
            className="w-[250px] h-full m-auto mt-2"
          />
        </div>
        <div className="flex flex-col mb-6 item-center justify-center text-center gap-[24px]">
          <Link href={"/auto-subtitle-generator"}>
            Subtitles in any language
          </Link>
          <Link href={"/auto-subtitle-generator"}>AI Podcast Editor</Link>
          <Link href={"/blog"}>Blogs</Link>
        </div>
        <div className="flex justify-center items-center gap-5 mb-2 text-sm font-light">
          <Link
            href={"/terms-and-conditions"}
            className="hover:text-secondary duration-300"
          >
            Terms & Conditions
          </Link>
          <Link
            href={"/privacy-and-policy"}
            className="hover:text-secondary duration-300"
          >
            Privacy Policy
          </Link>
          <a
            href="mailto:support@capsai.co"
            className="hover:text-secondary duration-300"
          >
            Contact Us
          </a>
        </div>

        <div className="flex justify-center items-center gap-5 mb-5 text-[12px] text-[#B3B3B3] font-light">
          Made with love in 🇮🇳 - ©Copyright 2024 Capsai.co
        </div>
      </div>

      {/* desktop footer */}
      <div>
        <div className="md:flex hidden flex-col bg-[#1D1C20] text-white px-[120px] ">
          <div className="flex flex-row py-10 justify-between ">
            <div className="flex flex-col justify-between">
              {" "}
              <Image width={140} height={140} src={logoDark} alt="Image" />
              <h1 className=" text-xl mt-5">
                Save around hundreds of hours with CapsAI
              </h1>
              <div className="mt-5 ">
                <h3 className="mb-2">Powered by</h3>
                <img
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/Group 1686554468 1.png"
                  className="w-[272px] h-[75px]"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-center items-center gap-5">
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
              <div className="flex gap-5">
                <div className="text-[14px] justify-between flex flex-col items-end">
                  <Link
                    href={"/blog"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    Blogs
                  </Link>

                  <Link
                    href={"/"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    AI Podcast Editor
                  </Link>
                  <Link
                    href={"/"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    For LinkedIn growth
                  </Link>
                  <Link
                    href={"/auto-subtitle-generator"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    Subtitles in any language
                  </Link>
                </div>
                <div className="text-[14px] flex flex-col items-end">
                  <Link
                    href={"/"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    About Us
                  </Link>
                  <Link
                    href={"/"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    Contact Us
                  </Link>

                  <Link
                    href={"/terms-and-conditions"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    Privacy policy
                  </Link>
                  <Link
                    href={"/terms-and-conditions"}
                    className="hover:text-secondary duration-300 py-2.5"
                  >
                    Terms & Conditions
                  </Link>
                </div>
              </div>
            </div>
          </div>{" "}
          <div className="mb-10">
            {" "}
            <hr class="border-t border-[#545454]  " />
            <div className="flex justify-center items-center gap-5 m-5 text-[12px] text-[#B3B3B3] font-light">
              Made with love in 🇮🇳 - ©Copyright 2024 Capsai.co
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
      className="text-white bg-primary px-5 py-5 hover:bg-gray-800 duration-300 rounded-full text-3xl"
    >
      {children}
    </button>
  );
}

//theme toggle buttons

{
  /* <div className="flex items-center justify-center space-x-2 p-2  rounded-full">
        <span className="text-white font-medium cursor-pointer">Preferences</span>
        <div className="flex items-center space-x-2 bg-black p-1 rounded-full">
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
  /* <div className="flex items-center justify-center space-x-2 p-2  rounded-full">
        <span className="text-white font-medium cursor-pointer">Preferences</span>
        <div className="flex items-center space-x-2 bg-black p-1 rounded-full">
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
