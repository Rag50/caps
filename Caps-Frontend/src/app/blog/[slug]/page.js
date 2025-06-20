import React from "react";
import client from "../../../sanity";
import { urlFor } from "../../../imageUrlBuilder";
import BlogContentPage from "../../../components/blogs/BlogsContentPage";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import Footer from "../../../components/home/Footer";
import PromotionalBannerBlog from "../../../components/blogs/promotionalBannerBlog";
import AdDialog from "../../../components/blogs/adDialog";

export async function generateMetadata({ params }) {
  const { slug } = params;
  const blog = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{_id, title, body, publishedAt, titleImage, author}`,
    { slug }
  );

  const imageUrl = urlFor(blog.titleImage).url();
  return {
    title: { absolute: blog.title },
    description: blog.body[0]?.children[0]?.text ?? '',
    alternates: {
      canonical: `https://capsai.co/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.body[0]?.children[0]?.text || "Blog post description",
      url: `https://capsai.co/blog/${slug}`,
      siteName: "capsai.co",
      images: [
        {
          url: imageUrl || "https://capsai.co/default-image.jpg",
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.body[0]?.children[0]?.text || "Blog post description",
      images: [imageUrl || "https://capsai.co/default-image.jpg"],
    },
    // Adding structured data in the metadata
    script: [
      {
        type: "application/ld+json",
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://capsai.co/blog/${slug}`,
        },
        headline: blog.title,
        image: {
          "@type": "ImageObject",
          url: imageUrl || "https://capsai.co/default-image.jpg",
          width: 1200,
          height: 630,
          alt: blog.title,
        },

        datePublished: blog.publishedAt,
        dateModified: blog.publishedAt, // Assuming no modification date stored, using published date
        author: {
          "@type": "Person", // Or Organization if author is a company
          name: blog.author || "Caps Ai", // Use blog author or a default name
          // Optionally add url or other properties if available in Sanity
        },
        description: blog.body[0]?.children[0]?.text || "Blog post description",
      },
    ],
  };
}

export default async function BlogContent({ params }) {
  const { slug } = params; // Access the slug from params

  const blog = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{_id, title, body, publishedAt, titleImage, author}`,
    { slug }
  );

  const components = {
    types: {
      image: ({ value }) => {
        if (!value?.asset?._ref) {
          return null;
        }
        return (
          <div className="my-8 relative w-full h-80 md:h-96">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || blog.title}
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
      normal: ({ children }) => (
        <p className="text-[16px] mb-5 text-[#5F6062]">{children}</p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4">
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

  return (
    <>
      {/* <AdDialog /> */}
      <article className="flex flex-col items-start w-full px-0 md:px-[125px] mt-20 gap-8 ">
        <div className="w-full gap-4 md:gap-0 flex flex-col md:flex-row items-center justify-between">
          <div className="px-4 md:px-0 w-full md:w-1/2">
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
          <div className="w-full md:w-1/2">
            {blog.titleImage && (
              <figure>
                <Image
                  src={urlFor(blog.titleImage).url()}
                  alt={blog.title}
                  width={600}
                  height={600}
                  quality={100}
                  priority
                  className="w-full object-cover rounded-none"
                />
                {/* <figcaption className="text-sm mt-2 text-gray-600">
                  {blog.title}
                </figcaption> */}
              </figure>
            )}
          </div>
        </div>
        <div className="px-5 md:px-0 flex md:flex-row flex-col w-full gap-0 md:gap-20 mt-0 md:mt-[64px]">
          <div className="w-full md:w-2/3">
            {blog.body && (
              <>
                <div className="md:hidden">
                  {blog.body
                    .slice(0, Math.ceil(blog.body.length / 2))
                    .map((item, index) => (
                      <PortableText
                        key={index}
                        value={[item]}
                        components={components}
                      />
                    ))}

                  {/* Promotional banner for mobile (in-content) */}
                  {/* <PromotionalBannerBlog /> */}

                  {/* Second half of content */}
                  {blog.body
                    .slice(Math.ceil(blog.body.length / 2))
                    .map((item, index) => (
                      <PortableText
                        key={`second-${index}`}
                        value={[item]}
                        components={components}
                      />
                    ))}
                </div>

                {/* For desktop: Show full conten</div>t without interruption */}
                <div className="hidden md:block">
                  <PortableText value={blog.body} components={components} />
                </div>
              </>
            )}
          </div>
          {/* Promotional banner with sticky positioning */}
          <div className="hidden md:block md:w-1/3 ">
            <div className="sticky top-20">
              <PromotionalBannerBlog />
            </div>
          </div>
        </div>
        {/* <div className="items-center w-full px-5 md:px-0">
        <RelatedPosts blogs={blog} blogId={blog._id} />{" "}
      </div> */}

        <BlogContentPage slug={slug} />
      </article>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
