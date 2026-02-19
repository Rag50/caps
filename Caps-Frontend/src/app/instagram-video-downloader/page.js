import Reels2 from "@/components/reels2/Reels";

// --- 1. Enhanced Metadata Object ---
// This replaces the old <Head> component with the Next.js 13+ App Router standard.
export const metadata = {
  title: "Instagram Video Downloader",
  description:
    "Download Instagram Video and Reels in HD quality. Our free, fast, and easy-to-use online tool saves Instagram reels to your device without a watermark.",
  // keywords: [
  //   "instagram video downloader",
  //   "download instagram video",
  //   "instagram video downloader",
  //   "save instagram video",
  //   "instagram video downloader",
  //   "free instagram video downloader",
  //   "online instagram video saver",
  //   "ig video downloader",
  //   "Instagram Video Downloader",
  //   "Instagram video downloader",
  //   "Instagram Reels downloader",
  //   "Download Instagram Reels",
  //   "Download Instagram videos",
  //   "Save Instagram videos online",
  //   "Free Instagram video downloader",
  //   "Instagram photo downloader",
  //   "Instagram Story downloader",
  //   "Instagram profile video downloader",
  //   "IG video downloader",
  //   "Instagram video save tool",
  //   "Download Instagram photos",
  //   "Instagram video downloader online",
  //   "Instagram video downloader HD",
  //   "Instagram Reels saver",
  //   "Download IGTV videos",
  //   "Instagram video downloader MP4",
  //   "Instagram highlights downloader",
  //   "Instagram video download tool",
  //   "Download Instagram content",
  //   "Instagram downloader for PC",
  //   "Instagram downloader app",
  //   "Download Instagram feed videos",
  //   "Instagram reel download website",
  //   "Reels video downloader",
  //   "Download Instagram without watermark",
  //   "No login Instagram video downloader",
  //   "Unlimited Instagram downloads",
  //   "Online Instagram downloader",
  //   "Instagram reel MP4 downloader",
  //   "Instagram video downloader iPhone",
  //   "Instagram video downloader Android",
  //   "Save Instagram stories",
  //   "Instagram carousel downloader",
  //   "Instagram reel save online",
  //   "Instagram video downloader Mac",
  //   "Download Instagram private videos",
  //   "Instagram reel downloader Chrome",
  //   "Fast Instagram downloader",
  //   "Instagram downloader tool free",
  //   "Safe Instagram video downloader",
  //   "Instagram video downloader Windows",
  //   "Instagram reel downloader free",
  //   "Instagram media downloader",
  //   "Instagram video scraper",
  //   "Download Instagram IGTV MP4",
  //   "Download Instagram profile video",
  //   "Instagram video downloader 2025",
  //   "Instagram reel downloader 1080p",
  //   "Instagram story saver online",
  //   "Instagram video grabber",
  //   "Best Instagram downloader 2025",
  //   "Instagram content downloader free",
  //   "Download reels in HD",
  //   "Instagram video downloader unlimited",
  //   "Instagram reel download extension",
  //   "Instagram downloader desktop",
  //   "Save Instagram videos without login",
  //   "Download Instagram videos in original quality"

  // ],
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
    title: "Instagram Reels Downloader",
    description:
      "Easily download Instagram videos, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    url: "https://capsai.co/instagram-video-downloader",
    siteName: "CapsAI",
    images: [
      {
        url: "https://cdn.capsai.co/i4.png", 
        width: 1200,
        height: 630,
        alt: "A logo for the Instagram video Downloader tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram video Downloader",
    description:
      "Easily download Instagram videos, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    images: ["https://cdn.capsai.co/i4.png"],
  },
};

// --- 2. Added JSON-LD Structured Data for Rich Snippets ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "name": "How to Download an Instagram video",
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
          "name": "Download the video",
          "text": "Click the 'Download' button to process the video. You will then be able to save the video file to your device."
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is it free to download Instagram video?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our Instagram reels downloader is completely free to use, with no limits on the number of downloads."
          }
        },
        {
          "@type": "Question",
          "name": "Can I download video from private Instagram accounts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, our tool cannot access private accounts. You can only download video and Reels from public Instagram profiles."
          }
        },
        {
          "@type": "Question",
          "name": "Will the user be notified if I download their reels?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, the process is completely anonymous. The account owner will not receive any notification when you download their content."
          }
        },
        {
          "@type": "Question",
          "name": "What is an Instagram video downloader?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Instagram video downloader is a free online tool that lets you save Instagram Reels videos to your device for offline viewing. Simply enter the Reel’s link into the tool and it fetches the video file (in MP4 format) so you can watch or reuse it later. This helps casual users, marketers, and influencers archive or repurpose engaging Reels content on any device."
          }
        },
        {
          "@type": "Question",
          "name": "How do I download an Instagram Reel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "t’s easy: copy the Reel’s share URL, paste it into the downloader, and hit Download. For example, open the Instagram Reel, tap the three-dot menu, choose “Copy Link,” then paste that link into our tool’s input box Finally, click the Download button – the video will be saved in HD quality to your device. (On most browsers this goes to your default Downloads folder.)"
          }
        },
        {
          "@type": "Question",
          "name": "Where do the downloaded videos go?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Once downloaded, the video file is saved directly to your device’s default download folder. On smartphones this is usually your “Downloads” directory, and on PCs it’s your browser’s Download folder. You can then move or rename the file as you like."
          }
        },
        {
          "@type": "Question",
          "name": "Is the downloader safe to use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our downloader is 100% safe and secure - we do not require any login or personal data, and we do not store your downloaded content. All processing happens on our site; no malware or hidden scripts are involved. As with any tool, be sure you’re downloading content from reputable sites and avoid clicking suspicious ads or pop-ups."
          }
        },
        {
          "@type": "Question",
          "name": "Is this tool free? Do I need to sign up?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. The service is completely free with no hidden fees or premium tier. You don’t need an account or any registration - just use the tool immediately. In fact, we pride ourselves on an ad-free, registration-free experience. (As noted by similar services, “No ads. No watermarks. No registration.) You only need the Instagram link to get started."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use it on any device?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes – our downloader works on any platform or browser. You can use it from a desktop PC, laptop, tablet, or smartphone. It’s fully mobile-friendly: simply open your phone’s browser, paste the link, and download. This cross-platform support ensures you can save Reels whenever and wherever you want."
          }
        },
        {
          "@type": "Question",
          "name": "Are there any download limits?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No fixed limits. You can download as many video as you like. Our service is intended to be unlimited, just like other tools that advertise “unlimited Instagram video downloads”. We only ask users to use it fairly. In practice, you should be able to download reels one after another without being blocked."
          }
        },
        {
          "@type": "Question",
          "name": "What about video quality and format?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our downloader preserves the Reel’s original quality. The video is saved as an MP4 file in the highest available resolution. For example, if the Reel was uploaded in HD (1080p), you’ll get an HD download. If the original was lower quality, the download will match that. We do not compress or downscale the video. (Some tools even let you extract MP3 audio – we focus on full video MP4 downloads.)"
          }
        },
        {
          "@type": "Question",
          "name": "Will the downloaded video have a watermark?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Like our reference tool Vidfly, we provide watermark-free downloads. The saved Reel is exactly the same content without any extra logos, captions, or Instagram branding. This means you can watch or edit the video without any overlay."
          }
        },
        {
          "@type": "Question",
          "name": "Are there any ads or pop-ups?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "None at all. We intentionally keep our interface clean and ad-free. You won’t be forced to watch ads or deal with pop-up windows. This contrasts with many free tools that litter the page with ads. Our priority is a smooth user experience, so you can focus on downloading your Reels without distractions."
          }
        },
        {
          "@type": "Question",
          "name": "Is it legal to download Instagram video?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, yes for personal use. Instagram’s terms forbid reposting or selling content without permission, but downloading for your own offline use (for example, inspiration or archiving) is typically allowed. In short: you can save Reels you enjoy, but be careful not to violate copyrights. Do not redistribute or publicly share anyone’s content without their consent. Always respect the original creator’s rights and Instagram’s rules."
          }
        },
        {
          "@type": "Question",
          "name": "Why should I use this downloader instead of others?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our tool stands out by being free, ad-free, and feature-rich. Unlike many competitors, we don’t show ads or require logins, and our downloads never have watermarks. We also add extra value with our subtitle service, allowing instant captioning of videos. In short, you get high-quality HD Reels without hassle – perfect for social media managers, creators, or anyone who wants a smooth, professional download experience."
          }
        },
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
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net"/>
      <link rel="preconnect" href="https://caps-85254.firebaseapp.com"/>
      <Reels2 />
    </>
  );
};

export default Page;