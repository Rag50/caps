"use client";

import React, { useEffect, useState } from "react";
import client from "../../sanity";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";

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
        console.error("Error fetching blogs:", error);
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
      <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
      <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
    </div>
  );
  
  return (
    <div className="flex flex-col justify-center items-center mt-24 md:mt-[42px] mb-24 md:mb-[42px]">
      <div
        className="text-[32px] md:text-[48px] text-center font-normal"
        style={{ fontFamily: "Anton, sans-serif" }}
      >
        Learn to Create Captivating Content
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-2 md:p-4 overflow-x-auto w-full justify-center items-center">
        {tabs.map((tab) => (
          <div
            key={tab.value}
            className={`px-4 md:px-6 md:py-4 py-3 rounded-[10px] text-[16px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              tabname === tab.value
                ? "bg-black text-white"
                : "bg-[#F0F0F0] text-black"
            }`}
            onClick={() => setTabname(tab.value)}
          >
            {tab.name}
          </div>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-32">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : currentBlogs.length === 0 ? (
          <p className="col-span-full text-center text-lg text-gray-500">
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
                  className="w-full h-[200px] object-cover rounded-lg"
                  width={370}
                  height={200}
                />
              )}
              <div className="text-gray-500 text-sm">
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
            className={`px-4 py-2 rounded bg-gray-200 ${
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
            className={`px-4 py-2 rounded bg-gray-200 ${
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
