"use client";
import React, { useEffect, useState } from "react";
import BarChart from "../analyticsDashboard/barchart";
import PieChart from "../analyticsDashboard/piaChart";
import Illustration from "../../assets/Illustration.png";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

const AnalyticsDashboaerd = () => {
  const [OptionSession, setOptionSession] = useState(null);
  const [underCons, setunderCons] = useState(true);
  const { theme } = useTheme();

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

  return (
    <>
      {underCons && false && (
        <div>
          <div class="flex justify-center items-center  inset-0 w-full h-full z-50 mt-20 fixed">
            <div class="inset-0 w-full h-full bg-slate-100 dark:bg-[#1D1C20] bg-opacity-50 dark:bg-opacity-50 backdrop-blur-lg z-40 mt-20 fixed"></div>
            <div class="w-[346px] h-[286px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md  z-50">
              <div className=" flex flex-col items-center space-y-2">
                <div className="flex gap-3.5 items-center mt-5 text-sm"></div>
                <Image src={Illustration} className="w-fit h-28 mx-auto mb-4" />
                <div className="flex flex-col justify-center items-center text-gray-600 dark:text-white">
                  <p className="text-lg font-medium">
                    Feature Under Development
                  </p>
                  <p className="text-lg font-medium">
                    will introduce soon!
                  </p>
                </div>
                <Link className="bg-black text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] rounded-full py-3 px-5 text-sm font-bold" href="/upload-video">
                  ⭐ Meanwhile create video for free
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col items-center px-16 pb-20 max-md:px-5">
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
              <div className="text-xl font-medium dark:text-white">Usage Cost</div>
              <div className="flex gap-2.5 justify-between p-1.5 mt-3.5 text-base bg-gray-200 dark:bg-[#1D1C20] border border-solid border-neutral-100 dark:border-[#29292B] rounded-[44.917px]">
                {addOptions.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(item)}
                    className={`flex justify-center my-auto items-center rounded-full font-semibold cursor-pointer ${item === OptionSession
                      ? "bg-white dark:bg-[#FFFFFF12] shadow dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] py-1.5 px-4 rounded-full font-semibold text-stone-900 dark:text-white"
                      : "font-medium text-stone-800 dark:text-[#9898A8]"
                      } `}
                    style={{ height: "44px" }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-5 justify-center my-auto text-sm whitespace-nowrap">
              <div className="flex gap-5 px-5 py-2 font-medium dark:bg-[#1D1C20] border border-solid border-neutral-300 dark:border-[#29292B] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] rounded-[46px]">
                {(theme === "dark") ?
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="29.1016" y="29.5" width="29" height="29" rx="4" transform="rotate(-180 29.1016 29.5)" fill="#29292B" />
                    <path d="M13.0909 15.0303L18.4377 20.3772C18.619 20.5585 18.7046 20.7699 18.6945 21.0116C18.6844 21.2533 18.5888 21.4647 18.4075 21.646C18.2263 21.8272 18.0098 21.9178 17.7581 21.9178C17.5063 21.9178 17.2898 21.8272 17.1086 21.646L11.1273 15.6647C11.0266 15.564 10.9562 15.4634 10.9159 15.3626C10.8756 15.2619 10.8555 15.1512 10.8555 15.0303C10.8555 14.9095 10.8756 14.7988 10.9159 14.6981C10.9562 14.5973 11.0266 14.4967 11.1273 14.396L17.1388 8.38451C17.32 8.20326 17.5315 8.11765 17.7732 8.12774C18.0148 8.13783 18.2263 8.23347 18.4075 8.41472C18.5888 8.59597 18.6794 8.81245 18.6794 9.0642C18.6794 9.31596 18.5888 9.53243 18.4075 9.71368L13.0909 15.0303Z" fill="white" />
                  </svg> : <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/e2841a818d32a922cfdf309f0a7b792b35c3f19aca6196bc4db0e26701488fd6?"
                    className="shrink-0 aspect-square w-[29px]"
                    style={(theme === "dark") ? { filter: "invert(1)" } : {}}
                  />
                }
                <div className="my-auto">July</div>
                {(theme === "dark") ?
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.101562" y="0.5" width="29" height="29" rx="4" fill="#29292B" />
                    <path d="M16.1123 14.9697L10.7654 9.62278C10.5841 9.44153 10.4985 9.23007 10.5086 8.9884C10.5187 8.74674 10.6143 8.53528 10.7956 8.35403C10.9768 8.17278 11.1933 8.08215 11.4451 8.08215C11.6968 8.08215 11.9133 8.17278 12.0945 8.35403L18.0758 14.3353C18.1765 14.436 18.247 14.5366 18.2873 14.6374C18.3276 14.7381 18.3477 14.8488 18.3477 14.9697C18.3477 15.0905 18.3276 15.2012 18.2873 15.3019C18.247 15.4027 18.1765 15.5033 18.0758 15.604L12.0643 21.6155C11.8831 21.7967 11.6716 21.8823 11.43 21.8723C11.1883 21.8622 10.9768 21.7665 10.7956 21.5853C10.6143 21.404 10.5237 21.1876 10.5237 20.9358C10.5237 20.684 10.6143 20.4676 10.7956 20.2863L16.1123 14.9697Z" fill="white" />
                  </svg> : <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/9defb467e78ef0184377f3d8126cbdbebe988c4dafebf9a6b6da8df89341609a?"
                    className="shrink-0 aspect-square w-[29px]"
                    style={(theme === "dark") ? { filter: "invert(1)" } : {}}
                  />
                }
              </div>
              <div className="flex gap-1.5 justify-center px-8 py-3.5 font-semibold text-white bg-black dark:bg-[#29292B] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] rounded-[100px] max-md:px-5">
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
                    <div className="flex flex-col grow p-8 rounded-3xl dark:bg-[#1D1C20] border border-gray-200 dark:border-[#29292B] border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-right w-full max-md:flex-wrap max-md:max-w-full">
                        <div className="my-auto text-lg font-bold">
                          Monthly Spend
                        </div>
                      </div>
                      <BarChart isCostTabel={true} />
                    </div>
                  </div>
                  <div className="flex flex-col ml-5 w-[37%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col p-8 font-medium rounded-3xl dark:bg-[#1D1C20] border border-gray-200 dark:border-[#29292B] border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-between">
                        <div className="my-auto text-base">
                          Monthly Expense Summary
                        </div>
                        <div className="justify-center p-2 text-sm rounded-md bg-neutral-100 dark:bg-[#FFFFFF14] text-neutral-500 dark:text-[#9898A8]">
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
                          <div className="text-3xl">
                            <span className="text-2xl">Rs</span>{" "}
                            <span className="text-4xl font-semibold">10</span>
                          </div>
                          <div className="mt-3 text-lg text-neutral-500 dark:text-[#9898A8]">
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
                    <div className="flex flex-col grow p-8 rounded-3xl dark:bg-[#1D1C20] border border-gray-200 dark:border-[#29292B] border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-right w-full max-md:flex-wrap max-md:max-w-full">
                        <div className="my-auto text-lg font-bold">
                          Monthly Spend
                        </div>
                      </div>
                      <BarChart isCostTabel={false} />
                    </div>
                  </div>
                  <div className="flex flex-col ml-5 w-[37%] max-md:ml-0 max-md:w-full">
                    <div className="flex flex-col p-8 font-medium rounded-3xl dark:bg-[#1D1C20] border border-gray-200 dark:border-[#29292B] border-solid max-md:px-5 max-md:mt-8 max-md:max-w-full">
                      <div className="flex gap-5 justify-between">
                        <div className="my-auto text-base">
                          Monthly Expense Summary
                        </div>
                        <div className="justify-center p-2 text-sm rounded-md bg-neutral-100 dark:bg-[#FFFFFF14] text-neutral-500 dark:text-[#9898A8]">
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
                          <div className="text-3xl">
                            <span className="text-2xl">Rs</span>{" "}
                            <span className="text-4xl font-semibold">10</span>
                          </div>
                          <div className="mt-3 text-lg text-neutral-500 dark:text-[#9898A8]">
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
