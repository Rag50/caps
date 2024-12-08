"use client";
import React, { useEffect, useState } from "react";
import client from "../../../sanity";
import BlockContent from "@sanity/block-content-to-react";
import serializers from "../../../BlockContent";
import { PortableText } from "@portabletext/react";
import BlogContentPage from "../../../components/blogs/BlogsContentPage";
import Footer from "@/components/home/Footer";
const BlogContent = ({ params }) => {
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

  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      const query = `*[_type == "post"]{_id, title, slug, publishedAt, image}`;
      try {
        console.log(query);
        const result = await client.fetch(query);
        setBlogs(result);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  if (!blog) return <div>Loading...</div>;

  return (
    <div>
      <BlogContentPage blogslist={blogs} slug={slug} />
      <div className="mt-[100px]"><Footer/></div>
      
    </div>
  );
};

export default BlogContent;
