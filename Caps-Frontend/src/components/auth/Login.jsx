"use client";

import { useState, useRef, useEffect } from "react";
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

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [Otpsent, setOtpsent] = useState(false);
  // const handleSignIn = (provider) => {
  //   signIn(provider, { callbackUrl: `/upload-video` });
  // };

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

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError(""); // Clear error on change
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleEmailLogin = async () => {
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setIsLoading(true);

    try {
      const response = await axios.post("/api/sendVerificationCode-email-auth", { email });
      setIsLoading(false);
    } catch (error) {
      setMessage("Failed to send verification code.");
    }
  };

  const handleVerify = (otp) => {
    const otpValue = otp.join("");
    if (otpValue.length === 4) {
      // Mock OTP validation
      console.log("OTP Verified:", otpValue);
      router.push("/upload-video"); // Navigate to the upload video page
    } else {
      alert("Please enter all 4 digits of the OTP.");
    }
  };
  return (
    <div className="flex justify-center items-center mt-40 p-[18px] md:p-0">
      <div
        className="p-4 sm:p-6 border-2 border-tertiary shadow-md dark:shadow-sm shadow-gray-300 dark:bg-[#1D1C20] rounded-[14px] w-full max-w-[453px]"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        {" "}
        {Otpsent ? (
          <>
            <OTPComponent email={email} onVerify={handleVerify} />
          </>
        ) : (
          <>
            <div
              className="text-center mt-3 text-[28px] text-gray-700 dark:text-white"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              One Click Away
            </div>
            <div className="text-center mt-4 md:text-[18px] text-[16px] text-gray-700 dark:text-white">
              Explore without limits – It’s free and easy!
            </div>
            <div className="flex flex-col gap-4 mt-4 mb-4">
              <TextField
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter Email"
                aria-label="Email Input"
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              <button
                onClick={handleEmailLogin}
                className={`border rounded-[43px] flex justify-center items-center gap-2 bg-[#000000] text-white font-bold px-8 sm:px-12 py-3 duration-300 ${isLoading
                  ? "opacity-50 pointer-events-none"
                  : "hover:opacity-80"
                  }`}
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send Verification Code"}
              </button>
              <div className="text-center text-[#7D7D7D] text-[18px]">Or</div>
              <button
                onClick={handleSignup}
                className="border border-[#1F87FC] rounded-[43px] flex justify-center items-center gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold px-8 sm:px-12 py-3 duration-300"
                aria-label="Sign in with Google"
              >
                <Image
                  src={googleIcon}
                  className="bg-white rounded-full p-0.5"
                  alt="Google Icon"
                  width={20}
                  height={20}
                />
                Continue with Google
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const OTPComponent = ({ onVerify, resendOTP, email }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const inputsRef = useRef([]);

  const handleChange = (index, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Focus the next input if available
      if (value && index < otp.length - 1) {
        inputsRef.current[index + 1]?.focus();
      }

      setError(""); // Clear error on valid input
    }
  };

  const handleKeyUp = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 4) {
      setError("Please enter all 4 digits of the OTP.");
      return;
    }
    onVerify(otpValue); // Call the parent handler for verification
  };

  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleResendCode = () => {
    if (timer === 0) {
      setTimer(60);
      resendOTP();
    }
  };
  return (
    <>
      <div
        className="text-center mt-3 text-[28px] text-gray-700 dark:text-white"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Enter verification code
      </div>
      <div className="text-center mt-4  text-[16px] text-gray-700 dark:text-white">
        A 4-digit code has been sent to <strong>{maskEmail(email)}</strong>
      </div>
      <div className="flex flex-col gap-4 mt-4 mb-4">
        <div className="flex justify-center gap-2 mt-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyUp={(e) => handleKeyUp(index, e)}
              className="w-12 h-12 border border-gray-300 dark:border-gray-600 rounded-lg text-center text-lg dark:bg-gray-800 dark:text-white focus:outline-none focus:ring focus:ring-blue-500"
            />
          ))}
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <div className="text-[#D1D5DB] text-[16px] text-center">
          {timer > 0 ? (
            <>Resend code (00:{String(timer).padStart(2, "0")})</>
          ) : (
            <button
              onClick={handleResendCode}
              className="text-blue-500 underline hover:text-blue-700"
            >
              Resend code
            </button>
          )}
        </div>
        <button
          onClick={handleVerify}
          className={`border rounded-[43px] flex justify-center items-center gap-2 bg-[#000000] text-white font-bold px-8 sm:px-12 py-3 duration-300 ${isLoading ? "opacity-50 pointer-events-none" : "hover:opacity-80"
            }`}
          disabled={isLoading}
        >
          {isLoading ? "Verifying..." : "Submit"}
        </button>

        <LoginFooter />
      </div>
    </>
  );
};

function maskEmail(email) {
  const [localPart, domain] = email.split("@");
  if (localPart.length <= 2) {
    return `${localPart.charAt(0)}...@${domain}`;
  }
  return `${localPart.slice(0, 2)}......${localPart.slice(-1)}@${domain}`;
}
