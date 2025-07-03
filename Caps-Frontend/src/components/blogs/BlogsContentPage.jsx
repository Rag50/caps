// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from "../../sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import Link from "next/link";
import RelatedPosts from "../ui/relatedposts";
import PromotionalBannerBlog from "./promotionalBannerBlog";
const BlogContentPage = ({ slug }) => {
  
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // Fixed the query by removing the extra space in "post "
        const query = `*[_type == "post"]{_id, title, slug, publishedAt, titleImage}`;

        if (!client || typeof client.fetch !== "function") {
          throw new Error("Sanity client is not properly initialized");
        }

        const result = await client.fetch(query);
        // console.log(result);
        setBlogs(result);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  return (
    <div className="items-center px-5 mx-auto y-2 md:px-0 sm:w-[83%] mt-3">
      <RelatedPosts blogs={blogs} blogId={"blog._id"} />{" "}
    </div>
  );
};

export default BlogContentPage;
