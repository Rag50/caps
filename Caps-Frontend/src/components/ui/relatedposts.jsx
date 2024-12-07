import React from "react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "../../imageUrlBuilder";

const RelatedPosts = ({ blogs, blogId }) => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const checkScrollButtons = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640); // Adjust this breakpoint as needed
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    checkScrollButtons();
    scrollContainerRef.current.addEventListener("scroll", checkScrollButtons);

    return () => {
      window.removeEventListener("resize", checkMobile);
      scrollContainerRef.current?.removeEventListener(
        "scroll",
        checkScrollButtons
      );
    };
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    const scrollAmount = isMobile
      ? container.offsetWidth
      : container.offsetWidth * 0.8;
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  return (
    <div className="flex flex-col  gap-4">
      <div className="flex justify-between items-center">
        <div
          className="text-[24px] md:text-[32px]"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Related Posts
        </div>
        <Link href={"/auto-subtitle-generator"} className="underline text-[14px] md:text-[18px]">
          View all
        </Link>
      </div>
      <div className="md:max-w-full max-w-[350px] ">
        <div className="">
          <div
            className="flex overflow-x-auto space-x-6 pb-4 scroll-smooth snap-x snap-mandatory"
            ref={scrollContainerRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {blogs
              .filter((blog) => blog._id !== blogId)
              .map((blog) => (
                <div
                  key={blog._id}
                  className="flex-shrink-0 w-[349px] md:w-[372px] h-[302px]   transition-all duration-300 flex flex-col justify-between snap-center"
                >
                  <div key={blog._id} className="">
                    <Link
                      href={`/auto-subtitle-generator/${blog.Language}`}
                      className=""
                    >
                      {blog.titleImage && (
                        <Image
                          src={urlFor(blog.titleImage).url()}
                          alt={blog.title}
                          className="w-full h-auto"
                          width={350}
                          height={200}
                        />
                      )}
                      <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
                        {new Date(blog.publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "2-digit",
                            year: "numeric",
                          }
                        )}
                      </div>

                      <div className="md:text-2xl text-xl font-bold pr-12 mt-[10px]">
                        {blog.title}
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
          <div className="gap-[6px] ">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`bg-white dark:bg-black rounded-full p-2 shadow-md  mr-1 ${
                !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`bg-white dark:bg-black rounded-full p-2 shadow-md ml-1 ${
                !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedPosts;
