import Reels from "@/components/reels/Reels";

// --- 1. Enhanced Metadata Object ---
// This replaces the old <Head> component with the Next.js 13+ App Router standard.
export const metadata = {
  title: "Instagram Reels Downloader",
  description:
    "Download Instagram reels and Reels in HD quality. Our free, fast, and easy-to-use online tool saves Instagram reels to your device without a watermark.",
  // keywords: [
  //   "instagram reels downloader",
  //   "download instagram reelss",
  //   "instagram reels downloader",
  //   "save instagram reels",
  //   "instagram story downloader",
  //   "free instagram downloader",
  //   "online instagram reels saver",
  //   "ig reels downloader",
  //   "Instagram Reels downloader",
  //   "Download Instagram Reels",
  //   "Instagram Reels saver",
  //   "Instagram reel download website",
  //   "Reels video downloader",
  //   "Instagram reel MP4 downloader",
  //   "Instagram reel save online",
  //   "Instagram reel downloader Chrome",
  //   "Instagram reel downloader free",
  //   "Instagram reel downloader 1080p",
  //   "Download reels in HD",
  //   "Instagram reel download extension",
  //   "reels download",
  //   "download reels",
  //   "instagram reel downloader",
  //   "instagram reels download",
  //   "reel downloader instagram",
  //   "reel downloader",
  //   "insta download reel",
  //   "insta downloader reel",
  //   "ig downloader reel",
  //   "reels download instagram",
  //   "instagram download reels",
  //   "download reel",
  //   "insta reel downloader",
  //   "reels instagram download",
  //   "download reels instagram",
  //   "reels instagram downloader",
  //   "reeldownload",
  //   "insta reel download",
  //   "reel downloader ig",
  //   "download reel instagram",
  //   "reel insta download",
  //   "insta reels save",
  //   "insta downloader reels",
  //   "reel download instagram",
  //   "reel download",
  //   "ig download reel"
  // ],
  authors: [{ name: "CapsAI" }],
  metadataBase: new URL("https://capsai.co"),
  alternates: {
    canonical: "https://capsai.co/instagram-reels-downloader",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Instagram Reels Downloader",
    description:
      "Easily download Instagram reelss, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    url: "https://capsai.co/instagram-reels-downloader",
    siteName: "CapsAI",
    images: [
      {
        url: "https://cdn.capsai.co/i4.png",
        width: 1200,
        height: 630,
        alt: "A logo for the Instagram reels Downloader tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram reels Downloader",
    description:
      "Easily download Instagram reelss, Reels, and Stories in high definition. Our free and secure online tool makes saving Instagram content simple.",
    images: ["https://cdn.capsai.co/i4.png"],
  },
};

// --- 2. Added JSON-LD Structured Data for Rich Snippets ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "name": "How to Download an Instagram reels",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Copy the Instagram Link",
          "text": "Open the Instagram app or website, find the reels or Reel you want to download, and copy its link."
        },
        {
          "@type": "HowToStep",
          "name": "Paste the Link",
          "text": "Paste the copied link into the input box on the CapsAI Instagram Downloader page."
        },
        {
          "@type": "HowToStep",
          "name": "Download the reels",
          "text": "Click the 'Download' button to process the reels. You will then be able to save the reels file to your device."
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is it free to download Instagram reelss?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our Instagram reels downloader is completely free to use, with no limits on the number of downloads."
          }
        },
        {
          "@type": "Question",
          "name": "Can I download reelss from private Instagram accounts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, our tool cannot access private accounts. You can only download reelss and Reels from public Instagram profiles."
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
          "name": "What is an Instagram Reels downloader?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Instagram Reels downloader is a free online tool that lets you save Instagram Reels videos to your device for offline viewing. Simply enter the Reel’s link into the tool and it fetches the video file (in MP4 format) so you can watch or reuse it later. This helps casual users, marketers, and influencers archive or repurpose engaging Reels content on any device."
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
            "text": "Once downloaded, the Reels file is saved directly to your device’s default download folder. On smartphones this is usually your “Downloads” directory, and on PCs it’s your browser’s Download folder. You can then move or rename the file as you like."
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
            "text": "No fixed limits. You can download as many Reels as you like. Our service is intended to be unlimited, just like other tools that advertise “unlimited Instagram video downloads”. We only ask users to use it fairly. In practice, you should be able to download reels one after another without being blocked."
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
          "name": "Is it legal to download Instagram Reels?",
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
      <link rel="preconnect" href="https://capsaistore.blob.core.windows.net" />
      <link rel="preconnect" href="https://caps-85254.firebaseapp.com" />
      <Reels />
    </>
  );
};

export default Page;