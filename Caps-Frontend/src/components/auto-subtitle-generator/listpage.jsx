"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import client from "../../sanity";

const ListPage = () => {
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
    <div className="flex flex-col justify-center items-center mt-[42px]">
      <div
        className="text-[48px]  font-normal "
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Instant Video Subtitles in Indian Languages
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1  md:gap-14 gap-4 md:mt-10">
        {blogs.map((blog) => (
          <div key={blog._id} className="w-[372px] h-[302px]">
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
                />
              )}
              <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
                {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
              </div>

              <div className="text-2xl font-bold pr-12 mt-[10px]">{blog.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ListPage;
