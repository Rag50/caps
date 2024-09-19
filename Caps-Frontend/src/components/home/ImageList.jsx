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
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744048/MAin_mp4_cca52o_vjctn2_1_1_asuwav.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/Cloudinary_uidxcf_1_1_1_yixmuq.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744046/MAin_mp4_3_lgho4a_xnldoa_1_1_ltkro7.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744046/MAin_mp4_2_lavexk_jitmhz_1_1_1_b6qh1e.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/Cloudinary_uidxcf_1_1_1_yixmuq.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744046/MAin_mp4_3_lgho4a_xnldoa_1_1_ltkro7.mp4",
  ]; // Array of video URLs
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
    <div className="flex justify-center gap-1 sm:gap-3 sm:w-[100%] md:w-[130%] lg:w-[80%] px-1 md:px-0">
      <div className="md:mt-20 mt-5">
        <div className="relative overflow-hidden w-full">
          <Marquee>
            {slides.map((slide, index) => (
              <div
                key={index}
                style={{
                  margin: "0 10px",
                  marginTop: index % 2 === 1 ? "90px" : "0",
                }}
              >
                {/* <Image
                  src={slide}
                  alt={`Logo ${index + 1}`}
                  width={200}
                  height={150}
                /> */}
                <video
                  className="md:w-[170px] md:h-[303px]  w-[105px] h-[186px] object-cover rounded-lg"
                  autoPlay
                  loop
                  muted
                >
                  <source src={slide} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
