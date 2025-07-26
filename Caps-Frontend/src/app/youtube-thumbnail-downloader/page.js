import Thumbnail from "@/components/thumbnail/Thumbnail";

export const metadata = {
  // SEO Title: The main title that appears in the browser tab and search results.
  title: "YouTube Thumbnails Downloader 2025 - Free & HD",

  // SEO Description: A brief summary of the page, shown under the title in search results.
  description:
    "Download YouTube thumbnails in HD for free. Use our fast and secure thumbnail downloader to grab YouTube video thumbnails instantly.",

  // Keywords: Helps provide context to search engines about the page's topics.
  keywords: [
    "youtube thumbnails downloader 2025",
    "download youtube thumbnails",
    "free youtube thumbnail downloader",
    "youtube thumbnail download online tool",
    "get youtube video thumbnail",
    "youtube hd thumbnail grabber",
    "youtube thumbnail extractor",
    "how to download youtube thumbnail",
    "youtube video preview image downloader",
    "best youtube thumbnail downloader",
    "youtube thumbnail download app",
    "online youtube thumbnail viewer",
    "youtube thumbnails full size hd",
    "download youtube thumbnail on pc",
    "high quality youtube thumbnail downloader",
    "youtube thumbnail snatcher",
    "capsai youtube thumbnail downloader",
    "vidfly thumbnail downloader",
    "download youtube video thumbnail hd",
  ],

  // Canonical URL: Specifies the "preferred" version of a page to search engines.
  // This is essential for preventing duplicate content penalties.
  alternates: {
    canonical: "https://capsai.co/youtube-thumbnail-downloader",
  },

  // Open Graph: Controls how the page appears when shared on social media like Facebook.
  openGraph: {
    title: "YouTube Thumbnails Downloader",
    description:
      "Download YouTube thumbnails in HD for free. Use our fast and secure thumbnail downloader to grab YouTube video thumbnails instantly.",
    images: [
      {
        url: "https://capsaistore.blob.core.windows.net/capsaiassets/icons/thumbnail.png",
      },
    ],
    url: "https://capsai.co/youtube-thumbnail-downloader",
  },
  
  // Twitter Card: Controls how the page appears when shared on Twitter.
  twitter: {
    card: "summary_large_image",
  },
  
  // Authors: Specifies the author(s) of the content.
  authors: [{ name: "CapsAI" }],
};

const page = () => {
  return (
    <>
      <Thumbnail />
    </>
  );
};

export default page;