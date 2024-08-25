"use client";

import { useState } from "react";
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

export default function Login({ type, api }) {
  const router = useRouter();
  const auth = getAuth(app);
  const db = getFirestore(app);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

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
      }

      router.push("/upload-video");
    } catch (error) {
      console.error("Error signing up with Google: ", error);
    }
  };

  return (
    <div className="flex justify-center item-center mt-40">
      <div className="py-[42px] px-4 md:px[47px] md:py-[42px] border-2 border-tertiary shadow-md shadow-gray-300 rounded-lg  w-[352px] h-[344px]  md:w-[453px] md:h-[344px] lg:w-[453px] md:h-[357px]">
        <div
          className="text-center text-2xl font-bold text-gray-700"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          It’s{" "}
          <span
            className="text-green-500"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Free
          </span>{" "}
          to try 👍
        </div>
        <div className="text-center mt-[10px] md:mt-4 md:text-[18px] text-[16px] text-gray-700">
          No credit card required & No water mark. Click below to get started.
        </div>
        <form className="flex flex-col mt-8 mb-8" onSubmit={handleSubmit}>
          <div className="flex justify-center item-center">
            <button
              onClick={handleSignup}
              className="border border-[#1F87FC] rounded-full item-center justify-center text-[18px] flex gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold w-[300px] h-[47px] md:w-[360px] md:h-[53px] py-3 duration-300"
            >
              <Image
                src={googleIcon}
                className="bg-white rounded-full p-0.5"
                alt="Google Icon"
                width={25}
                height={25}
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
