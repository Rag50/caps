import React from "react";
import { notFound } from "next/navigation";
import client from "../../../sanity";
import { urlFor } from "../../../imageUrlBuilder";
import BlogContentPage from "../../../components/blogs/BlogsContentPage";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import Footer from "../../../components/home/Footer";
import PromotionalBannerBlog from "../../../components/blogs/promotionalBannerBlog";

// ----------------------
//  GENERATE METADATA
// ----------------------
export async function generateMetadata({ params }) {
  const { slug } = params;

  const blog = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      _id, title, body, publishedAt, titleImage, author
    }`,
    { slug }
  );

  // ❗ If blog does not exist → prevent server crash
  if (!blog) {
    return {
      title: "Blog not found - capsai.co",
      description: "This blog post does not exist.",
      alternates: {
        canonical: `https://capsai.co/blog/${slug}`,
      },
    };
  }

  const imageUrl = blog.titleImage
    ? urlFor(blog.titleImage).url()
    : "https://capsai.co/default-image.jpg";

  const plainTextDescription =
    blog.body
      ?.map(b => b?.children?.map(c => c?.text).join(" "))
      ?.join(" ")
      ?.slice(0, 160) ||
    `Read our latest article: ${blog.title}`;

  return {
    title: blog.title,
    description: plainTextDescription,
    alternates: {
      canonical: `https://capsai.co/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description: plainTextDescription,
      url: `https://capsai.co/blog/${slug}`,
      siteName: "capsai.co",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: plainTextDescription,
      images: [imageUrl],
    },
  };
}

// ----------------------
//  MAIN BLOG PAGE
// ----------------------
export default async function BlogContent({ params }) {
  const { slug } = params;

  const blog = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      _id, title, body, publishedAt, titleImage, author
    }`,
    { slug }
  );

  // ❗ Prevent server-side crash → show 404 instead
  if (!blog) {
    return notFound();
  }

  const components = {
    types: {
      image: ({ value }) => {
        if (!value?.asset?._ref) return null;
        return (
          <div className="relative w-full my-8 h-80 md:h-96">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || blog.title || "Blog image"}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        );
      },
    },
    block: {
      h1: ({ children }) => (
        <h1 className="mt-8 mb-4 text-3xl font-bold">{children}</h1>
      ),
      h2: ({ children }) => (
        <h2 className="mt-6 mb-3 text-2xl font-bold">{children}</h2>
      ),
      h3: ({ children }) => (
        <h3 className="mt-4 mb-2 text-xl font-bold">{children}</h3>
      ),
      normal: ({ children }) => (
        <p className="text-[16px] mb-5 text-[#5F6062]">{children}</p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="pl-4 my-4 italic border-l-4 border-gray-300">
          {children}
        </blockquote>
      ),
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-bold text-2xl text-[#000000]">
          {children}
        </strong>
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
        <ul className="pl-5 mb-5 list-disc">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="pl-5 mb-5 list-decimal">{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className="mb-1">{children}</li>,
      number: ({ children }) => <li className="mb-1">{children}</li>,
    },
  };

  return (
    <>
      <article className="flex flex-col items-start w-full px-0 md:px-[125px] mt-20 gap-8 dark:bg-black md:mt-0 md:pt-20">
        
        {/* HEADER */}
        <div className="flex flex-col items-center justify-between w-full gap-4 md:gap-0 md:flex-row">
          <div className="w-full px-4 md:px-0 md:w-1/2">
            <h1
              className="md:text-[62px] text-[32px] pr-0 md:pr-[42px]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              {blog.title}
            </h1>
            <div className="flex gap-2 my-3 md:my-0">
              <p>{blog.publishedAt && new Date(blog.publishedAt).toLocaleDateString()}</p>|
              <h1>{blog.author || "CapsAI"}</h1>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            {blog.titleImage && (
              <figure>
                <Image
                  src={urlFor(blog.titleImage).url()}
                  alt={blog.title || "Blog Image"}
                  width={600}
                  height={600}
                  quality={100}
                  priority
                  className="object-cover w-full px-3 rounded-none md:px-0"
                />
              </figure>
            )}
          </div>
        </div>

        {/* BODY + Sidebar */}
        <div className="px-5 md:px-0 flex md:flex-row flex-col w-full gap-0 md:gap-20 mt-0 md:mt-[64px] dark:bg-black">
          <div className="w-full md:w-2/3">
            {blog.body && (
              <>
                {/* Mobile */}
                <div className="md:hidden">
                  <PortableText value={blog.body} components={components} />
                  <div className="my-6">
                    <PromotionalBannerBlog />
                  </div>
                </div>

                {/* Desktop */}
                <div className="hidden md:block">
                  <PortableText value={blog.body} components={components} />
                </div>
              </>
            )}
          </div>

          {/* Right Sticky Banner (Desktop) */}
          <div className="hidden dark:bg-black md:block md:w-1/3">
            <div className="sticky top-20">
              <PromotionalBannerBlog />
            </div>
          </div>
        </div>
      </article>

      {/* Related Blogs / Next section */}
      <BlogContentPage slug={slug} />

      <footer>
        <Footer />
      </footer>
    </>
  );
}
