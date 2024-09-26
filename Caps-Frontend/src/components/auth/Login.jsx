"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import TextField from "./TextField";
import Button from "../common/Button";
import googleIcon from "../../assets/auth/googleIcon.svg";
import { useRouter } from "next/navigation";
import LoginFooter from "./LoginFooter";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { app } from "../../utils/firebaseConfig";
import axios from "axios";
import { useTheme } from "next-themes";
import BottomSheet from "../common/bottomsheet";
import TopRightNotification from "../common/topnotification";
export default function Login({ type, api }) {
  const router = useRouter();
  const auth = getAuth(app);
  const db = getFirestore(app);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    } catch (err) {
      console.log(err);
    }
  };
  const path = usePathname();
  console.log("path ", path);
  const handleSignIn = (provider) => {
    signIn(provider, { callbackUrl: `/upload-video` });
  };

  const handleSignup = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const additionalUserInfo = getAdditionalUserInfo(result);

      if (additionalUserInfo.isNewUser) {
        const userDoc = await setDoc(doc(db, "users", user.uid), {
          name: user.displayName,
          email: user.email,
          username: user.email.split("@")[0],
          image: user.photoURL,
          usertype: "free",
          videomins: 3,
        });
        sendWelcomeEmail(user.displayName, user.email);
      }

      router.push("/upload-video");
    } catch (error) {
      console.error("Error signing up with Google: ", error);
    }
  };

  const sendWelcomeEmail = async (userName, email) => {
    try {
      const response = await axios.post(
        "https://captioncraftbackend.lol/api/send-welcome-email",
        {
          email,
          userName,
        }
      );
    } catch (error) {
      console.error("There was an error sending the email!", error);
    }
  };
  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isInstagram = userAgent.includes("Instagram");
    const isFacebook = userAgent.includes("FB");
    const isEdge = userAgent.includes("Edg"); // Check for Edge browser
    if (/android/i.test(userAgent) && (isInstagram || isFacebook ||isEdge)) {
      // Create a download link and auto-click
      setShowBottomSheet(true);
      return;
    }
  }, []);
  const { theme } = useTheme();
  return (

    <div className="flex justify-center items-center mt-40">
     <BottomSheet isVisible={showBottomSheet} theme={theme} />
     <TopRightNotification isVisible={showBottomSheet} />
      <div
        className="p-4 sm:p-6 border-2 border-tertiary shadow-md dark:shadow-sm shadow-gray-300 dark:bg-[#1D1C20] rounded-[14px] sm:w-[450px] w-[352px]  md:w-[453px] lg:w-[453px]"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        <div
          className="text-center  mt-3 text-[28px] font-bold text-gray-700 dark:text-white"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          One Click Away
        </div>
        {/* <div className="flex text-center mt-4 text-[28px] anton-font font-bold text-gray-700 px-2 dark:text-white"  style={{ fontFamily: "Anton, sans-serif" }}>
          One Click Away
        </div> */}
        <div className=" text-center mt-4 md:text-[18px] text-[16px] text-gray-700 dark:text-white">
          Explore without limits – It’s free and easy!
        </div>
        <form className="flex flex-col gap-5 mt-4 mb-4" onSubmit={handleSubmit}>
          <div className="flex justify-center">
            <button
              onClick={handleSignup}
              className="border border-[#1F87FC] rounded-full flex gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold px-8 sm:px-12 py-3 duration-300"
            >
              <Image
                src={googleIcon}
                className=" bg-white rounded-full p-0.5"
                alt="Google Icon"
                width={20}
                height={20}
              />
              Continue with Google
            </button>
          </div>
        </form>

        <LoginFooter />
      </div>
    </div>
  );
}
