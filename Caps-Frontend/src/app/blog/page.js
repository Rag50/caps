import React, { cache } from "react";
import BlogListPage from "../../components/blogs/BlogListPage";
import Footer from "../../components/home/Footer";
import client from "../../sanity";

// Corrected and improved metadata
export const metadata = {
  title: "CapsAI Blog | Insights on AI & Video Subtitles",
  description: "Explore the latest articles, tutorials, and insights from the CapsAI team. Learn about AI-powered subtitle generation, video editing tips, and industry news.",
  alternates: {
    canonical: "https://capsai.co/blog",
  },
};

// Use React.cache for data fetching as a best practice
const getBlogPosts = cache(async () => {
    // Fetch only the fields needed for the list page
    const query = `*[_type == "post"] | order(publishedAt desc) {_id, title, slug, publishedAt, titleImage}`;
    return await client.fetch(query);
});


export default async function BlogList() {
  // Fetch data in the server component
  const posts = await getBlogPosts();

  return (
    <>
      
      {/* Pass the fetched data down as a prop */}
      <BlogListPage posts={posts} />
      <footer>
        <Footer />
      </footer>
    </>
  );
}