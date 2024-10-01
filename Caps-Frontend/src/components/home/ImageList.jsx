import React, { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";

function LazyVideo({ src }) {
  const videoRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }, [isVisible]);

  return (
    <video
      ref={videoRef}
      className="md:w-[170px] md:h-[303px] w-[105px] h-[186px] object-cover rounded-lg"
      loop
      muted
      playsInline
      preload="none"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

export default function ImageList() {
  const slides = [
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/Cloudinary_uidxcf_1_1_1_yixmuq+(1).mp4",
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/Haramkor+(2)+(1)+(1)+(1).mp4",
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_2_lavexk_jitmhz_1_1_1_b6qh1e.mp4",
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_3_lgho4a_xnldoa_1_1_ltkro7.mp4",
    "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_cca52o_vjctn2_1_1_asuwav.mp4",
  ];

  return (
    <div className="flex justify-center gap-1 sm:gap-3 sm:w-full md:w-[130%] lg:w-[80%] px-1 md:px-0">
      <div className="md:mt-20 mt-5 w-full">
        <div className="relative overflow-hidden w-full">
          <Marquee gradientWidth={50}>
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`mx-2 ${index % 2 === 1 ? "mt-[90px]" : ""}`}
              >
                <LazyVideo src={slide} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
