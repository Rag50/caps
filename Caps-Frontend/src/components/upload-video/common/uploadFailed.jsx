import React from "react";
import Lottie from "react-lottie";
import uploadFailedanimation from "../../../assets/Animation - 1726662397561.json";
const UploadFailed = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: uploadFailedanimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return <Lottie options={defaultOptions} height={200} width={150} />;
};

export default UploadFailed;
