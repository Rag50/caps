import client from "../sanity";

export default async function sitemap() {
  const query = `*[_type == "post"]{_id, slug, publishedAt}`;
  const blogs = await client.fetch(query);
  const query2 = `*[_type == "Fetures"]{_id, title, slug, publishedAt, Language}`;
  const post = await client.fetch(query2);

  const blogUrls = blogs
    .filter((blog) => blog.slug?.current && blog.publishedAt) // Ensure valid data
    .map((blog) => {
      return {
        url: `https://capsai.co/blog/${blog.slug.current}`,
        lastModified: new Date(blog.publishedAt),
        changeFrequency: "daily",
        priority: 0.9,
      };
    });
  console.log(blogs);
  console.log("blogUrls", blogUrls);
  const languagesUrl = post.map((post) => {
    return {
      url: `https://capsai.co/auto-subtitle-generator/${post.Language}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const routes = [
    {
      url: "https://capsai.co",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: "https://capsai.co/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/terms-and-conditions",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/pricing",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/feedback",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://capsai.co/upload-video",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      
      url: "https://capsai.co/blogs",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      
      url: "https://capsai.co/auto-subtitle-generator",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    }
  ];

  return [...routes, ...blogUrls, ...languagesUrl];
}
