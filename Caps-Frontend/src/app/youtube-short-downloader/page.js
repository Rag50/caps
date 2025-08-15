import YtShorts from "@/components/shorts/YtShorts";
import { Metadata } from "next";

// SEO-optimized metadata
export const metadata = {
  title: "YouTube Shorts Downloader",
  description:
    "Easily download any YouTube Shorts video in high definition (HD, 4K) for free. Our fast, secure, and watermark-free online tool makes saving Shorts simple.",
  // Keywords added as requested. Note: This is not used by Google for ranking.
  keywords: [
    'youtube shorts download',
    'shorts downloader',
    'yt shorts downloader',
    'free youtube shorts download',
    'download youtube shorts hd',
    'save youtube shorts',
    'youtube shorts video download',
    'online shorts downloader',
    'shorts downloader no watermark',
  ],
  authors: [{ name: "CapsAI" }],
  metadataBase: new URL("https://capsai.co"),
  alternates: {
    canonical: "https://capsai.co/youtube-short-downloader",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "YouTube Shorts Downloader",
    description:
      "Easily download any YouTube Shorts video in high definition (HD, 4K) for free. Our fast, secure, and watermark-free online tool makes saving Shorts simple.",
    url: "https://capsai.co/youtube-short-downloader",
    siteName: "CapsAI",
    images: [
      {
        url: "https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png",
        width: 1200,
        height: 630,
        alt: "A logo representing a YouTube Shorts downloader tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YouTube Shorts Downloader",
    description:
      "Easily download any YouTube Shorts video in high definition (HD, 4K) for free. Our fast, secure, and watermark-free online tool makes saving Shorts simple.",
    images: [
      "https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png",
    ],
  },
};

// JSON-LD Structured Data for Rich Snippets (FAQ Page)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download a YouTube Short?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To download a YouTube Short, simply copy the URL of the Short, paste it into the input box on our site, and click the 'Download' button. You'll then be able to choose your desired video quality.",
      },
    },
    {
      "@type": "Question",
      name: "Is this YouTube Shorts downloader free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our YouTube Shorts downloader is completely free to use. There are no hidden fees or subscription costs. You can download as many Shorts as you like.",
      },
    },
    {
      "@type": "Question",
      name: "Can I download Shorts in high definition (HD)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Our tool supports downloading YouTube Shorts in various resolutions, including 720p, 1080p, and even 4K when available, ensuring you get the best quality.",
      },
    },
     {
      "@type": "Question",
      name: "Will the downloaded video have a watermark?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, all videos downloaded with our tool are completely free of watermarks, allowing you to use them without any distracting branding.",
      },
    },
  ],
};


const Page = () => {
  return (
    <>
      {/* Add JSON-LD to the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png"/>
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/pop1.png"/>
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/pop2.png"/>
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/g1.png"/>
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/g2.png"/>
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net/capsaiassets/g3.png"/>
      <link rel="preconnect" href="https://caps-85254.firebaseapp.com"/>
      <YtShorts />
    </>
  );
};

export default Page;