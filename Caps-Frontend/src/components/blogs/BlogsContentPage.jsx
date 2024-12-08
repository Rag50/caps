// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from "../../sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import { isMobile } from "react-device-detect";
import RelatedPosts from "../ui/relatedposts";
const BlogContentPage = ({ blogslist, slug }) => {
  const [blog, setBlog] = useState(null);
  useEffect(() => {
    if (slug) {
      const fetchBlog = async () => {
        const query = `*[_type == "post" && slug.current == $slug][0]{_id, title, body, publishedAt, image,author,}`;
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

  console.log("first", blog);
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
    <div className="flex flex-col gap-[100px] px-[120px] mt-[100px]">
      <div className="flex md:flex-row flex-col  justify-between gap-12">
        <div className="md:w-1/2 w-full flex flex-col justify-between px-11">
          <div></div>
          <div className="flex flex-col justify-center md:items-start items-center bg-white">
            <div
              className="md:text-[42px] text-[29px] text-center md:text-start font-normal mt-[18px]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              {blog.title}
            </div>
            <div>
              {blog.publishedAt} | {blog.author}
            </div>
          </div>
          <div></div>
        </div>{" "}
        <div className="md:w-1/2 w-full">
          <div className="flex py-4 md:py-0 rounded-3xl justify-center items-center ">
            {blog.image && (
              <Image
                src={urlFor(blog.image).url()} // Use the URL builder here
                alt={blog.title}
                width={isMobile ? 240 : 386}
                height={isMobile ? 222 : 400}
                className="w-[240px] h-full md:w-[600px] md:h-full"
              />
            )}
          </div>
        </div>{" "}
      </div>
      <div className="flex flex-row justify-between gap-[80px]">
        <div className="w-full">
          <PortableText value={blog.body} components={components} />
        </div>
        <div className="w-[355px] h-[600px]">
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/blogsStaticAssets/blogMarketingBanner.png"
            }
            height={600}
            width={355}
          />
        </div>
      </div>

      <div>
        <RelatedPosts blogs={blogslist} blogId={blog._id+1} />
      </div>
    </div>
  );
};
//     <div className="flex justify-around ">
{
  /* <div>dsfsfds</div>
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
<div>dsfsfds</div> */
}

export default BlogContentPage;
