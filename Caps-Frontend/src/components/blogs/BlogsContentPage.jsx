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
  const [blog, setBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    if (slug) {
      const fetchBlog = async () => {
        const query = `*[_type == "post" && slug.current == $slug][0]{_id, title, author, body, publishedAt, titleImage}`;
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

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // Fixed the query by removing the extra space in "post "
        const query = `*[_type == "post"]{_id, title, slug, publishedAt, titleImage}`;

        if (!client || typeof client.fetch !== "function") {
          throw new Error("Sanity client is not properly initialized");
        }

        const result = await client.fetch(query);
        console.log(result);
        setBlogs(result);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  console.log(blog);
  const components = {
    types: {
      image: ({ value }) => {
        if (!value?.asset?._ref) {
          return null;
        }
        return (
          <div className="my-8 relative w-full h-80 md:h-96">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || "Blog post image"}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        );
      },
    },
    block: {
      h1: ({ children }) => (
        <h1 className="text-3xl font-bold mt-8 mb-4">{children}</h1>
      ),
      h2: ({ children }) => (
        <h2 className="text-2xl font-bold mt-6 mb-3">{children}</h2>
      ),
      h3: ({ children }) => (
        <h3 className="text-xl font-bold mt-4 mb-2">{children}</h3>
      ),
      normal: ({ children }) => (
        <p className="text-base mb-5 text-[#5F6062]">{children}</p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4">
          {children}
        </blockquote>
      ),
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-bold">{children}</strong>
      ),
      em: ({ children }) => <em className="italic">{children}</em>,
      link: ({ children, value }) => (
        <a
          href={value.href}
          className="text-blue-600 hover:underline"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc pl-5 mb-5">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal pl-5 mb-5">{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className="mb-1">{children}</li>,
      number: ({ children }) => <li className="mb-1">{children}</li>,
    },
  };

  if (!blog)
    return (
      <div>
        <div className="flex justify-center items-center h-screen w-full">
          <div className="animate-spin rounded-full h-24 w-24 border-t-2 border-b-2 border-[#303030]"></div>
        </div>
      </div>
    );
  return (
    <article className="flex flex-col items-start w-full px-0 md:px-[125px] mt-20 gap-8">
      <div className="w-full gap-4 md:gap-0 flex flex-col md:flex-row items-center justify-between">
        <div className="px-4 md:px-0 w-full md:w-1/2">
          <h1
            className="md:text-[62px] text-[32px] pr-0 md:pr-[42px]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            {blog.title}
          </h1>
          <div className="flex gap-2">
            <p> {new Date(blog.publishedAt).toLocaleDateString()}</p>|
            <h1>{blog.author}</h1>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          {blog.titleImage && (
            <Image
              src={urlFor(blog.titleImage).url()}
              alt={blog.title}
              layout="responsive"
              width={150}
              height={150}
              className="w-full  rounded-none"
            />
          )}
        </div>
      </div>
      <div className=" px-5 md:px-0 flex md:flex-row flex-col w-full gap-0 md:gap-20 mt-0 md:mt-[64px]">
        <div className="w-full md:w-2/3">
          {blog.body && (
            <>
              {/* For mobile: Split the content and insert banner in the middle */}
              <div className="md:hidden">
                {blog.body
                  .slice(0, Math.ceil(blog.body.length / 2))
                  .map((item, index) => (
                    <PortableText
                      key={index}
                      value={[item]}
                      components={components}
                    />
                  ))}

                {/* Promotional banner for mobile (in-content) */}
                {/* <PromotionalBannerBlog /> */}

                {/* Second half of content */}
                {blog.body
                  .slice(Math.ceil(blog.body.length / 2))
                  .map((item, index) => (
                    <PortableText
                      key={`second-${index}`}
                      value={[item]}
                      components={components}
                    />
                  ))}
              </div>

              {/* For desktop: Show full content without interruption */}
              <div className="hidden md:block">
                <PortableText value={blog.body} components={components} />
              </div>
            </>
          )}
        </div>
        {/* promotional banner */}
        <PromotionalBannerBlog />
      </div>
      <div className="items-center w-full px-5 md:px-0">
        <RelatedPosts blogs={blogs} blogId={blog._id} />{" "}
      </div>
    </article>
  );
};

export default BlogContentPage;
