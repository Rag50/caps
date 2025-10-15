import React from "react";

const FailedToast = () => {
  return (
    <div
      className="flex gap-3 p-5 items-center text-[#FF3330] dark:!text-white bg-white dark:!bg-[#1D1C20] dark:!border-0 font-bold py-3 px-4"
      style={{
        border: "1px solid #f6ccf7",
        borderImageSlice: 1,
        borderWidth: "1px",
        boxShadow:
          " 0px 10px 30px -5px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)",
        padding: "10px",
        borderRadius: "12px",
      }}
    >
      <img
        src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/error.png"
        width={15}
        height={15}
      />
      The video size exceeds 3 minutes
    </div>
  );
};

export default FailedToast;
