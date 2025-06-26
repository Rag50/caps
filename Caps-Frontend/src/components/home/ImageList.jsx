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
    "https://capsaistore.blob.core.windows.net/capsaiassets/Cloudinary_uidxcf_1_1_1_yixmuq.mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/Haramkor (2) (1) (1) (1).mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/MAin_mp4_cca52o_vjctn2_1_1_asuwav.mp4",
   "https://capsaistore.blob.core.windows.net/capsaiassets/homepagevideos/Mr Beast Baba (1).mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/homepagevideos/New Altman Upload.mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/Haramkor (2) (1) (1) (1).mp4",
    "https://capsaistore.blob.core.windows.net/capsaiassets/MAin_mp4_1_c8chsq_utpmge_1_1_adtjnd.mp4",
  ];

  return (
    <div className="flex justify-center gap-1 sm:gap-3 sm:w-full md:w-[130%] lg:w-[80%] px-1 md:px-0">
      <div className="w-full mt-5 md:mt-20">
        <div className="relative w-full overflow-hidden">
          <div className="w-full h-[500px]">
              <video
                src="https://capsaistore.blob.core.windows.net/capsaiassets/TBD MR Beast.mp4"
                className="object-cover w-full h-full"
                autoPlay
                muted
                loop
                playsInline
              />
          </div>
        </div>
      </div>
    </div>
  );
}
