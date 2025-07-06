// next-sitemap.config.js   ← keep .js if "type":"module" is set
import client from './src/sanity.js';

/** Sanity query */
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

  additionalPaths: async () => {
    const posts = await client.fetch(QUERY);

    return posts.map(p => ({
      loc: `/blog/${p.slug}`,
      lastmod: new Date(p._updatedAt).toISOString(),
      changefreq: 'weekly',
      priority: 0.8,
    }));
  },
};

export default config;   // ← ES-module export
