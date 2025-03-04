// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from "../../sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import Link from "next/link";
import RelatedPosts from "../ui/relatedposts";
const BlogContentPage = ({ slug }) => {
  const [blog, setBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    if (slug) {
      const fetchBlog = async () => {
        const query = `*[_type == "post" && slug.current == $slug][0]{_id, title, author, body, publishedAt, image}`;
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
        const query = `*[_type == "post"]{_id, title, slug, publishedAt, image}`;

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
 console.log(blog)
  const components = {
    types: {
      image: ({ value }) => {
        if (!value?.asset?._ref) {
          return null;
        }
        return (
          <div className="my-8 relative w-full h-80 md:h-96">
            <Image
              src={urlForImage(value).url()}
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
      normal: ({ children }) => <p className="text-base mb-5">{children}</p>,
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
    <article className="flex flex-col items-start w-full px-4 md:px-[125px] mt-20 gap-8">
      <div className="w-full gap-4 md:gap-0 flex flex-col md:flex-row items-center justify-between">
        <div className="w-full md:w-1/2">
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
        {blog.image && (
          <Image
            src={urlFor(blog.image).url()} // Use the URL builder here
            alt={blog.title}
            // layout="responsive"
            width={250}
            height={250}
            className="w-full md:w-1/2"
          />
        )}
      </div>
      <div className="flex md:flex-row flex-col w-full gap-0 md:gap-20 mt-0 md:mt-[64px]">
     

<div className="w-full md:w-2/3">
  {blog.body && (
    <>
      {/* For mobile: Split the content and insert banner in the middle */}
      <div className="md:hidden">
        {blog.body.slice(0, Math.ceil(blog.body.length / 2)).map((item, index) => (
          <PortableText key={index} value={[item]} components={components} />
        ))}
        
        {/* Promotional banner for mobile (in-content) */}
        <div className="w-full bg-[#007BFF] h-fit flex flex-col p-6 items-center justify-start text-white text-center gap-3 rounded-[20px] my-8">
          <h1
            className="text-[24px]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Subtitle Your Videos in Just 10 Seconds
          </h1>
          <h2 className="text-sm">Say goodbye to complex editing</h2>
          <Link
            href={"/upload-video"}
            className="bg-white px-5 py-1.5 text-black rounded-[10px] font-semibold mt-4"
          >
            Get started
          </Link>
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/blog/blogCTAImage.png"
            }
            alt="blog capsai"
            width={120}
            height={120}
            className="w-full h-full mt-4"
          />
        </div>
        
        {/* Second half of content */}
        {blog.body.slice(Math.ceil(blog.body.length / 2)).map((item, index) => (
          <PortableText key={`second-${index}`} value={[item]} components={components} />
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
        <div className="hidden md:block w-full md:w-1/3 bg-[#007BFF] h-fit  flex-col p-10 items-center justify-start text-white text-center gap-4 rounded-[20px]">
          <h1
            className="text-[32px]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Subtitle Your Videos in Just 10 Seconds
          </h1>
          <h2>Say goodbye to complex editing</h2>
          <Link
            href={"/upload-video"}
            className="bg-white px-6 py-2 text-black rounded-[10px] font-semibold mt-7 md:mt-[42px]"
          >
            Get started
          </Link>
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/blog/blogCTAImage.png"
            }
            alt="blog capsai"
            width={150}
            height={150}
            className="w-full h-full mt-7 md:mt-[42px]"
          />
        </div>
      </div>
      <div className="items-center w-full ">
        <RelatedPosts blogs={blogs} blogId={blog._id} />{" "}
      </div>
    </article>
  );
};

export default BlogContentPage;
