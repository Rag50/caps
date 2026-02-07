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
const FAQSection2 = dynamic(() => import("@/components/home/FAQSection2"), {
  ssr: false,
});

export const metadata = {
  title: "Auto Subtitle Generator | Indian Language Video Subtitles",
  description:
    "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool for YouTube, Instagram Reels & Shorts.",
  keywords: [
    "auto subtitle generator",
    "AI subtitles",
    "video caption generator",
    "Indian language subtitles",
    "Hindi subtitles generator",
    "Tamil subtitles",
    "Telugu captions",
    "Hinglish subtitles",
    "add subtitles to video",
    "YouTube subtitle generator",
    "Instagram Reels captions",
    "automatic video transcription",
    "CapsAI",
    "online subtitle editor"
  ],
  authors: [{ name: "CapsAI" }],
  metadataBase: new URL("https://capsai.co"),
  alternates: {
    canonical: "https://capsai.co/auto-subtitle-generator",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Auto Subtitle Generator | Indian Language Video Subtitles",
    description:
      "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool for YouTube, Instagram Reels & Shorts.",
    type: "website",
    url: "/",
    siteName: "CapsAI",
    locale: "en_US",
    images: [
      {
        url: "/seo-image1.avif",
        width: 1200,
        height: 630,
        alt: "CapsAI Auto Subtitle Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Subtitle Generator | Indian Language Video Subtitles",
    description:
      "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool.",
    images: ["/seo-image1.avif"],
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
        {/* Hero Section */}
        <div className="w-full max-w-[1230px] flex flex-col md:flex-row items-center justify-between px-8 md:px-2 gap-10 md:gap-20 mb-28">
          {/* Left Column: Text & Button */}
          <div className="flex-1 flex flex-col items-start gap-6">
            <h1
              className="text-[32px] md:text-[56px] font-bold leading-tight text-left"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              AI Subtitle Generator <br className="hidden md:block" />
              for Hinglish & Regional Languages
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 text-left">
              Auto subtitle generator built for creators in India - generate accurate Hindi subtitles, Tamil subtitles and captions for YouTube, Instagram Reels, Shorts & OTT in seconds.
            </p>
            <div className="mt-2 w-full md:w-auto">
              <Link href="/upload-video" className="w-full">
                <button
                  className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-8 py-4 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
                >
                  Generate Subtitles
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="flex-1 w-full flex justify-center md:justify-end">
            <div className="relative w-full max-w-[500px] aspect-square">
              <Image
                src="/seo-image1.avif"
                alt="AI Subtitle Generator Preview"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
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

      {/* How it Works Section */}
      <div className="w-full max-w-[1370px] mx-auto px-8 md:px-16 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">
        {/* Image Column */}
        <div className="flex-1 w-full flex justify-center md:justify-start">
          <div className="relative w-full max-w-[500px] aspect-square">
            <Image
              src="/seo-image2.avif"
              alt="How it works"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Text Column */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h2
            className="text-[32px] md:text-[40px] font-normal leading-tight text-left"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            How the CapsAI Auto Subtitle Generator Works
          </h2>
          <ol className="list-decimal list-outside ml-5 space-y-3 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li>Upload your video or paste a YouTube link.</li>
            <li>Select your subtitle language (Hindi, Tamil, Telugu, etc.).</li>
            <li>AI generates perfectly timed subtitles automatically.</li>
            <li>Edit, style and export subtitles in seconds.</li>
          </ol>
          <div className="mt-1 w-full md:w-auto">
            <Link href="/upload-video" className="w-full">
              <button
                className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-20 py-3 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
              >
                Try now
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Why CapsAI Section */}
      <div className="w-full max-w-[1370px] mx-auto px-8 md:px-16 mb-10 flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-20">
        {/* Text Column */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h2
            className="text-[32px] md:text-[40px] font-normal leading-tight text-left"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Why CapsAI Is Built for Indian Creators
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-3 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li>Accurate transcription for Indian accents & Hinglish</li>
            <li>Optimized for Reels, Shorts & vertical video</li>
            <li>Fast processing with simple pricing</li>
            <li>Boosts watch time, reach & accessibility</li>
          </ul>
          <div className="mt-1 w-full md:w-auto">
            <Link href="/upload-video" className="w-full">
              <button
                className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-10 py-3 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
              >
                Generate Subtitles
              </button>
            </Link>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex-1 w-full flex justify-center md:justify-end">
          <div className="relative w-full max-w-[500px] aspect-square">
            <Image
              src="/seo-image3.avif"
              alt="Why CapsAI"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
      <div>
        <FAQSection2 />
      </div>
      <div className="px-4 mb-20 md:px-20">
        <CTAfooter />
      </div>
      <Footer />
    </main>
  );
}