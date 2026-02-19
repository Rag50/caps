// Access the 'default' export from the module
const client = require('./src/sanity.js').default;

/** Sanity blog query */
const QUERY = `
  *[_type == "post" && defined(slug.current)]{
    "slug": slug.current,
    _updatedAt
  }
`;

/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: 'https://capsai.co',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  generateAppDirSitemap: true,

  // Extra canonical & international support
  alternateRefs: [
    {
      href: 'https://capsai.co',
      hreflang: 'en',
    },
  ],

  // Robots.txt customizations
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://capsai.co/server-sitemap.xml',
    ],
  },

  // Blog pages from Sanity
  additionalPaths: async (config) => {
    const posts = await client.fetch(QUERY);

    return [
      ...posts.map((p) => ({
        loc: `/blog/${p.slug}`,
        lastmod: new Date(p._updatedAt).toISOString(),
        changefreq: 'weekly',
        priority: 0.8,
      })),
      {
        // YouTube Downloader Page — hardcoded, priority 1
        loc: '/youtube-short-downloader',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 1.0,
      },
      {
        // YouTube Downloader Page — hardcoded, priority 1
        loc: '/youtube-thumbnail-downloader',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 1.0,
      },
      {
        // YouTube Downloader Page — hardcoded, priority 1
        loc: '/instagram-reels-downloader',
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 1.0,
      },
    ];
  },
};

module.exports = config;
