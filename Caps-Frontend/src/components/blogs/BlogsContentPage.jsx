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
  console.log(blog);
  // const components = {
  //   block: {
  //     h1: ({ children }) => (
  //       <h1 className="text-[36px] font-bold mb-5">{children}</h1>
  //     ),
  //     h2: ({ children }) => (
  //       <h2 className="text-[32px] font-semibold mb-4">{children}</h2>
  //     ),
  //     h3: ({ children }) => (
  //       <h3 className="text-xl font-medium mb-3">{children}</h3>
  //     ),
  //     normal: ({ children }) => <p className="text-[18px] mb-3">{children}</p>,
  //   },
  //   list: {
  //     bullet: ({ children }) => (
  //       <ul className="list-disc pl-5 mb-2">{children}</ul>
  //     ),
  //   },
  //   listItem: {
  //     bullet: ({ children }) => <li className="mb-1">{children}</li>,
  //   },
  // };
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

  if (!blog) return <div>Loading...</div>;
  return (
    <article className="flex flex-col items-center w-full px-4 md:px-[125px] mt-20 gap-8">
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
            width={50}
            height={50}
            className="w-full md:w-1/2"
          />
        )}
      </div>
      <div className="flex md:flex-row flex-col w-full gap-0 md:gap-20 mt-0 md:mt-[64px]">
        <div className="w-full md:w-2/3">
          <PortableText value={blog.body} components={components} />
        </div>
        <div className="w-full md:w-1/3 bg-[#007BFF] h-fit flex flex-col p-10 items-center justify-start text-white text-center gap-4 rounded-[20px]">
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
      {/* <div> <RelatedPosts blogs={blogs} blogId={blog._id} /> </div> */}
    </article>
  );
};

export default BlogContentPage;
