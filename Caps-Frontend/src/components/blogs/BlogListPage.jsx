"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
// import { NextSeo } from "next-seo";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [tabname, settabname] = useState(tabs[0].name);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // Fixed the query by removing the extra space in "post "
        const query = `*[_type == "post"]{_id, title, slug, publishedAt, image}`;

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
    <div className="flex flex-col justify-center items-center mt-[42px]">
      <div
        className="text-[48px]  font-normal "
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Learn to Create Captivating Content
      </div>
      {/* <div className="flex gap-2 p-4 overflow-x-auto">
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
      </div> */}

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
              {blog.image && (
                <Image
                  src={urlFor(blog.image).url()}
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
