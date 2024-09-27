import React, { useEffect, useRef } from "react";
import Marquee from "react-fast-marquee";
function LazyVideo({ src }) {
  const videoRef = useRef();

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         videoRef.current.play();
  //       } else {
  //         videoRef.current.pause();
  //       }
  //     },
  //     { threshold: 0.5 }
  //   );

  //   if (videoRef.current) {
  //     observer.observe(videoRef.current);
  //   }

  //   return () => {
  //     if (videoRef.current) {
  //       observer.unobserve(videoRef.current);
  //     }
  //   };
  // }, []);

  return (
    <video
      ref={videoRef}
      className="md:w-[170px] md:h-[303px] w-[105px] h-[186px] object-cover rounded-lg"
      loop
      muted
      playsInline
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

export default function ImageList() {
  const slides = [
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744048/MAin_mp4_cca52o_vjctn2_1_1_asuwav.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/Cloudinary_uidxcf_1_1_1_yixmuq.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744046/MAin_mp4_3_lgho4a_xnldoa_1_1_ltkro7.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744046/MAin_mp4_2_lavexk_jitmhz_1_1_1_b6qh1e.mp4",
    "https://res.cloudinary.com/dykfhce2b/video/upload/v1726744047/Cloudinary_uidxcf_1_1_1_yixmuq.mp4",
  ];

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
                <LazyVideo src={slide} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
