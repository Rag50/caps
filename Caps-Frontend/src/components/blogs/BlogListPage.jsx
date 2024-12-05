"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
// import { NextSeo } from "next-seo";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import BlockContent from "@sanity/block-content-to-react"; // Import BlockContent

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [tabname, settabname] = useState(tabs[0].name);
  useEffect(() => {
    const fetchBlogs = async () => {
      const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt,titleImage}`;
      try {
        const result = await client.fetch(query);
        setBlogs(result);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  console.log("blogs", blogs);
  return (
    <div className="flex flex-col justify-center items-center mt-[42px]">
      <div
        className="text-[48px]  font-normal "
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Learn to Create Captivating Content
      </div>
      <div className="flex gap-2 p-4 overflow-x-auto">
        {tabs.map((tab) => (
          <div
            key={tab.name}
            className={`px-6 py-4 rounded-[10px] text-[16px] font-medium transition-colors whitespace-nowrap ${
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

      <div className="">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 "
          >
            <Link
              href={`/blog/${blog.slug.current}`}
              className="w-[372px] h-[302px]"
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
              <div>
                {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
              </div>

              <div className="text-2xl font-bold">{blog.title}</div>
            </Link>
          </div>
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
{
  /* <div className="justify-start items-start">
<h1>Blog List</h1>
<div className="flex gap-2">
  {blogs.map((blog) => (
    <div
      key={blog._id}
      className="relative border p-2 rounded-lg w-[350px] overflow-hidden"
    >
      <Link href={`/blog/${blog.slug.current}`}>
        {blog.image && (
          <Image
            src={urlFor(blog.image).url()}
            alt={blog.title}
            className="w-full h-auto"
            width={350}
            height={200}
          />
        )}
        <h2 className="text-[25px]">{blog.title}</h2>
        <p className="text-[16px]">
          Published on: {new Date(blog.publishedAt).toLocaleDateString()}
        </p>
         <div className="absolute inset-0 bg-black bg-opacity-75 text-white flex items-center justify-center opacity-0 transition-opacity duration-300 hover:opacity-100">
          <div className="p-4">
            <BlockContent blocks={blog.body} />{" "}
           
          </div>
        </div> 
      </Link> */
}
