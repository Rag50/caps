import Reels from "@/components/reels/Reels";

// --- 1. Enhanced Metadata Object ---
// This replaces the old <Head> component with the Next.js 13+ App Router standard.
export const metadata = {
  title: "Instagram Video Downloader",
  description:
    "Download Instagram Videos and Reels in HD quality. Our free, fast, and easy-to-use online tool saves Instagram videos to your device without a watermark.",
  keywords: [
    "instagram video downloader",
    "download instagram videos",
    "instagram reels downloader",
    "save instagram video",
    "instagram story downloader",
    "free instagram downloader",
    "online instagram video saver",
    "ig video downloader",
  ],
  authors: [{ name: "CapsAI" }],
  metadataBase: new URL("https://capsai.co"),
  alternates: {
    canonical: "https://capsai.co/instagram-video-downloader",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Instagram Video Downloader",
    description:
      "Easily download Instagram videos, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    url: "https://capsai.co/instagram-video-downloader",
    siteName: "CapsAI",
    images: [
      {
        url: "https://capsaistore.blob.core.windows.net/capsaiassets/i4.png", // Ensure this is a 1200x630px image
        width: 1200,
        height: 630,
        alt: "A logo for the Instagram Video Downloader tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Video Downloader",
    description:
      "Easily download Instagram videos, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    images: ["https://capsaistore.blob.core.windows.net/capsaiassets/i4.png"],
  },
};

// --- 2. Added JSON-LD Structured Data for Rich Snippets ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "name": "How to Download an Instagram Video",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Copy the Instagram Link",
          "text": "Open the Instagram app or website, find the video or Reel you want to download, and copy its link."
        },
        {
          "@type": "HowToStep",
          "name": "Paste the Link",
          "text": "Paste the copied link into the input box on the CapsAI Instagram Downloader page."
        },
        {
          "@type": "HowToStep",
          "name": "Download the Video",
          "text": "Click the 'Download' button to process the video. You will then be able to save the video file to your device."
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is it free to download Instagram videos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our Instagram video downloader is completely free to use, with no limits on the number of downloads."
          }
        },
        {
          "@type": "Question",
          "name": "Can I download videos from private Instagram accounts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, our tool cannot access private accounts. You can only download videos and Reels from public Instagram profiles."
          }
        },
        {
          "@type": "Question",
          "name": "Will the user be notified if I download their video?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, the process is completely anonymous. The account owner will not receive any notification when you download their content."
          }
        }
      ]
    }
  ]
};

// --- 3. Updated Page Component ---
// The component is now cleaner and injects the JSON-LD data.
const Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Reels />
    </>
  );
};

export default Page;