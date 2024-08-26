import Image from "next/image";

import { sidebarContext } from "@/app/layout";
import { useContext } from "react";
const PricingPlanTrialBussiness = ({
  plan,
  price,
  delay,
  features,

  isCreator,

  isbuissness,
}) => {
  const marks = [
    { value: 29 },
    { value: 49 },
    { value: 99 },
    { value: 149 },
    { value: 199 },
    { value: 299 },
    { value: 499 },
    { value: 999 },
    { value: 1299 },
  ];
  const { setOpen, loggedIn, setLoggedIn, user, video } =
    useContext(sidebarContext);

  const handleClick = () => {
    if (loggedIn) {
      window.location.href = "/upload-video";
    } else {
      window.location.href = "/login";
    }
  };
  return (
    <div className=" relative w-full min-w-[300px] md:w-fit ">
      <div className={`rounded-xl px-[3px] py-[2px] flex relative w-full`}>
        <div className="rounded-xl py-6 px-6 bg-white dark:bg-[#1D1C20] border-2 dark:border-[#29292B] flex flex-col gap-3 w-full">
          <div className="flex flex-col gap-3">
            <div className=" flex flex-col gap-3">
              <div className="text-xl font-bold ">{plan}</div>
              <div className="flex flex-col text-[#6B6B6B] dark:text-[#9898A8]">
                <span className=" font-semibold text-[14px]">
                  Rs{" "}
                  <span className="text-3xl text-black dark:text-white font-extrabold">
                    {price}
                  </span>
                  / Month
                </span>
                <span className="text-sm font-medium">
                  {delay} Sec or less each
                </span>
              </div>
            </div>
            <div className="py-2">
              <hr />
            </div>
          </div>

          <div className="w-full">
            <button
              onClick={handleClick}
              className={`w-full h-[40px] p-[10px]  border-2   "border-black text-black"
               font-semibold  rounded-full py-1`}
              style={{
                fontFamily: "Gilroy",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              Go Free
            </button>
          </div>

          <div className="">
            {features.map(({ feature, typeImage, type }, index) => {
              return (
                <div key={index} className="flex items-center gap-[10px] ">
                  <div>
                    <Image src={typeImage} width={14} height={14} alt={type} />
                  </div>
                  <div>
                    <span
                      className={`font-semibold text-base ${
                        type === "Information"
                          ? "text-[#A8A8A8]"
                          : "text-[#6B6B6B]"
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <style jsx>{`
        .div {
          border-radius: 14.802px;
          background-color: #000;
          width: 79px;
          height: 20px;
        }
        .div-2 {
          border-radius: 50%;
          box-shadow: 0px 5px 27px -5px rgba(0, 0, 0, 0.34);
          background-color: #000;
          align: right;
          width: 21px;
          height: 21px;
          border: 4px solid rgba(255, 255, 255, 1);
        }
      `}</style>
    </div>
  );
};

export default PricingPlanTrialBussiness;
