import client from "../sanity";

export default async function sitemap() {
  const query = `*[_type == "post" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc)[0...1500] {
    slug,
    publishedAt
  }`;
  
  const blogs = await client.fetch(query);
  const query2 = `*[_type == "Features"]{publishedAt, Language}`;
  const post = await client.fetch(query2);

  const blogUrls = blogs.map((blog) => {
    return {
      url: `https://capsai.co/blog/${blog.slug.current}`,
      lastModified: new Date(blog.publishedAt).toISOString(),
      changeFrequency: "daily",
      priority: 0.9,
    };
  });
 
  const languagesUrl = post.map((post) => {
    return {
      url: `https://capsai.co/auto-subtitle-generator/${post.Language}`,
      lastModified: new Date(post.publishedAt).toISOString(),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const now = new Date().toISOString();


  const routes = [
    {
      url: "https://capsai.co",
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: "https://capsai.co/about",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/terms-and-conditions",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/pricing",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/feedback",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/upload-video",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/blog",
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: "https://capsai.co/auto-subtitle-generator",
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  return [...routes, ...blogUrls, ...languagesUrl];
}
