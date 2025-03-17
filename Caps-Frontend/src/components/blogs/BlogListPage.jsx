"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
// import { NextSeo } from "next-seo";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import Head from "next/head";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [tabname, settabname] = useState(tabs[0].name);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const query = `*[_type == "post"]{_id, title, slug, publishedAt, titleImage}`;

        if (!client || typeof client.fetch !== "function") {
          throw new Error("Sanity client is not properly initialized");
        }

        const result = await client.fetch(query);
        setBlogs(result);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);
  console.log("blogs", blogs);
  return (
    <div className="flex flex-col justify-center items-center mt-24 md:mt-[42px] mb-24 md:mb-[42px]">
      <div
        className="text-[32px] md:text-[48px] text-center  font-normal "
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Learn to Create Captivating Content
      </div>
      <div className="flex gap-2 p-2 md:p-4 overflow-x-auto w-full justify-center md:items-center items-start">
        {tabs.map((tab) => (
          <div
            key={tab.name}
            className={`px-4 md:px-6 md:py-4 py-3 rounded-[10px] md:text-[16px] text-[16px] font-medium transition-colors whitespace-nowrap ${
              tabname === tab.name
                ? "bg-black text-white"
                : "bg-[#F0F0F0] text-black"
            }`}
            onClick={() => settabname(tab.name)}
          >
            {tab.name}
          </div>
        ))}
      </div>

      <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-32">
      

        {blogs.map((blog) => (
          <Link
            href={`/blog/${blog.slug.current}`}
            className="w-full md:w-[372px] h-fit gap-4 flex flex-col"
            key={blog._id}
          >
            {blog.titleImage && (
              <Image
                src={urlFor(blog.titleImage).url()}
                alt={blog.title}
                className="w-full h-[200px]"
                width={370}
                height={100}
              />
            )}
            <div className="">
              {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
              })}
            </div>

            <div className="text-2xl font-bold">{blog.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;
const tabs = [
  { name: "All Posts", href: "/all-posts" },
  { name: "Creator Tips", href: "/creator-tips" },
  { name: "Multilanguage", href: "/multilanguage" },
  { name: "Marketing", href: "/marketing" },
  { name: "Startup", href: "/startup" },
  { name: "Ai tools", href: "/ai-tools" },
  { name: "Podcast", href: "/podcast" },
];
