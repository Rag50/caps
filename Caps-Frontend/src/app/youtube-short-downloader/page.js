import YtShorts from "@/components/shorts/YtShorts";
import { Metadata } from "next";
import GoogleAd from './GoogleAd';
import Script from 'next/script';

// SEO-optimized metadata
export const metadata = {
  title: "YouTube Shorts Downloader",
  description:
    "Easily download any YouTube Shorts video in high definition (HD, 4K) for free. Our fast, secure, and watermark-free online tool makes saving Shorts simple.",
  // Keywords added as requested. Note: This is not used by Google for ranking.
  keywords: [
    'youtube shorts download',
    'youtube shorts downloader',
    'youtube short video download',
    'yt shorts downloader',
    'youtube short download',
    'download youtube shorts',
    'youtube download short',
    'download youtube short',
    'ytshorts download',
    'youtube shorts download free',
    'youtube shorts download hd',
    'youtube short downloader',
    'download youtube short video',
    'yt short download',
    'youtube short video downloader',
    'youtube shorts downloader free',
    'youtube video download short',
    'yt short downloader',
    'youtube short video download free',
    'youtube shorts video downloader',
    'yt shorts video download',
    'short downloader',
    'youtube video shorts download',
    'download ytshorts',
    'yt shorts video downloader',
    'youtube shorts video download hd',
    'save from youtube shorts',
    'shorts downloader',
    'youtube downloader shorts',
    'youtube download shorts',
    'yt shorts downloader --',
    'youtube video shorts downloader',
    'free download youtube shorts',
    'free youtube shorts download',
    'you tube shorts download',
    'download youtube shorts hd',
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
        url: "https://cdn.capsai.co/icons/YTshorts.png",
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
      "https://cdn.capsai.co/icons/YTshorts.png",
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
      {/* Preconnect to critical resources for LCP optimization */}
      <link rel="preconnect" href="https://cdn.capsai.co" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://capsaiop.shop" />
      <link rel="dns-prefetch" href="https://capsaistore.blob.core.windows.net" />
      <link rel="dns-prefetch" href="https://caps-85254.firebaseapp.com" />
      <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
      
      {/* Load the main AdSense script after page interactive to avoid blocking LCP */}
      <Script
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7039378945132607"
        crossOrigin="anonymous"
        strategy="lazyOnload"
      />

      {/* First Ad - Only on Mobile */}
      {/* <GoogleAd 
        adSlot="2354897993" 
        className='block md:hidden' // This is the key part!
      /> */}

      <YtShorts />

      {/* Second Ad - Only on Mobile */}
      {/* <GoogleAd 
        adSlot="5907409435" 
        className='block md:hidden' // This is the key part!
      /> */}
    </>
  );
};

export default Page;