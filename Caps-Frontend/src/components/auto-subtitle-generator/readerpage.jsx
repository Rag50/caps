"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import client from "../../sanity";
import { isMobile } from "react-device-detect";
import HowitworksSection from "../../components/home/HowitworksSection";
import ButtonUI from "../ui/uploadButton";
import RelatedPosts from "../ui/relatedposts";
import CTAfooter from "../home/CTAfooter";
const ReaderPage = ({ blog }) => {
  // console.log("blog", blog._id);
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt, titleImage, Language}`;
      try {
        const result = await client.fetch(query);
        setBlogs(result);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="space-y-10">
      {/* how it woks */}
      <div>
        <div className="flex flex-col  justify-center items-center space-y-10 ">
          <div
            className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 ${
              isMobile ? "w-[110px]" : "w-[130px]"
            } px-2 rounded-full`}
          >
            <div
              className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E] font-semibold text-center ${
                isMobile ? "text-[14px]" : "text-[18px]"
              } `}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
              }}
            >
              How it works
            </div>
          </div>
          <HowitworksSection
            bgimageget={urlFor(blog.stepImages).url()}
            isHome={false}
          />
        </div>
      </div>

      {/* relatedPosts */}
      <div>
        <RelatedPosts blogs={blogs} blogId={blog._id} />
      </div>

      {/*  */}
      <div className="mb-[100px]">
        <CTAfooter />
      </div>
    </div>
  );
};

export default ReaderPage;
