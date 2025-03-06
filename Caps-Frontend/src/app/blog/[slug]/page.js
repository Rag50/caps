"use client";
import React, { useEffect, useState } from "react";
import client from "../../../sanity";
import BlockContent from "@sanity/block-content-to-react";
import serializers from "../../../BlockContent";
import { PortableText } from "@portabletext/react";
import BlogContentPage from "../../../components/blogs/BlogsContentPage";
const BlogContent = ({ params }) => {
  const { slug } = params; // Access the slug from params

  // useEffect(() => {
  //   if (slug) {
  //     const fetchBlog = async () => {
  //       const query = `*[_type == "post" && slug.current == $slug][0]{_id, title, body, publishedAt, image}`;
  //       try {
  //         const result = await client.fetch(query, { slug });
  //         setBlog(result);
  //       } catch (error) {
  //         console.error("Error fetching blog:", error);
  //       }
  //     };

  //     fetchBlog();
  //   }
  // }, [slug]);

  // if (!blog) return <div>Loading...</div>;

  return (
    <>
      <BlogContentPage slug={slug} />
    </>
  );
};

export default BlogContent;
