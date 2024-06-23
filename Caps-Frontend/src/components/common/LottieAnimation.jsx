import React from 'react';
import Lottie from 'react-lottie';
import animationData from '../../assets/animation.json'; // Update with your JSON path

const LottieAnimation = () => {
  const defaultOptions = {
    loop: false,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return <Lottie options={defaultOptions} height={190} width={200} />;
};

export default LottieAnimation;