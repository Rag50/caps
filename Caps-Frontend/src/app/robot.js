export default function robots() {
  return {
    rules: {
      userAgent: '*', // Applies to all user-agents (crawlers)
      allow: '/',      // Allows crawling of all pages
    },
    sitemap: 'https://capsai.co/sitemap.xml',
  };
}