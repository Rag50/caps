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
import { v4 as uuidv4 } from "uuid";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  signInWithCustomToken,
  onAuthStateChanged,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { app } from "../../utils/firebaseConfig";
import axios from "axios";
import { useTheme } from "../../context/ThemeContext";
import BottomSheet from "../common/bottomsheet";
import TopRightNotification from "../common/topnotification";
import { getuid } from "process";
import { X } from "lucide-react";
export default function Login({ type, api, onLoginSuccess, className, isPopup }) {
  const router = useRouter();
  const auth = getAuth(app);
  const db = getFirestore(app);

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [Otpsent, setOtpsent] = useState(false);
  const [isPreviouslyLoggedIn, setisPreviouslyLoggedIn] = useState(false);
  let uid = "";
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

      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        router.push("/workspace/projects");
      }
    } catch (error) {
      console.error("Error signing up with Google: ", error);
    }
  };

  const sendWelcomeEmail = async (userName, email) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/send-welcome-email`,
        {
          email,
          userName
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

  function generateRandomUserId(length = 28) {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let randomId = "";
    for (let i = 0; i < length; i++) {
      randomId += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return randomId;
  }

  const handleEmailLogin = async () => {
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/sendVerificationCode-email-auth`,
        { email }
        /// setMessage state is not defined that is not catching the error message . 

      );
      setIsLoading(false);
      setOtpsent(true);
    } catch (error) {
      setMessage("Failed to send verification code.");
    }
  };

  const handleVerify = async (otp) => {

    const code = Number(otp);
    uid = generateRandomUserId();

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/verifyCode-email-auth`,
        { email, code, uid }
      );
      const customToken = response.data.token;

      checkUser();

      //await signInWithCustomToken(auth, customToken);
    } catch (error) {
      console.log("Invalid code. Please try again.");
    }
    //router.push("/upload-video"); // Navigate to the upload video page
  };

  function isGmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return regex.test(email);
  }

  const checkUser = async () => {
    // Check Firestore for user's email
    const usersRef = collection(db, "users"); // Replace "users" with your collection name
    const q = query(usersRef, where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // console.log("User exists in the database but is not signed in.");
      let val = isGmail(email);
      // if (val) {
      //   alert("OFF");
      // }
      setisPreviouslyLoggedIn(true);
    } else {
      const userDoc = await setDoc(doc(db, "users", email), {
        name: email.split("@")[0],
        email: email,
        username: email.split("@")[0],
        image: "https://api.dicebear.com/9.x/pixel-art/png",
        usertype: "free",
        videomins: 20,
        magicmins: 60,
      });
      let name = email.split("@")[0];
      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        router.push("/upload-video");
      }
      sendWelcomeEmail(name, email);
    }
  };

  return (
    <>
      {isPreviouslyLoggedIn && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 p-4 bg-black/50">
          <div className="relative w-[354px] max-w-full overflow-visible rounded-2xl p-[42px] sm:w-[450px]  bg-white">
            <div className="flex flex-col items-center gap-5">
              <div
                className=" px-2 text-center text-[28px]"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                Looks like your email is already linked to an account!
              </div>
              <div className="text-center text-[#6B6B6B]">
                You’ve previously logged in with this email using Google. Simply
                login again..
              </div>
              <hr style={{ border: "1px normal #f4f4f4", width: "100%" }} />

              <button
                onClick={handleSignup}
                className="w-full border border-[#1F87FC] rounded-[43px] flex justify-center items-center gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold px-8 sm:px-12 py-3 duration-300"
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
              <div
                className="cursor-pointer text-black-500 "
                onClick={() => {
                  setisPreviouslyLoggedIn(false);
                  setOtpsent(false);
                }}
              >
                Continue different email
              </div>
            </div>
          </div>
        </div>
      )}
      <div className={`flex justify-center items-center p-[18px] md:p-0 ${className || "mt-40"}`}>
        <div
          className={`p-4 sm:p-6 border-2 border-tertiary bg-white rounded-[14px] w-full max-w-[370px] sm:shadow-lg sm:max-w-[453px] ${isPopup ? 'fixed top-[40%] md:top-[20%]' : ''}`}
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
                className="relative flex justify-center items-center mt-6 text-[28px] text-gray-700 dark:text-white"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                <span>One Click Away</span>
                <div className="absolute right-0 -top-8">
                  <button
                    onClick={() => router.back()}
                    className="text-black z-50 border border-dashed"
                  >
                    <X size={26} />
                  </button>
                </div>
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
                {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
                <button
                  onClick={handleEmailLogin}
                  className={`border rounded-[43px] flex justify-center items-center gap-2 bg-[#000000] text-white dark:bg-white dark:text-black font-bold px-8 sm:px-12 py-3 duration-300 ${isLoading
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
    </>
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
              className="w-12 h-12 text-lg text-center border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring focus:ring-blue-500"
            />
          ))}
        </div>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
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
