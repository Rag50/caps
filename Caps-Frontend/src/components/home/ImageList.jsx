import heroImage1 from "../../assets/home/heroImage1.png";
import heroImage2 from "../../assets/home/heroImage2.png";
import heroImage3 from "../../assets/home/heroImage3.png";
import heroImage4 from "../../assets/home/heroImage4.png";
import heroImage5 from "../../assets/home/heroImage3.png";
import heroImage6 from "../../assets/home/heroImage4.png";
import heroImage7 from "../../assets/home/heroImage4.png";
import heroImage8 from "../../assets/home/heroImage3.png";
import Image from "next/image";
import React, { useRef, useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

export default function ImageList() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = [
    heroImage1,
    heroImage2,
    heroImage3,
    heroImage4,
    heroImage5,
    heroImage6,
    heroImage7,
    heroImage8,
  ]; // Array of image URLs
  const totalSlides = slides.length;
  const slidesPerPage = 4; // Number of slides to show at a time
  const intervalRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 3000); // Autoplay interval
    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="mt-16 flex justify-center gap-2 sm:gap-5 sm:w-[100%] md:w-[130%] lg:w-[80%] px-2 md:px-0">
      <div className="mt-10">
        <div className="relative overflow-hidden w-full">
          {/* <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${
                currentIndex * (100 / slidesPerPage)
              }%)`,
              width: `${(totalSlides / slidesPerPage) * 100}%`,
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`w-${
                  100 / slidesPerPage
                }% flex-shrink-0 mr-2 sm:mr-5`}
              >
                <Image
                  src={slide}
                  alt={`Slide ${index}`}
                  layout="responsive"
                  className="rounded-lg"
                />
              </div>
            ))}
          </div> */}
          <Marquee>
            {/* {slides.map((slide, index) => (
              <div key={index} style={{ margin: "0 10px" }}>
                <Image
                  src={slide}
                  alt={`Logo ${index + 1}`}
                  width={200}
                  height={150}
                />
              </div>
            ))} */}
            {slides.map((slide, index) => (
              <div
                key={index}
                style={{
                  margin: "0 10px",
                  marginTop: index % 2 === 1 ? "90px" : "0",
                }}
              >
                <Image
                  src={slide}
                  alt={`Logo ${index + 1}`}
                  width={200}
                  height={150}
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
