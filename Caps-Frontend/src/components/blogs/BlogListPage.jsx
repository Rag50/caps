"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";
import Script from "next/script";


const tabs = [
  { name: "All Posts", value: "all" },
  { name: "Creator Tips", value: "Creator Tips" },
  { name: "Multilanguage", value: "Multilanguage" },
  { name: "Marketing", value: "Marketing" },
  { name: "Startup", value: "Startup" },
  { name: "Ai tools", value: "Ai tools" },
  { name: "Podcast", value: "Podcast" },
];

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [tabname, setTabname] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        let query = `*[_type == "post"] | order(publishedAt desc) {
          _id, title, slug, publishedAt, titleImage, category
        }`;

        if (tabname !== "all") {
          query = `*[_type == "post" && category == "${tabname}"] | order(publishedAt desc) {
            _id, title, slug, publishedAt, titleImage, category
          }`;
        }

        const result = await client.fetch(query);
        setBlogs(result);
        setCurrentPage(1); // reset to first page on tab change
        setLoading(false);
      } catch (error) {
        // console.error("Error fetching blogs:", error);
        setError("Failed to load blogs.");
        setLoading(false);
      }
    }; 

    fetchBlogs();
  }, [tabname]);

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };
  const SkeletonCard = () => (
    <div className="w-full md:w-[372px] h-fit gap-4 flex flex-col animate-pulse">
      <div className="w-full h-[200px] bg-gray-200 rounded-lg"></div>
      <div className="w-1/3 h-4 bg-gray-200 rounded"></div>
      <div className="w-3/4 h-6 bg-gray-300 rounded"></div>
    </div>
  );
  
  return (
    <div className="flex flex-col justify-center items-center mt-24 md:pt-[42px] md:mt-0 mb-24 md:pb-[42px] md:mb-0 dark:bg-black">
      {/* ✅ Google AdSense ad unit */}
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7039378945132607"
        crossOrigin="anonymous"
      />
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-7039378945132607"
        data-ad-slot="5256393506"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>

      <Script id="ads-init">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>
      {/* ✅ End of Ad unit */}
      <div
        className="text-[32px] md:text-[48px] text-center font-normal"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Learn to Create Captivating Content
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center w-full gap-2 p-2 overflow-x-auto md:p-4">
        {tabs.map((tab) => (
          <div
            key={tab.value}
            className={`px-4 md:px-6 md:py-4 py-3 rounded-[10px] text-[16px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              tabname === tab.value
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-[#F0F0F0] text-black dark:bg-black dark:text-white"
            }`}
            onClick={() => setTabname(tab.value)}
          >
            {tab.name}
          </div>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="grid w-full grid-cols-1 gap-6 px-4 mt-10 md:grid-cols-2 lg:grid-cols-3 md:px-32">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : currentBlogs.length === 0 ? (
          <p className="text-lg text-center text-gray-500 col-span-full">
            No blogs found for <strong>{tabname}</strong>.
          </p>
        ) : (
          currentBlogs.map((blog) => (
            <Link
              href={`/blog/${blog.slug.current}`}
              className="w-full md:w-[372px] h-fit gap-4 flex flex-col"
              key={blog._id}
            >
              {blog.titleImage && (
                <Image
                  src={urlFor(blog.titleImage).url()}
                  alt={blog.title}
                  className="w-full h-full rounded-lg object-fit"
                  width={370}
                  height={200}
                />
              )}
              <div className="text-sm text-gray-500">
                {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
              </div>
              <div className="text-xl font-bold">{blog.title}</div>
            </Link>
          ))
        )}
      </div>

      {/* Pagination */}
      {blogs.length > blogsPerPage && (
        <div className="flex gap-4 mt-10">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded bg-gray-200 dark:bg-black dark:border dark:border-gray-700 ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Previous
          </button>
          <span className="flex items-center">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded bg-gray-200 dark:bg-black dark:border dark:border-gray-700 ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogListPage;
