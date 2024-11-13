// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from "../../sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
const BlogContentPage = ({ slug }) => {
  const [blog, setBlog] = useState(null);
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
  const components = {
    block: {
      h1: ({ children }) => (
        <h1 className="text-[36px] font-bold mb-5">{children}</h1>
      ),
      h2: ({ children }) => (
        <h2 className="text-[32px] font-semibold mb-4">{children}</h2>
      ),
      h3: ({ children }) => (
        <h3 className="text-xl font-medium mb-3">{children}</h3>
      ),
      normal: ({ children }) => <p className="text-[18px] mb-3">{children}</p>,
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc pl-5 mb-2">{children}</ul>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className="mb-1">{children}</li>,
    },
  };
  if (!blog) return <div>Loading...</div>;
  return (
    <div className="flex justify-around ">
      <div>dsfsfds</div>
      <article className="w-1/2">
        <h1>{blog.title}</h1>
        {blog.image && (
          <Image
            src={urlFor(blog.image).url()} // Use the URL builder here
            alt={blog.title}
            // layout="responsive"
            width={50}
            height={50}
          />
        )}
        <p>Published on: {new Date(blog.publishedAt).toLocaleDateString()}</p>
        <PortableText value={blog.body} components={components} />
      </article>
      <div>dsfsfds</div>
    </div>
  );
};

export default BlogContentPage;
