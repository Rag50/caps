import { cache } from "react";
import React from "react";
import client from "../../../sanity";
import dynamic from "next/dynamic";
import ButtonUI from "../../../components/ui/uploadButton";
import Image from "next/image";
import { urlFor } from "../../../imageUrlBuilder";

// Dynamically import components that may not be needed for server-side rendering
const Footer = dynamic(() => import("../../../components/home/Footer"), {
  ssr: false,
});
const ReaderPage = dynamic(
  () => import("../../../components/auto-subtitle-generator/readerpage"),
  { ssr: false }
);

// 1. Use React.cache to prevent fetching the same data multiple times per request
const getFeatureBySlug = cache(async (slug) => {
  const query = `*[_type == "Fetures" && slug.current == $slug][0]{_id, Language, title, ctaImage, stepImages}`;
  return await client.fetch(query, { slug });
});

// 2. Create complete and descriptive metadata for better SEO
export async function generateMetadata({ params }) {
  const { slug } = params;
  const feature = await getFeatureBySlug(slug);

  // Return a default object if the feature isn't found
  if (!feature) {
    return {
      title: "Feature Not Found | CapsAI",
      description: "The page you are looking for could not be found.",
    };
  }

  const imageUrl = feature.ctaImage ? urlFor(feature.ctaImage).url() : "https://capsai.co/default-image.jpg";
  const pageTitle = `AI ${feature.Language} Subtitle Generator | CapsAI`;
  const pageDescription = `Effortlessly generate accurate ${feature.Language} subtitles for any video using CapsAI's free AI-powered tool. Fast, easy, and no registration required.`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `https://capsai.co/auto-subtitle-generator/${slug}`,
    },
    openGraph: {
      type: "website",
      title: pageTitle,
      description: pageDescription,
      url: `https://capsai.co/auto-subtitle-generator/${slug}`,
      siteName: "capsai.co",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Generate ${feature.Language} Subtitles with CapsAI`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
  };
}

// 3. Rename component to PascalCase (FeaturePage) and use the cached data fetch
export default async function FeaturePage({ params }) {
  const { slug } = params;
  const blog = await getFeatureBySlug(slug);

  // Return null or a 'not found' component if no data
  if (!blog) {
    return <div>Feature not found.</div>;
  }

  return (
    <article>
      <div className="md:mt-10 mt-[100px] mb-20">
        <div className="flex flex-col item-center justify-center md:gap-[100px] gap-[50px] md:px-[120px] px-4">
          <div className="flex flex-col justify-between gap-12 md:flex-row">
            <div className="flex flex-col justify-between w-full md:w-1/2">
              <div className="flex flex-col items-center justify-center bg-white md:items-start">
                <div
                  className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 w-[256px] md:w-[193px] px-6 rounded-l-full rounded-r-full overflow-hidden relative`}
                >
                  <div className="flex items-center justify-center">
                    <h1
                      className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]   text-[14px] `}
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: "italic",
                      }}
                    >
                      Free Subtitle Tool
                    </h1>
                  </div>
                </div>
                <h2
                  className="md:text-[42px] text-[29px] text-center md:text-start font-normal mt-[18px]"
                  style={{ fontFamily: "Anton, sans-serif" }}
                >
                  Easily add {blog.Language} subtitles
                  <br /> to any video
                </h2>
                <h2 className="md:text-[16px] text-center md:text-start text-[14px] text-[#5F6062] mt-[18px]">
                  Capsai offers fast and accurate AI-powered <br />
                  subtitle generation for your videos.
                </h2>
                <div className="mt-8">
                  <ButtonUI
                    buttonname={`Generate ${blog.Language} Subtitles`}
                  />
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="flex py-4 md:py-0 rounded-3xl justify-center items-center bg-[linear-gradient(282.98deg,_rgba(231,_255,_238,_0.6)_2.46%,_rgba(229,_234,_255,_0.6)_51.52%,_rgba(251,_230,_243,_0.6)_95.11%)]">
                {blog.ctaImage && (
                  // 4. Remove 'isMobile' and use CSS for responsive sizing
                  <Image
                    src={urlFor(blog.ctaImage).url()}
                    alt={blog.title || `CTA for ${blog.Language} subtitles`}
                    width={386} // Use the largest width for aspect ratio
                    height={400} // Use the largest height
                    priority
                    // Let Tailwind classes handle the responsive size
                    className="h-auto w-[240px] md:w-[386px]"
                  />
                )}
              </div>
            </div>
          </div>
          <ReaderPage blog={blog} />
        </div>
      </div>
      <Footer />
    </article>
  );
}