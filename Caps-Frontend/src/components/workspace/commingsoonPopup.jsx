import React, { useState } from "react";
import { Card, CardContent } from "../../constants/components/ui/card";
import { Button } from "../../constants/components/ui/button";
import { Input } from "../../constants/components/ui/input";
import { motion } from "framer-motion";
import Image from "next/image";
import axios from "axios";
export default function ComingSoonPopup({
  showcommingsoonPopup,
  setShowcommingsoonPopup,
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const formData = new FormData();


  const handleSubmit = async (e) => {
    formData.append("Email", email);
    e.preventDefault();
    if (email.trim() !== "") {
      setSubmitted(true);
      console.log(formData);
      try {
        axios
          .post(
            "https://script.google.com/macros/s/AKfycbwG8KQUhpBzOIjGIepWDjwszoeoycVei0ekYBvR_48srmMc1bWhfPtdyIDxJanAdXFtkQ/exec",
            formData,
            {
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
              withCredentials: false,
            }
          )
          .then((res) => {
            console.log(res.data);
          })
          .catch((error) => {
            console.log("Axios error: ", error);
          });
        setEmail("");
      } catch (error) {
        setMessage("Failed to add email.");
      }

      console.log("Email submitted:", email);
    }
  };

  return (
    <>
      {!submitted && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 md:p-0 p-4 ">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-md w-full p-6 bg-white rounded-2xl shadow-xl"
          >
            <div>
              <div className="text-center">
                <div
                  className="rounded-[12px] p-3 sm:p-5 relative"
                  style={{
                    background:
                      "linear-gradient(227.17deg, #F3E799FF 0.37%, #FAE7A3FF 10.73%, #F6D7AAFF 21.34%, #F8CCC0FF 48.46%, #D0AAFBFF 83.45%, #D3B2FAFF 111.14%)",
                  }}
                >
                  <Image
                    src={
                      "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/magicclippopup.png"
                    }
                    width={280}
                    height={180}
                    className="w-full h-auto max-w-[280px] mx-auto"
                    alt="Magic Clip"
                  />
                  {/* Social Media Icons - Responsive positioning */}
                  <div className="p-1.5 sm:p-2 bg-white rounded-full absolute left-1 sm:left-2 top-2 sm:top-3">
                    <Image
                      src={
                        "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Money Mouth Face.png"
                      }
                      width={30}
                      height={30}
                      className="w-6 h-6 sm:w-10 sm:h-10"
                      alt="Emoji"
                    />
                  </div>
                  <div className="p-1.5 sm:p-2 bg-white rounded-full absolute right-4 sm:right-7 top-4 sm:top-7">
                    <Image
                      src={
                        "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/insta.png"
                      }
                      width={30}
                      height={30}
                      className="w-6 h-6 sm:w-10 sm:h-10"
                      alt="Instagram"
                    />
                  </div>
                  <div className="p-1.5 sm:p-2 bg-white rounded-full absolute left-3 sm:left-5 bottom-3 sm:bottom-5">
                    <Image
                      src={
                        "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/yt.png"
                      }
                      width={30}
                      height={30}
                      className="w-6 h-6 sm:w-10 sm:h-10"
                      alt="YouTube"
                    />
                  </div>
                  <div className="p-1.5 sm:p-2 bg-white rounded-full absolute right-1 sm:right-2 bottom-2 sm:bottom-3">
                    <Image
                      src={
                        "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Fire.png"
                      }
                      width={30}
                      height={30}
                      className="w-6 h-6 sm:w-10 sm:h-10"
                      alt="Fire"
                    />
                  </div>
                </div>
                <div className="p-3 my-[10px]">
                  <h2
                    className="text-2xl font-normal text-gray-800 "
                    style={{ fontFamily: "Anton, sans-serif" }}
                  >
                    Smart Clips Coming Soon
                  </h2>
                  <p className="text-gray-600 ">
                    Be the first to create stunning Magic Clips effortlessly!
                  </p>
                </div>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full bg-black  text-white py-2 px-4 rounded-full"
                    >
                      Notify Me
                    </Button>
                    <button
                      onClick={() => setShowcommingsoonPopup(false)}
                      className="w-full bg-white text-black py-2 px-4 rounded-full"
                    >
                      Go Back
                    </button>
                  </form>
                ) : (
                  <p className="text-green-600 font-medium">
                    Thank you! We'll keep you updated.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {submitted && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 md:p-0 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-md w-full p-4 bg-white rounded-2xl shadow-xl text-center flex flex-col items-center gap-3"
          >
            <Image
              src={
                "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Success.png"
              }
              width={180}
              height={140}
              className="w-[180px] h-[140px] mx-auto"
              alt="Fire"
            />
            <h2 className="text-2xl font-semibold text-gray-800 ">
              You're In! 🎉
            </h2>
            <p className="text-gray-600  mx-6">
              Thanks for signing up for Magic Clips! We'll keep you posted and
              let you know the moment we launch. Stay tuned!
            </p>
            <Button
              onClick={() => {
                setSubmitted(false);
                setShowcommingsoonPopup(false);
              }}
              className="bg-black text-white p-4 rounded-full w-full"
            >
              Got it
            </Button>
          </motion.div>
        </div>
      )}
    </>
  );
}
