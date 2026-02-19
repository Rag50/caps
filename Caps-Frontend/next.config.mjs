/** @type {import('next').NextConfig} */

const serverConfigs = {
  apiUrl: `http://localhost:3001`,
};

const isWindows = process.platform === "win32";
const enableStandalone =
  process.env.NEXT_STANDALONE === "true" || !isWindows;

const baseConfig = {
  distDir: process.env.BUILD_DIR || ".next",
  output: enableStandalone ? "standalone" : undefined,
  serverRuntimeConfig: {
    apiUrl: serverConfigs.apiUrl,
  },
  compiler: {},
  experimental: {
    proxyTimeout: 100000 * 120,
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
    unoptimized: false,
    domains: ['lh3.googleusercontent.com','storage.googleapis.com', 'cdn.capsai.co', 'cdn.sanity.io','capsaistore.blob.core.windows.net','assetssitecaps.s3.ap-south-1.amazonaws.com', 'api.dicebear.com', 'via.placeholder.com', 'images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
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
