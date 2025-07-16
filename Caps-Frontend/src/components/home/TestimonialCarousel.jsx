"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

const imageTestimonials = [
  "https://capsaistore.blob.core.windows.net/capsaiassets/testimonial1.png",
  "https://capsaistore.blob.core.windows.net/capsaiassets/testimonial2.png",
  "https://capsaistore.blob.core.windows.net/capsaiassets/testimonial3.png",
  "https://capsaistore.blob.core.windows.net/capsaiassets/testimonial4.png",
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % imageTestimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + imageTestimonials.length) % imageTestimonials.length);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null); // reset on touch start
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) next(); // swipe left
    if (distance < -minSwipeDistance) prev(); // swipe right
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center mx-auto mb-12 md:mb-48 space-y-2 w-[97%] md:w-[90%] md:space-y-6"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Heading 1 */}
      <h1
        className="text-[69px] md:text-[230px] font-black text-center text-black/5 dark:text-white/15 md:py-[105px] md:mt-[80px] mt-[40px] leading-[.9] md:leading-[0] tracking-[-0.02em] md:tracking-[0]"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        KIND WORDS BY
      </h1>

      {/* Heading 2 */}
      <h1
        className="text-[132px] md:text-[240px] font-black text-center text-black/5 dark:text-white/15 md:py-[125px] tracking-wider md:tracking-wide leading-[1] md:leading-[0]"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        <span className="block md:inline" style={{ fontFamily: "Anton, sans-serif" }}>CAPSAI</span>
        <span className="block md:inline" style={{ fontFamily: "Anton, sans-serif" }}>USERS!</span>

      </h1>

      {/* Testimonial Image */}
      <div className="absolute flex justify-center w-[75%] md:w-full max-w-4xl mx-auto top-[20%] md:top-[35%]">
        <Image
          src={imageTestimonials[currentIndex]}
          alt={`Testimonial`}
          width={387}
          height={498}
          className="object-contain"
        />
      </div>

      {/* Heart Emoji */}
      <div className="absolute top-[60px] md:top-[7%] right-[25px] md:right-[200px] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px]">
        <Image
          src="https://capsaistore.blob.core.windows.net/capsaiassets/heart.png"
          alt="Heart"
          width={130}
          height={130}
          className="object-contain"
        />
        <style jsx>{`
            .float-emoji {
            animation: float 2s ease-in-out infinite;
            }

            @keyframes float {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-20px);
            }
            }
        `}</style>
      </div>

      {/* Thumb Emoji */}
      <div className="absolute top-[80%] md:top-[60%] left-[10px] md:left-[240px] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px]">
        <Image
          src="https://capsaistore.blob.core.windows.net/capsaiassets/thumb.png"
          alt="Thumb"
          width={130}
          height={130}
          className="object-contain"
        />
        <style jsx>{`
            .float-emoji {
            animation: float 2s ease-in-out infinite;
            }

            @keyframes float {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-20px);
            }
            }
        `}</style>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute  left-[8%] -bottom-[70px] md:left-[31%] md:-translate-y-1/2 bg-white dark:text-black rounded-full p-1 "
      >
        <ChevronLeft fontSize="small" />
      </button>

      <button
        onClick={next}
        className="absolute right-[8%]  -bottom-[70px] md:right-[31%] md:-translate-y-1/2 bg-white dark:text-black rounded-full p-1 "
      >
        <ChevronRight fontSize="small" />
      </button>
    </div>
  );
}
