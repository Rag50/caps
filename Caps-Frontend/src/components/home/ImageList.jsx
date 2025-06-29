import React, { useEffect, useRef, useState } from "react";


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
    <div className="flex justify-center w-full px-2 overflow-hidden">
      <div className="w-full sm:max-w-[70%] md:max-w-[80%] lg:max-w-[95%] mt-5 md:mt-20">
        <div className="relative w-full overflow-hidden rounded-2xl">
          <video
            src="https://capsaistore.blob.core.windows.net/capsaiassets/TBD MR Beast.mp4"
            className="w-full h-auto max-h-[90vh] md:h-[500px] object-contain rounded-2xl"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </div>

  );
}
