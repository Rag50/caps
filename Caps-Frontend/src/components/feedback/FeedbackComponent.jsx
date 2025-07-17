"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useContext, useState } from "react";
import Button from "../common/Button";
import { useRouter } from "next/navigation";
import styles from "./Slider.module.css";
import SubmittedComponent from "./Submitted";
import { sidebarContext } from "@/app/layout";
import useUserData from "@/hooks/useUserData";
import axios from "axios";
import { useTheme } from "../../context/ThemeContext";

const Star = ({ filled, onClick, theme }) => (
  <div
    onClick={onClick}
    style={{
      cursor: "pointer",
    }}
  >
    <Image
      src={filled ? require("./star-filled.svg") : (theme === "dark") ? require("./star-empty-dark.svg") : require("./star-empty.svg")}
      alt="Star"
      width={30}
      height={30}
    />
  </div>
);

const FeedbackComponent = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const [feedback, setFeedback] = useState("");
  const [isFeedBackEmpty, setIsFeedBackEmpty] = useState(false);
  const formData = new FormData();
  const [submitted, setSubmitted] = useState(false);
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);
  const { userData, loading, error } = useUserData(user?.uid);
  const [rating, setRating] = useState(3);

  const emojis = ["😠", "😐", "🙂", "😊", "😍"];

  formData.append("Name", userData?.name);
  formData.append("Email", userData?.email);
  formData.append("Message", feedback);

  const submitForm = () => {
    console.log("Form submitted");
    if (feedback === "") {
      setIsFeedBackEmpty(true);
    } else {
      setIsFeedBackEmpty(false);
      // API call to submit feedback
      axios
        .post(
          "https://script.google.com/macros/s/AKfycbw_ZR1jzMLItHZr0blij-c2yd9aDZAAj-ZXLdJDjj1DEL3m2md28O6rU1oKNLPyT7YJqw/exec",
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

      setSubmitted(true);

      // route to projects after 3 seconds
      setTimeout(() => {
        router.push("/projects");
      }, 3000);
    }
  };

  if (submitted) {
    return <SubmittedComponent />;
  } else {
    return (
      <div className="flex flex-col items-center justify-center dark:bg-black">
        <div className="sm:pt-8">
          <Image
            src={theme === "dark" ? require("./feedback-big-screen-dark.png") : require("./feedback-big-screen.png")}
            alt="Feedback"
            className="hidden sm:block w-[90vw] max-w-[700px]"
          />
          <Image
            src={theme === "dark" ? require("./feedback-small-screen-dark.png") : require("./feedback-small-screen.png")}
            alt="Feedback"
            className="p-5 sm:hidden"
          />
        </div>
        <div className="w-[90vw] sm:w-[408px]">
          <div className="my-3">
            <div className="flex justify-between pt-3 pb-4">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  filled={index < rating}
                  onClick={() => setRating(index + 1)}
                  theme={theme}
                />
              ))}
            </div>
            <div className="relative mt-2">
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value))}
                className={styles.slider}
                style={
                  (theme === "dark") ? { background: "#6C6C6C" } : { background: "#ddd" }
                }
              />
              <div className={styles.emojiContainer}>
                {emojis.map((emoji, index) => (
                  <span
                    key={index}
                    className={styles.emoji}
                    style={{
                      opacity: rating === index + 1 ? 1 : 0,
                      transform:
                        rating === 1
                          ? `translateX(-5px)`
                          : rating === 5
                            ? `translateX(5px)`
                            : "",
                    }}
                  >
                    {emoji}
                  </span>
                ))}
              </div>
              {/* <div className={styles.emoji} style={emojiPosition}>{getEmoji(rating)}</div> */}
            </div>
            <div className="flex justify-between pt-3 pb-2 text-[#919191] dark:text-[#E6E6E6]">
              <p className="text-sm dark:text-[#6C6C6D]">Not good</p>
              <p className="text-sm dark:text-[#6C6C6D]">Best so far</p>
            </div>
          </div>
          <div className="pb-4 sm:hidden ">
            <p className="text-lg font-bold">Write your Query/Review</p>
            {/* <p className="">
              Draft your issues you face or any feedback you want to give
              regarding our product so it will help us for providing better
              experience.
            </p> */}
          </div>
          <textarea
            className="w-full h-[169px] bg-[#F2F2F2] dark:bg-[#1C1D1F] border-2 border-[#D4D4D4] dark:border-[#262729] text-black  dark:text-white p-3 rounded-lg focus:border-[#000000] focus:outline-none resize-none"
            placeholder="Which feature can we add to improve? or any else issue you face 🖊️ "
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <p className="h-6 pb-2 text-[#FF1A1A] dark:text-[#FF2929] text-sm">
            {isFeedBackEmpty ? "Please submit your query" : ""}
          </p>
        </div>
        <div className="w-[90vw] sm:w-[388px] md:p-2">
          <button
            onClick={submitForm}
            className="w-full px-4 py-4 rounded-3xl font-semibold text-md transition 
                      bg-black text-white dark:bg-white dark:text-black 
                      dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
          >
            Submit
          </button>
          <Button
            name={"I'll do it later"}
            onClick={() => {
              router.push("/projects");
            }}
            wfull={true}
            buttonType={1}
          />
        </div>
        <div className="items-center justify-center hidden h-full gap-5 mt-5 mb-5 text-sm font-light sm:flex place-items-end sm:mt-[45px]">
          <Link
            href={"/terms-and-conditions"}
            className="duration-300 "
          >
            Terms & Conditions
          </Link>
          <div className="h-[6px] w-[6px] rounded-full bg-[#727272]"></div>
          <Link
            href={"/privacy-and-policy"}
            className="duration-300 "
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    );
  }
};

export default FeedbackComponent;
