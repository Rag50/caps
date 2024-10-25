// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from "../../../sanity";
import BlockContent from "@sanity/block-content-to-react";
import serializers from "../../../BlockContent";
import { PortableText } from '@portabletext/react';
const BlogContentPage = ({ params }) => {
  const [blog, setBlog] = useState(null);
  const { slug } = params; // Access the slug from params

  useEffect(() => {
    if (slug) {
      const fetchBlog = async () => {
        const query = `*[_type == "post" && slug.current == $slug][0]{_id, title, body, publishedAt, image}`;
        try {
          const result = await client.fetch(query, { slug });
          setBlog(result);
        } catch (error) {
          console.error("Error fetching blog:", error);
        }
      };

      fetchBlog();
    }
  }, [slug]);

  if (!blog) return <div>Loading...</div>;

  return (
    <div>
      <h1>{blog.title}</h1>
      {blog.image && blog.image.asset && (
        <img
          src={blog.image.asset.url}
          alt={blog.title}
          style={{ width: "100%", height: "auto" }}
        />
      )}
      <p>Published on: {new Date(blog.publishedAt).toLocaleDateString()}</p>
      <PortableText value={blog.body} />
    </div>
  );
};

export default BlogContentPage;
