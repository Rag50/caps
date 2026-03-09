import YtShorts from "@/components/shorts/YtShorts";
import GoogleAd from './GoogleAd';
import Script from 'next/script';

// SEO-optimized metadata
export const metadata = {
  title: "YouTube Shorts Downloader",
  description:
    "Easily download any YouTube Shorts video in high definition (HD, 4K) for free. Our fast, secure, and watermark-free online tool makes saving Shorts simple.",
  // Keywords added as requested. Note: This is not used by Google for ranking.
  // keywords: [
  //   'youtube shorts download',
  //   'youtube shorts downloader',
  //   'youtube short video download',
  //   'yt shorts downloader',
  //   'youtube short download',
  //   'download youtube shorts',
  //   'youtube download short',
  //   'download youtube short',
  //   'ytshorts download',
  //   'youtube shorts download free',
  //   'youtube shorts download hd',
  //   'youtube short downloader',
  //   'download youtube short video',
  //   'yt short download',
  //   'youtube short video downloader',
  //   'youtube shorts downloader free',
  //   'youtube video download short',
  //   'yt short downloader',
  //   'youtube short video download free',
  //   'youtube shorts video downloader',
  //   'yt shorts video download',
  //   'short downloader',
  //   'youtube video shorts download',
  //   'download ytshorts',
  //   'yt shorts video downloader',
  //   'youtube shorts video download hd',
  //   'save from youtube shorts',
  //   'shorts downloader',
  //   'youtube downloader shorts',
  //   'youtube download shorts',
  //   'yt shorts downloader --',
  //   'youtube video shorts downloader',
  //   'free download youtube shorts',
  //   'free youtube shorts download',
  //   'you tube shorts download',
  //   'download youtube shorts hd',
  // ],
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
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How can I download YouTube Shorts online without installing any app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can download YouTube Shorts online by copying the Shorts video link, pasting it into the CapsAI YouTube Shorts downloader, and clicking download. No app installation or software setup is required."
      }
    },
    {
      "@type": "Question",
      "name": "Is CapsAI a free YouTube Shorts downloader with no limits?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI is a completely free YouTube Shorts downloader. There are no daily limits, no subscriptions, and no hidden charges. You can download unlimited YouTube Shorts for free."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts in MP4 format?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI allows you to download YouTube Shorts in MP4 format. The MP4 files are compatible with all devices including mobile phones, tablets, laptops, and smart TVs."
      }
    },
    {
      "@type": "Question",
      "name": "Does this tool support YouTube Shorts download in HD and Full HD?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CapsAI supports YouTube Shorts download in HD, Full HD (1080p), and higher resolutions when available, ensuring high-quality video downloads."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts in 4K quality?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If the original YouTube Short is uploaded in 4K, CapsAI allows you to download the Shorts video in 4K resolution without quality loss."
      }
    },
    {
      "@type": "Question",
      "name": "Is it possible to download YouTube Shorts without watermark?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, all YouTube Shorts downloaded using CapsAI are watermark-free. The videos are saved cleanly without any branding or logos."
      }
    },
    {
      "@type": "Question",
      "name": "How do I download YouTube Shorts by link?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To download YouTube Shorts by link, copy the Shorts URL from YouTube, paste it into the CapsAI Shorts downloader, select the quality, and download instantly."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts on my mobile phone?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI works perfectly on Android and iPhone devices. You can download YouTube Shorts directly to your phone using any mobile browser."
      }
    },
    {
      "@type": "Question",
      "name": "Does CapsAI work on iPhone and iOS devices?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI is fully compatible with iOS. You can download YouTube Shorts on iPhone or iPad using Safari or any other browser."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts on Android without an app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI allows Android users to download YouTube Shorts directly from the browser without installing any APK or third-party app."
      }
    },
    {
      "@type": "Question",
      "name": "Can I save YouTube Shorts directly to my gallery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After downloading a YouTube Short using CapsAI, the video is saved to your device storage and can be moved to your gallery easily."
      }
    },
    {
      "@type": "Question",
      "name": "Is login required to download YouTube Shorts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No login or sign-up is required. CapsAI lets you download YouTube Shorts anonymously without creating an account."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts audio as MP3?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI supports extracting audio from YouTube Shorts and downloading it as an MP3 file for music or voice content."
      }
    },
    {
      "@type": "Question",
      "name": "Is YouTube Shorts MP3 download free on CapsAI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, downloading YouTube Shorts audio in MP3 format using CapsAI is completely free with no restrictions."
      }
    },
    {
      "@type": "Question",
      "name": "How fast is the YouTube Shorts download process?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CapsAI processes YouTube Shorts downloads instantly. Most videos are ready to download within a few seconds depending on your internet speed."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts for offline viewing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, once downloaded using CapsAI, YouTube Shorts can be watched offline anytime without an internet connection."
      }
    },
    {
      "@type": "Question",
      "name": "Does CapsAI support YouTube Shorts download in 1080p?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI supports downloading YouTube Shorts in 1080p Full HD if the original video quality supports it."
      }
    },
    {
      "@type": "Question",
      "name": "Is CapsAI safe to use for downloading YouTube Shorts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CapsAI is safe and secure. It does not require software downloads, does not collect personal data, and works directly in your browser."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any ads while downloading YouTube Shorts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CapsAI offers an ad-free YouTube Shorts downloading experience without pop-ups or intrusive ads."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use downloaded YouTube Shorts for Instagram Reels or TikTok?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, downloaded YouTube Shorts can be reused for Instagram Reels, TikTok, or other platforms, provided you respect copyright rules."
      }
    },
    {
      "@type": "Question",
      "name": "Does CapsAI compress YouTube Shorts videos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, CapsAI downloads YouTube Shorts in original quality without compression or loss of resolution."
      }
    },
    {
      "@type": "Question",
      "name": "Why is my YouTube Shorts download not working?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If a download fails, ensure the Shorts link is correct, the video is public, and your internet connection is stable."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts without copyright issues?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You should only download YouTube Shorts that you own or have permission to use. Always respect copyright laws."
      }
    },
    {
      "@type": "Question",
      "name": "Does CapsAI work worldwide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI works globally and supports YouTube Shorts downloads from any country where YouTube is accessible."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download multiple YouTube Shorts one by one?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can download unlimited YouTube Shorts individually by pasting each Shorts link into CapsAI."
      }
    },
    {
      "@type": "Question",
      "name": "Is CapsAI better than YouTube Shorts downloader apps?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CapsAI is faster, safer, and more convenient than apps because it works online, requires no installation, and supports HD downloads."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download YouTube Shorts in 720p?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI allows YouTube Shorts download in 720p for users who prefer smaller file sizes."
      }
    },
    {
      "@type": "Question",
      "name": "Does CapsAI support YouTube Shorts download in 2025?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, CapsAI is updated regularly and fully supports YouTube Shorts downloads in 2025."
      }
    }
  ]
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