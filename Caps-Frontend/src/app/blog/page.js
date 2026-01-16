import React from "react";
import { cache } from "react";
import BlogListPage from "../../components/blogs/BlogListPage";
import Footer from "../../components/home/Footer";
import client from "../../sanity";

export const metadata = {
  title: "CapsAI Blog | Insights on AI & Video Subtitles",
  description:
    "Explore the latest articles, tutorials, and insights from the CapsAI team.",
  alternates: {
    canonical: "https://capsai.co/blog",
  },
};

// Safe and filtered query
const getBlogPosts = cache(async () => {
  const query = `
    *[_type == "post" && defined(slug.current) && defined(publishedAt)]
      | order(publishedAt desc) {
        _id, title, slug, publishedAt, titleImage
      }
  `;
  return await client.fetch(query);
});

export default async function BlogList() {
  const posts = await getBlogPosts();

  return (
    <>
      <BlogListPage posts={posts || []} />
      <footer>
        <Footer />
      </footer>
    </>
  );
}
