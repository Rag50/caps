"use client";

import Link from "next/link";
import planData from "../../data/planData";
import Plan from "./PricingPlan.jsx";
import PricingPlanTrialBussiness from "./common/pricingPlanTrial";
import { sidebarContext } from "@/app/layout";
import useUserData from "@/hooks/useUserData";
import { useContext, useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

const PricingContainer = () => {
  const { setOpen, loggedIn, setLoggedIn, user } = useContext(sidebarContext);
  const { userData, error } = useUserData(user?.uid);
  const { theme } = useTheme();

  return (
    <>
      <div className="flex flex-col h-full mt-7 gap-7 justify-between items-center">
        {user && (
          <div className="flex md:mt-0 mt-6 items-center border dark:border-0 rounded-lg p-2 text-[#9898A8] dark:text-[#EDEDED] dark:bg-[#1D1C20] max-w-[90vw] mb-5">
            <Image src={require("./fuel.svg")} width={40} height={40} />
            <p className="px-2 text-center">
              Fuel your minutes anytime if you are about to finish your existing
              mins.
            </p>
          </div>
        )}
        {/* {!user && <div className="md:mt-0 mt-6"></div>} */}
        {!user && (
          <div className="flex md:mt-0 mt-8 md:mb-[36px] text-[#2c2b30]">
            <span
              className=" text-2xl sm:text-4xl text-center"
              style={{ fontFamily: "Anton" }}
            >
              Achieve tasks{" "}
              <span
                className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
                style={{ fontFamily: "Anton" }}
              >
                100 times faster
              </span>{" "}
              with our <br className=" hidden sm:flex " />
              streamlined process.
            </span>
          </div>
        )}
        <div className="flex flex-col-reverse md:flex-row justify-center item-center gap-5 px-5 md:-mr-[180px]">
          <div>
            {!user && (
              <PricingPlanTrialBussiness
                plan={planData[0].plan}
                price={planData[0].price}
                delay={planData[0].delay}
                features={planData[0].features}
                isCreator={planData[0].isCreator}
                isbuissness={false}
              />
            )}
          </div>
          <div className="flex gap-2">
            <Plan plandata={planData} />
            <div className="hidden md:block mt-10">
              <Image
                src={
                  theme === "dark"
                    ? require("./pricing-text-dark.svg")
                    : require("./pricing-text.svg")
                }
                width={180}
              />
            </div>
            {/* <PricingPlanTrialBussiness
            plan={planData[1].plan}
            price={planData[1].price}
            delay={planData[1].delay}
            features={planData[1].features}
            isMonthly={planData[1].isMonthly}
            isCreator={planData[1].isCreator}
            isMonthlyPlan={planData[1].isMonthly}
            isbuissness={true}
          /> */}
          </div>
        </div>
      </div>

      {user && (
        <div className="flex justify-center items-center py-10">
          <Image
            src={
              theme === "dark"
                ? require("./payment-gateway-dark.svg")
                : require("./payment-gateway.svg")
            }
            width={180}
          />
        </div>
      )}

      <div className="flex justify-center items-center place-items-end h-full mt-24 gap-5 text-sm font-light mb-5">
        <Link
          href={"/terms-and-conditions"}
          className="hover:text-secondary duration-300"
        >
          Terms & Conditions
        </Link>
        <div className="h-[6px] w-[6px] rounded-full bg-[#727272]"></div>
        <Link
          href={"/privacy-and-policy"}
          className="hover:text-secondary duration-300"
        >
          Privacy Policy
        </Link>
      </div>
    </>
  );
};

export default PricingContainer;
