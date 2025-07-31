import client from "../sanity";

export default async function sitemap() {
  const baseUrl = "https://capsai.co";

  // --- Fetch Blog Posts (This part was correct) ---
  const blogQuery = `*[_type == "post" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc)[0...1500] {
    slug,
    publishedAt
  }`;
  const blogs = await client.fetch(blogQuery);
  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug.current}`,
    lastModified: new Date(blog.publishedAt).toISOString(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // --- Fetch Feature Pages (Corrected) ---
  const featureQuery = `*[_type == "Fetures" && defined(slug.current)]{
    slug,
    _updatedAt
  }`;
  const features = await client.fetch(featureQuery);
  const featureUrls = features.map((feature) => ({
    url: `${baseUrl}/auto-subtitle-generator/${feature.slug.current}`,
    lastModified: new Date(feature._updatedAt).toISOString(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // --- Static Routes (This part was correct) ---
  const now = new Date().toISOString();
  const routes = [
    { url: `${baseUrl}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/feedback`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/upload-video`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/auto-subtitle-generator`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/youtube-shorts-downloader`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/youtube-thumbnail-downloader`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  // --- Combine and Return ---
  return [...routes, ...blogUrls, ...featureUrls];
}