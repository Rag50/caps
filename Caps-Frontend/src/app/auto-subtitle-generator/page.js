// src/app/auto-subtitle-generator/page.js
"use client";

import CTAfooter from "@/components/home/CTAfooter";
import ListPage from "../../components/auto-subtitle-generator/listpage";
import Footer from "../../components/home/Footer";

const LanguageFeature = () => {
  return (
    <main className="flex flex-col gap-10">
      <ListPage />
      <div className="md:px-20 px-4 mb-20">
        <CTAfooter />
      </div>
      <Footer />
    </main>
  );
};

export default LanguageFeature;
