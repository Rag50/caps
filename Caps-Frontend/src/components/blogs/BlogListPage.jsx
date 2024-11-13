"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
import { NextSeo } from "next-seo";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import BlockContent from "@sanity/block-content-to-react"; // Import BlockContent

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const query = `*[_type == "post"]{_id, title, slug, publishedAt, image, body}`;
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
    <div className="justify-start items-start">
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
                  {/* Render the body content */}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;
