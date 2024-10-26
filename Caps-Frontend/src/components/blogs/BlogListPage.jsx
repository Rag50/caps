"use client";
import React, { useEffect, useState } from "react";
import BlogList from "./common/BlogList";
import client from "../../sanity";
import { NextSeo } from "next-seo";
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

  console.log("blogs", blogs);
  return (
    <div>
      <h1>Blog List</h1>
      <ul>
        {blogs.map((blog) => (
          <li key={blog._id}>
            <Link href={`/blog/${blog.slug.current}`}>
              <h2>{blog.title}</h2>
              {blog.image && blog.image.asset && (
                <Image
                  src={blog.image.asset.url}
                  alt={blog.title}
                  width={200}
                  height={100}
                />
              )}
              <p>
                Published on: {new Date(blog.publishedAt).toLocaleDateString()}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogListPage;
