"use client";
import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import planData from "../../data/planData"; // ./PricingPlan.jsx
import PricingPlan from "../../components/pricing/PricingPlan";
import { useTheme } from "../../context/ThemeContext";

const Pricing = ({}) => {
  const { theme } = useTheme();
  return (
    <div className="flex items-center justify-center py-16 pl-12 dark:bg-black bg-[#F7F7F7]">
      <div className="flex gap-2 ">
        <PricingPlan plandata={planData} />
        <div className="hidden mt-10 md:block">
          <Image
            src={
              theme === "dark"
                ? require("./icons/pricing-text-dark.svg")
                : require("./icons/pricing-text.svg")
            }
            width={180}
          />
        </div>
      </div>
    </div>
  );
};

export default Pricing;
