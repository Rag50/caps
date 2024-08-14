"use client";
import React, { useEffect, useState } from "react";
import BarChart from "../analyticsDashboard/barchart";
import PieChart from "../analyticsDashboard/piaChart";
import Illustration from "../../assets/Illustration.png";
import Link from "next/link";
import Image from "next/image";
import animationData from "../../assets/exportanimation.json";
import Lottie from "react-lottie";
const AnalyticsDashboaerd = () => {
  const [OptionSession, setOptionSession] = useState(null);
  const [underCons, setunderCons] = useState(true);

  useEffect(() => {
    const savedOption = sessionStorage.getItem("Option");
    if (savedOption) {
      setOptionSession(savedOption);
    } else {
      setOptionSession(addOptions[0]);
    }
  }, []);

  const handleOptionClick = (item) => {
    setOptionSession(item);
    sessionStorage.setItem("Option", item);
  };
  useEffect(() => {
    if (underCons) {
      // Prevent body from scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset the overflow style when the component is unmounted
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [underCons]);

  return (
    <>
      {underCons && (
        <div>
          <div class="flex justify-center items-center  inset-0 w-full h-full z-50 mt-20 fixed ">
            <div class="inset-0 w-full h-full bg-slate-100 bg-opacity-50 backdrop-blur-lg z-40 mt-20 fixed"></div>
            <div class="w-[346px] h-[330px] rounded-[14px] bg-white shadow-md  z-50">
              <div className=" flex flex-col items-center space-y-2">
                <div className="flex gap-3.5 items-center mt-5 text-sm"></div>
                <Image src={Illustration} className="w-fit h-28 mx-auto mb-4" />
                <div className="flex flex-col justify-center items-center text-gray-600">
                  <p className="text-lg font-medium">
                    Feature Under Development
                  </p>
                  <p className="text-lg font-medium">will introduce soon!</p>
                </div>
                <Link
                  // className="bg-black text-white rounded-full py-3 px-5 text-sm font-bold"
                  href="/upload-video"
                >
                  <div
                    className="flex w-[255px] h-[56px] justify-center items-center py-4 px-9 bg-[#1F1F1F] rounded-full"
                    style={{
                      background: "#1F1F1F",
                      boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    <div className="">
                      <Lottie
                        options={{
                          loop: true,
                          autoplay: true,
                          animationData: animationData,
                          rendererSettings: {
                            preserveAspectRatio: "xMidYMid slice",
                          },
                        }}
                        height={24}
                        width={24}
                      />
                    </div>

                    <h1 className="text-white ml-2">Start Creating Now</h1>
                  </div>
                </Link>
                <Link href="/">
                  <h1 className="text-[16px] font-semibold">Back to Home</h1>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col items-center px-16 pb-20 bg-white max-md:px-5">
        <div className="flex flex-col w-full max-w-[1199px] max-md:max-w-full">
          <div className="flex gap-5 justify-between mt-14 w-full max-md:flex-wrap max-md:mt-10 max-md:mr-1.5 max-md:max-w-full">
            <div className="flex flex-col text-black">
              <div className="md:hidden div-3">
                <div className="div">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/235226314be9bcc00c7c9e95c712e6bc7280f4823efa8a9db1c4f778e9cb8192?apiKey=2335921473e6468c9edf6095464a42cc&"
                    className="img"
                  />
                  <div className="div-2">Dashboard</div>
                </div>
                <style jsx>{`
                  .div {
                    justify-content: left;
                    display: flex;
                    gap: 20px;
                    font-size: 24px;
                    color: #000;
                    font-weight: 600;
                    white-space: nowrap;
                  }
                  .img {
                    aspect-ratio: 1;
                    object-fit: auto;
                    object-position: center;
                    width: 32px;
                    fill: #f7f7f7;
                  }
                  .div-2 {
                    font-family: Gilroy, sans-serif;
                  }
                  .div3 {
                    display: flex;
                    margin-top: 19px;
                    width: 100%;
                    flex-direction: column;
                    padding: 0 20px;
                  }
                `}</style>
              </div>
              <div className="text-xl font-medium">Usage Cost</div>
              <div className="flex gap-2.5 justify-between p-1.5 mt-3.5 text-base bg-gray-200 border border-solid border-neutral-100 rounded-[44.917px]">
                {addOptions.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(item)}
                    className={`flex justify-center my-auto items-center rounded-full font-semibold cursor-pointer ${
                      item === OptionSession
                        ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-stone-900"
                        : "font-medium text-stone-800"
                    } `}
                    style={{ height: "44px" }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-5 justify-center my-auto text-sm whitespace-nowrap">
              <div className="flex gap-5 px-5 py-2 font-medium text-black border border-solid border-neutral-300 rounded-[46px]">
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/e2841a818d32a922cfdf309f0a7b792b35c3f19aca6196bc4db0e26701488fd6?"
                  className="shrink-0 aspect-square fill-neutral-100 w-[29px]"
                />
                <div className="my-auto">July</div>
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/9defb467e78ef0184377f3d8126cbdbebe988c4dafebf9a6b6da8df89341609a?"
                  className="shrink-0 aspect-square fill-neutral-100 w-[29px]"
                />
              </div>
              <div className="flex gap-1.5 justify-center px-8 py-3.5 font-semibold text-white bg-black rounded-[100px] max-md:px-5">
                <div>Export</div>
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/52d5558443b30e72552fde4a709a980ea730c05069ba91c132f781ed82dbe1d8?"
                  className="shrink-0 my-auto w-3 aspect-square"
                />
              </div>
            </div>
          </div>
          {OptionSession === "Cost" ? (
            <>
              <div className="justify-center mt-11 max-md:mt-10 max-md:mr-1.5 max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col max-md:gap-0">
                  <div className="flex flex-col w-[63%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col grow p-8 rounded-3xl border border-gray-200 border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-right w-full max-md:flex-wrap max-md:max-w-full">
                        <div className="my-auto text-lg font-bold text-black">
                          Monthly Spend
                        </div>
                      </div>
                      <BarChart isCostTabel={true} />
                    </div>
                  </div>
                  <div className="flex flex-col ml-5 w-[37%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col p-8 font-medium rounded-3xl border border-gray-200 border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-between">
                        <div className="my-auto text-base text-black">
                          Monthly Expense Summary
                        </div>
                        <div className="justify-center p-2 text-sm rounded-md bg-neutral-100 text-neutral-500">
                          Jul 1- 31
                        </div>
                      </div>
                      <div className="flex gap-5 justify-between mt-8">
                        <PieChart
                          current={20}
                          limit={170}
                          className="shrink-0 max-w-full aspect-square w-[164px] "
                        />
                        <div className="flex flex-col my-auto">
                          <div className="text-3xl text-black">
                            <span className="text-2xl">Rs</span>{" "}
                            <span className="text-4xl font-semibold">10</span>
                          </div>
                          <div className="mt-3 text-lg text-neutral-500">
                            /120 limit
                          </div>
                          <div className="justify-center px-8 py-2 mt-8 text-sm font-semibold text-white bg-[#2CC46D] rounded-[39px] max-md:px-5">
                            Increase Limit
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="justify-center mt-11 max-md:mt-10 max-md:mr-1.5 max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col max-md:gap-0">
                  <div className="flex flex-col w-[63%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col grow p-8 rounded-3xl border border-gray-200 border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-right w-full max-md:flex-wrap max-md:max-w-full">
                        <div className="my-auto text-lg font-bold text-black">
                          Monthly Spend
                        </div>
                      </div>
                      <BarChart isCostTabel={false} />
                    </div>
                  </div>
                  <div className="flex flex-col ml-5 w-[37%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col p-8 font-medium rounded-3xl border border-gray-200 border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-between">
                        <div className="my-auto text-base text-black">
                          Monthly Expense Summary
                        </div>
                        <div className="justify-center p-2 text-sm rounded-md bg-neutral-100 text-neutral-500">
                          Jul 1- 31
                        </div>
                      </div>
                      <div className="flex gap-5 justify-between mt-8">
                        <PieChart
                          current={60}
                          limit={380}
                          className="shrink-0 max-w-full aspect-square w-[164px] "
                        />
                        <div className="flex flex-col my-auto">
                          <div className="text-3xl text-black">
                            <span className="text-2xl">Rs</span>{" "}
                            <span className="text-4xl font-semibold">10</span>
                          </div>
                          <div className="mt-3 text-lg text-neutral-500">
                            /120 limit
                          </div>
                          <div className="justify-center px-8 py-2 mt-8 text-sm font-semibold text-white bg-[#2CC46D] rounded-[39px] max-md:px-5">
                            Increase Limit
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboaerd;

const addOptions = ["Cost", "Transcribe Seconds"];
