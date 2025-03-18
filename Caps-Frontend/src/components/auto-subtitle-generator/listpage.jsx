"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import client from "../../sanity";

const ListPage = async () => {
  // const [blogs, setBlogs] = useState([]);
  // useEffect(() => {
  //   const fetchBlogs = async () => {
  //     const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt, titleImage, Language}`;
  //     try {
  //       const result = await client.fetch(query);
  //       setBlogs(result);
  //     } catch (error) {
  //       console.error("Error fetching blogs:", error);
  //     }
  //   };

  //   fetchBlogs();
  // }, []);
  const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt, titleImage, Language}`;
  const blogs = await client.fetch(query);

  return (
    <div className="flex flex-col justify-center items-center mt-[52px] md:p-0 p-4">
      <div
        className="md:text-[48px] text-[32px] font-normal text-center"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Instant Video Subtitles in Indian Languages
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1 md:gap-14 gap-4 md:mt-10 mt-5">
        {blogs.length === 0
          ? // Placeholder boxes
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="md:w-[372px] w-[349px] h-[302px] animate-pulse bg-gray-200 rounded-lg"
              >
                <div className="w-full h-[200px] bg-gray-300"></div>
                <div className="text-gray-400 text-[14px] mt-[10px] bg-gray-300 h-[20px] w-[60%] mx-auto"></div>
                <div className="md:text-2xl text-xl font-bold mt-[10px] bg-gray-300 h-[30px] w-[80%] mx-auto"></div>
              </div>
            ))
          : blogs.map((blog) => (
              <div key={blog._id} className="md:w-[372px] w-[349px] h-[302px]">
                <Link
                  href={`/auto-subtitle-generator/${blog.Language}`}
                  className=""
                >
                  {blog.titleImage && (
                    <Image
                      src={urlFor(blog.titleImage).url()}
                      alt={blog.title}
                      className="w-full h-auto"
                      width={350}
                      height={200}
                      loading="lazy"
                    />
                  )}
                  <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
                    {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                  <div className="md:text-2xl text-xl font-bold pr-12 mt-[10px]">
                    {blog.title}
                  </div>
                </Link>
              </div>
            ))}
      </div>
    </div>
  );
};
export default ListPage;
