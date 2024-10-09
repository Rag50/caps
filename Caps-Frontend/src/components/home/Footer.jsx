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
  const { systemTheme, theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-8 bg-[#1D1C20] text-white py-20">
      <button className="flex justify-center">
        <Image width={140} height={140} src={logoDark} alt="Image" />
      </button>

      <h1 className="hidden lg:block text-center text-3xl">
        Save around hundreds of hours with CapsAI
      </h1>

      <h1 className="lg:hidden text-center text-2xl">
        Save around hundreds of hours with CapsAI
      </h1>

      {/* <div className="flex items-center justify-center space-x-2 p-2  rounded-full">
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
      </div> */}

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
            window.open("https://www.linkedin.com/company/capsai-co/", "_blank")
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
