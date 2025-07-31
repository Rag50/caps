/** @type {import('next').NextConfig} */

const serverConfigs = {
  apiUrl: `http://localhost:3001`,
};

const baseConfig = {
  distDir: process.env.BUILD_DIR || ".next",
  serverRuntimeConfig: {
    apiUrl: serverConfigs.apiUrl,
  },
  compiler: {},
  experimental: {
    proxyTimeout: 100000 * 120,
  },
  async redirects() {
    return [
      {
        source: '/[Yy]outube-[Ss]hort-[Dd]ownloader',
        destination: '/youtube-shorts-downloader',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `/api/:path*`,
      },
      {
        source: "/api/auth/:path*",
        destination: `/auth/:path*`,
      },
      {
        source: "/api/:path*",
        destination: `${serverConfigs.apiUrl}/api/:path*`,
      },
    ];
  },
  images: {
    domains: ['lh3.googleusercontent.com', 'cdn.sanity.io','capsaistore.blob.core.windows.net', 'api.dicebear.com'],
  },
  webpack(config, { isServer }) {
    if (!isServer) {
      config.module.rules.push({
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              outputPath: 'static/videos/',
              publicPath: '/_next/static/videos/',
            },
          },
        ],
      });
    }
    return config;
  },
};

// 👇 Dynamic import for CommonJS bundle analyzer
const withBundleAnalyzer = (await import('@next/bundle-analyzer')).default({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: false, // or false to prevent auto-open
});

// Export the wrapped config
export default withBundleAnalyzer(baseConfig);