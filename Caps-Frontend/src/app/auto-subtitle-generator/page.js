import React, { cache } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import client from "../../sanity";
import { urlFor } from "../../imageUrlBuilder";

const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
  ssr: false,
});

export const metadata = {
  title: "Auto Subtitle Generator | Indian Language Video Subtitles",
  description:
    "Generate automatic subtitles for your videos in multiple Indian languages. Fast, accurate and AI-powered subtitle generation tool.",
  openGraph: {
    title: "Auto Subtitle Generator | Indian Language Video Subtitles",
    description:
      "Generate automatic subtitles for your videos in multiple Indian languages",
    type: "website",
  },
};

// Use React.cache for data fetching as a best practice
const getAllFeatures = cache(async () => {
  const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt, titleImage, Language}`;
  return await client.fetch(query);
});


export default async function LanguageFeature() {
  const blogs = await getAllFeatures();
  // console.log("Fetched language features:", blogs);
  
  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col justify-center items-center mt-[52px] md:p-0 p-4">
        <div
          className="md:text-[48px] text-[32px] font-normal text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Instant Video Subtitles in Indian Languages
        </div>

        <div className="grid grid-cols-1 gap-4 mt-5 md:grid-cols-3 md:gap-14 md:mt-10">
          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <div
                key={blog._id}
                className="md:w-[372px] w-[349px] h-[302px]"
              >
                <Link
                  href={`/auto-subtitle-generator/${blog.slug.current}`}
                  className=""
                >
                  {blog.titleImage && (
                    <Image
                      src={urlFor(blog.titleImage).url()}
                      alt={blog.title}
                      className="w-full h-auto"
                      width={350}
                      height={200}
                      loading="lazy"
                    />
                  )}
                  <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
                    {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                  <div className="md:text-2xl text-xl font-bold pr-12 mt-[10px]">
                    {blog.title}
                  </div>
                </Link>
              </div>
            ))
          ) : (
            // This is an "Empty State," not a "Loading State."
            // It will only show if your Sanity query returns no items.
            <div className="text-center text-gray-500 col-span-full">
              <p>No language features found at this time.</p>
            </div>
          )}
        </div>
      </div>
      <div className="px-4 mb-20 md:px-20">
        <CTAfooter />
      </div>
      <Footer />
    </main>
  );
}