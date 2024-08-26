import React from "react";
import Lottie from "react-lottie";
import doneanimation from "../../../assets/doneanimation.json";

const SuccessToast = () => {
  return (
    <div
      className="flex gap-3 p-5 items-center text-stone-900 dark:!text-white bg-white dark:!bg-[#1D1C20] dark:!border-0 font-bold py-3 px-4"
      style={{
        border: "1px solid #f6ccf7",
        borderImageSlice: 1,
        borderWidth: "1px",
        boxShadow: "0px 16px 32px -12px rgba(45, 54, 67, 0.07)",
        padding: "10px",
        borderRadius: "12px",
      }}
    >
      <Lottie
        options={{
          loop: true,
          autoplay: true,
          animationData: doneanimation,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid slice",
          },
        }}
        height={33}
        width={33}
      />
      Done
    </div>
  );
};

export default SuccessToast;
