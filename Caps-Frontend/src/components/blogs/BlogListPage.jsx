"use client"
import React, { useEffect, useState } from "react";
import BlogList from "./common/BlogList";
import client from '../../sanity';
import { NextSeo } from 'next-seo'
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

  console.log("blogs",blogs);
  return (
    <div>
      <h1>Blog List</h1>
      <BlogList blogs={blogs} />
    </div>
  );
};

export default BlogListPage;
