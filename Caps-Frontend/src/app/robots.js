export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/admin/"]
    },
    sitemap: "https://capsai.co/sitemap.xml",
  };
}