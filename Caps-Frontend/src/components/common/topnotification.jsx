// src/components/common/topnotification.jsx
import React from "react";
import topbanner from "../../assets/banner.png";
import Image from "next/image";
import Lottie from "react-lottie";
import animationData from "../../assets/arrow.json";

const TopRightNotification = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="md:hidden fixed inset-0 z-50 flex items-start justify-end">
      <div className="bg-black bg-opacity-50 backdrop-blur-sm w-full h-full absolute"></div>
      <div className="relative">
        <Image src={topbanner} className="w-[340px] h-full" alt="Top Banner" />
        <div className="absolute top-0 right-0 w-14 h-14 transform rotate-180">
          <Lottie options={defaultOptions} height={50} width={50} />
        </div>
      </div>
    </div>
  );
};

export default TopRightNotification;
