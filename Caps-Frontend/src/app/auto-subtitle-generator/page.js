"use client";

import CTAfooter from "@/components/home/CTAfooter";
import ListPage from "../../components/auto-subtitle-generator/listpage";
import Footer from "../../components/home/Footer";
const langaugeFeature = () => {
  return (
    <div className="flex flex-col gap-10">
      <ListPage />
      <div className="md:px-20 px-4 mb-20">
        <CTAfooter />
      </div>
      <Footer />
    </div>
  );
};

export default langaugeFeature;
