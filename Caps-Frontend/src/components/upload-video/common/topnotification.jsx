// src/components/upload-video/common/TopRightNotification.jsx
import React from "react";
import topbanner from "../../../assets/topbanner.png";
import Image from "next/image";
import Lottie from 'react-lottie';
import animationData from "../../../assets/arrow.json"
const TopRightNotification = ({ isVisible, onClose }) => {
  if (!isVisible) return null;
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice"
    }
  };
  return (
    <div className="md:hidden fixed top-0 right-0  z-50">
      <div className="">
        <Image src={topbanner} className="w-full h-full" />
        <div className="absolute top-0 right-0 w-14 h-14 transform rotate-180">
          <Lottie options={defaultOptions} height={50} width={50} />
        </div>
      </div>
    </div>
  );
};

export default TopRightNotification;
