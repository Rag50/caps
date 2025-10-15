import Thumbnail from "@/components/thumbnail/Thumbnail";

// --- 1. Enhanced Metadata ---
export const metadata = {
  // SEO Title: The main title that appears in the browser tab and search results.
  title: "YouTube Thumbnail Downloader",

  // SEO Description: A brief summary of the page, shown under the title in search results.
  description:
    "Download any YouTube video thumbnail in HD (1080p), SD, and more for free. Our fast and easy-to-use thumbnail grabber gets you the highest quality image instantly.",

  // Keywords: Helps provide context to search engines about the page's topics.
  keywords: [
    "youtube thumbnail downloader",
    "download youtube thumbnail",
    "free youtube thumbnail downloader",
    "yt thumbnail grabber",
    "youtube thumbnail download online",
    "get youtube video thumbnail",
    "youtube hd thumbnail downloader",
    "save youtube thumbnail",
  ],

  // --- ADDED: Base URL for resolving relative paths ---
  metadataBase: new URL("https://capsai.co"),

  // Canonical URL: Specifies the "preferred" version of a page to search engines.
  alternates: {
    canonical: "https://capsai.co/youtube-thumbnail-downloader",
  },
  
  // --- ADDED: Explicit instructions for search engine crawlers ---
  robots: {
    index: true,
    follow: true,
  },

  // --- ENHANCED: Open Graph for social sharing ---
  openGraph: {
    title: "Free YouTube Thumbnail Downloader (HD)",
    description:
      "Instantly download YouTube thumbnails in HD quality for free. Fast, secure, and easy to use.",
    url: "https://capsai.co/youtube-thumbnail-downloader",
    siteName: "CapsAI",
    images: [
      {
        url: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "A logo for a free YouTube Thumbnail Downloader tool",
      },
    ],
    type: "website",
  },
  
  // --- ENHANCED: Twitter Card for sharing on Twitter ---
  twitter: {
    card: "summary_large_image",
    title: "Free YouTube Thumbnail Downloader (HD)",
    description:
      "Instantly download YouTube thumbnails in HD quality for free. Fast, secure, and easy to use.",
    images: [
      "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/thumbnail.png",
    ],
  },
  
  // Authors: Specifies the author(s) of the content.
  authors: [{ name: "CapsAI" }],
};


// --- 2. ADDED: JSON-LD Structured Data for Rich Snippets ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "name": "How to Download a YouTube Thumbnail",
      "step": [
        {
          "@type": "HowToStep",
          "text": "Find the YouTube video whose thumbnail you want to download and copy its URL.",
          "name": "Copy Video URL"
        },
        {
          "@type": "HowToStep",
          "text": "Paste the video URL into the input field on our thumbnail downloader page.",
          "name": "Paste URL into Downloader"
        },
        {
          "@type": "HowToStep",
          "text": "Click the 'Download' button to see all available thumbnail sizes, including HD.",
          "name": "Fetch Thumbnails"
        },
        {
          "@type": "HowToStep",
          "text": "Choose your desired resolution and click to save the thumbnail image to your device.",
          "name": "Save Image"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is this thumbnail downloader free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our YouTube thumbnail downloader is 100% free. There are no limits on how many thumbnails you can download."
          }
        },
        {
          "@type": "Question",
          "name": "What image quality can I download?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can download thumbnails in all available resolutions, including High Definition (HD - 1280x720), Standard Definition (SD - 640x480), and smaller preview sizes."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to install any software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, our tool is fully online. You don't need to install any software or browser extensions. It works on any device with a web browser."
          }
        }
      ]
    }
  ]
};

const Page = () => {
  return (
    <>
      {/* --- 3. ADDED: Inject JSON-LD into the page head --- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/thumbnail.png"/>
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/pop1.png"/>
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/pop2.png"/>
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g1.png"/>
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g2.png"/>
      <link rel="preconnect" href="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g3.png"/>
      <link rel="preconnect" href="https://caps-85254.firebaseapp.com"/>
      <Thumbnail />
    </>
  );
};

export default Page;