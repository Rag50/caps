import React, { cache } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import client from "../../sanity";
import { urlFor } from "../../imageUrlBuilder";

const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
  ssr: false,
});
const FAQSection2 = dynamic(() => import("@/components/home/FAQSection2"), {
  ssr: false,
});

export const metadata = {
  title: "Auto Subtitle Generator Online | 99.9% Accurate",
  description:
    "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool for YouTube, Instagram Reels & Shorts.",
  // keywords: [
  //   "auto subtitle generator",
  //   "AI subtitles",
  //   "video caption generator",
  //   "Indian language subtitles",
  //   "Hindi subtitles generator",
  //   "Tamil subtitles",
  //   "Telugu captions",
  //   "Hinglish subtitles",
  //   "add subtitles to video",
  //   "YouTube subtitle generator",
  //   "Instagram Reels captions",
  //   "automatic video transcription",
  //   "CapsAI",
  //   "online subtitle editor"
  // ],
  authors: [{ name: "CapsAI" }],
  metadataBase: new URL("https://capsai.co"),
  alternates: {
    canonical: "https://capsai.co/auto-subtitle-generator",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Auto Subtitle Generator | Indian Language Video Subtitles",
    description:
      "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool for YouTube, Instagram Reels & Shorts.",
    type: "website",
    url: "/",
    siteName: "CapsAI",
    locale: "en_US",
    images: [
      {
        url: "/seo-image1.avif",
        width: 1200,
        height: 630,
        alt: "CapsAI Auto Subtitle Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Subtitle Generator | Indian Language Video Subtitles",
    description:
      "Generate automatic subtitles for videos in Indian languages. Fast, accurate AI caption tool.",
    images: ["/seo-image1.avif"],
  },
};

// Use React.cache for data fetching as a best practice
const getAllFeatures = cache(async () => {
  const query = `*[_type == "Fetures"]{_id, title, slug, publishedAt, titleImage, Language}`;
  return await client.fetch(query);
});


export default async function LanguageFeature() {
  const blogs = await getAllFeatures();
  // console.log("Fetched language features:", blogs);

  const faqData = [
    {
      question: "Can CapsAI generate Hindi subtitles for YouTube videos?",
      answer: "Yes — choose “Hindi” as the language, export an SRT file and upload it to YouTube Studio, or download a burned-in MP4 ready for upload."
    },
    {
      question: "How accurate are CapsAI subtitles for Indian accents?",
      answer: "CapsAI is tuned for Indian speech and code-mixed Hinglish and typically reaches up to 99% accuracy on clear audio. Accuracy can vary with background noise and audio quality."
    },
    {
      question: "Which Indian languages does CapsAI support?",
      answer: "We support 20+ languages and dialects including Hindi, Tamil, Telugu, Bengali, Marathi, Malayalam, Kannada, Gujarati and Punjabi — and we’re adding more regularly."
    },
    {
      question: "Is there a free plan?",
      answer: "Yes — every new user gets 3 free minutes to try CapsAI’s auto subtitle generator. No credit card required."
    },
    {
      question: "What file formats can I upload and export?",
      answer: "Upload: MP4, MOV and most common video formats. Export: SRT, VTT, and burned-in MP4 (for social uploads)."
    },
    {
      question: "Does CapsAI handle code-switching (Hinglish)?",
      answer: "Yes — CapsAI’s models are trained to recognize code-mixed speech (Hindi + English) and produce context-aware subtitles. You can also edit the transcript inline."
    },
    {
      question: "How fast does it generate subtitles?",
      answer: "Typical processing time is under a minute for short clips (1–5 minutes). Larger videos take proportionally longer."
    },
    {
      question: "Can I edit the subtitles after generation?",
      answer: "Absolutely — our mobile-friendly editor allows you to correct text, timing, styling, and export once you’re satisfied."
    },
    {
      question: "Do you provide automatic translation between languages?",
      answer: "Yes — CapsAI can auto-translate generated subtitles into other supported languages. Translations may require manual review for cultural nuances."
    },
    {
      question: "Will adding subtitles improve my video’s SEO on YouTube?",
      answer: "Yes — accurate transcripts and captions help search engines and YouTube index your video content, improving discoverability and watch time."
    },
    {
      question: "How does CapsAI handle punctuation and speaker pauses?",
      answer: "The model automatically inserts punctuation and timestamps. For multi-speaker videos, speaker diarization is supported in longer uploads (labeling speakers may require manual edits)."
    },
    {
      question: "Can I batch process multiple videos?",
      answer: "Yes — batch uploads are supported on paid plans or via our API (contact sales for higher volume or enterprise usage)."
    },
    {
      question: "Do you offer an API for integration with apps or platforms?",
      answer: "Yes — CapsAI provides an API and webhooks for automated workflows. See /docs/api or contact support for API keys and rate-limits."
    },
    {
      question: "How are minutes billed beyond the free plan?",
      answer: "We offer pay-as-you-go minutes and volume packages. Review /pricing for current rates, and contact us for custom enterprise contracts."
    },
    {
      question: "What privacy and security measures do you have?",
      answer: "Videos and transcripts are stored securely and only used for processing unless you opt in for model improvement. We support secure uploads (HTTPS) and can offer data retention options for compliance."
    },
    {
      question: "Can I customize subtitle style (font, color, position)?",
      answer: "Yes — use the editor to choose fonts, sizes, colors, and position. You can save brand presets for consistent styling across videos."
    },
    {
      question: "What is the difference between burned-in captions and SRT/VTT exports?",
      answer: "Burned-in captions are permanently embedded into the video (MP4). SRT/VTT are separate files that can be uploaded to platforms like YouTube and toggled on/off by viewers."
    },
    {
      question: "Does CapsAI work well on mobile devices?",
      answer: "Yes — the editor is mobile-first. You can generate, edit and export subtitles entirely from a mobile browser."
    },
    {
      question: "What about noisy recordings — can CapsAI still transcribe them?",
      answer: "CapsAI uses noise-robust models; still, very noisy or low-volume recordings may reduce accuracy. We recommend using a clear audio source for best results."
    },
    {
      question: "Do you provide refunds or credits if transcription quality is low?",
      answer: "We review quality issues on a case-by-case basis. If you encounter unacceptable results, contact support with the video ID and we’ll investigate and offer credits or guidance."
    },
    {
      question: "Can I use CapsAI subtitles for monetized or copyrighted content?",
      answer: "Yes, you can use the generated subtitles for your content. Ensure you have the necessary rights to the original video or permission from the rights holder."
    },
    {
      question: "Do you support subtitle standards for broadcast or OTT platforms?",
      answer: "We export to commonly used formats (SRT, VTT). For broadcast-specific formats (e.g., SCC), contact our support team for custom exports."
    },
    {
      question: "How do I improve subtitle timing or line breaks for readability?",
      answer: "Use the editor’s timeline to adjust cue in/out times and reflow lines. We also provide automatic line-splitting options optimized for mobile viewers."
    },
    {
      question: "Can CapsAI detect and transcribe non-speech sounds (music, beeps)?",
      answer: "Non-speech sounds are labeled where applicable (e.g., [music], [applause]) in transcripts. Manual edits allow changing or removing these markers."
    },
    {
      question: "Is there a team or enterprise plan with seat management?",
      answer: "Yes — enterprise plans include seat management, shared minutes, priority support, and SLAs. Contact sales for pricing and onboarding."
    }
  ];

  // AUTOMATICALLY GENERATE SEO SCHEMA (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "CapsAI Auto Subtitle Generator",
        "applicationCategory": "MultimediaApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqData.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        })),
      }
    ]
  };
  
  return (
    <main className="flex flex-col gap-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col justify-center items-center mt-[52px] md:p-0 p-4">
        {/* Hero Section */}
        <div className="w-full max-w-[1230px] flex flex-col md:flex-row items-center justify-between px-8 md:px-2 gap-10 md:gap-20 mb-28">
          {/* Left Column: Text & Button */}
          <div className="flex-1 flex flex-col items-start gap-6">
            <h1
              className="text-[32px] md:text-[56px] font-bold leading-tight text-left"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              AI Subtitle Generator <br className="hidden md:block" />
              for Hinglish & Regional Languages
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 text-left">
              Auto subtitle generator built for creators in India - generate accurate Hindi subtitles, Tamil subtitles and captions for YouTube, Instagram Reels, Shorts & OTT in seconds.
            </p>
            <div className="mt-2 w-full md:w-auto">
              <Link href="/upload-video" className="w-full">
                <button
                  className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-8 py-4 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
                >
                  Generate Subtitles
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="flex-1 w-full flex justify-center md:justify-end">
            <div className="relative w-full max-w-[500px] aspect-square">
              <Image
                src="/seo-image1.avif"
                alt="AI Subtitle Generator Preview"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
        <div
          className="md:text-[48px] text-[32px] font-normal text-center"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Instant Video Subtitles in Indian Languages
        </div>

        <div className="grid grid-cols-1 gap-4 mt-5 md:grid-cols-3 md:gap-14 md:mt-10">
          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <div
                key={blog._id}
                className="md:w-[372px] w-[349px] h-[302px]"
              >
                <Link
                  href={`/auto-subtitle-generator/${blog.slug.current}`}
                  className=""
                >
                  {blog.titleImage && (
                    <Image
                      src={urlFor(blog.titleImage).url()}
                      alt={blog.title}
                      className="w-full h-auto"
                      width={350}
                      height={200}
                      loading="lazy"
                    />
                  )}
                  <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
                    {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                  <div className="md:text-2xl text-xl font-bold pr-12 mt-[10px]">
                    {blog.title}
                  </div>
                </Link>
              </div>
            ))
          ) : (
            // This is an "Empty State," not a "Loading State."
            // It will only show if your Sanity query returns no items.
            <div className="text-center text-gray-500 col-span-full">
              <p>No language features found at this time.</p>
            </div>
          )}
        </div>
      </div>

      {/* How it Works Section */}
      <div className="w-full max-w-[1370px] mx-auto px-8 md:px-16 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">
        {/* Image Column */}
        <div className="flex-1 w-full flex justify-center md:justify-start">
          <div className="relative w-full max-w-[500px] aspect-square">
            <Image
              src="/seo-image2.avif"
              alt="How it works"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Text Column */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h2
            className="text-[32px] md:text-[40px] font-normal leading-tight text-left"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            How the CapsAI Auto Subtitle Generator Works
          </h2>
          <ol className="list-decimal list-outside ml-5 space-y-3 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li>Upload your video or paste a YouTube link.</li>
            <li>Select your subtitle language (Hindi, Tamil, Telugu, etc.).</li>
            <li>AI generates perfectly timed subtitles automatically.</li>
            <li>Edit, style and export subtitles in seconds.</li>
          </ol>
          <div className="mt-1 w-full md:w-auto">
            <Link href="/upload-video" className="w-full">
              <button
                className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-20 py-3 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
              >
                Try now
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Why CapsAI Section */}
      <div className="w-full max-w-[1370px] mx-auto px-8 md:px-16 mb-10 flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-20">
        {/* Text Column */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h2
            className="text-[32px] md:text-[40px] font-normal leading-tight text-left"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Why CapsAI Is Built for Indian Creators
          </h2>
          <ul className="list-disc list-outside ml-5 space-y-3 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li>Accurate transcription for Indian accents & Hinglish</li>
            <li>Optimized for Reels, Shorts & vertical video</li>
            <li>Fast processing with simple pricing</li>
            <li>Boosts watch time, reach & accessibility</li>
          </ul>
          <div className="mt-1 w-full md:w-auto">
            <Link href="/upload-video" className="w-full">
              <button
                className="w-full md:w-auto bg-black text-white dark:bg-white dark:text-black px-10 py-3 rounded-full font-bold text-lg hover:opacity-80 transition-opacity"
              >
                Generate Subtitles
              </button>
            </Link>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex-1 w-full flex justify-center md:justify-end">
          <div className="relative w-full max-w-[500px] aspect-square">
            <Image
              src="/seo-image3.avif"
              alt="Why CapsAI"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
      <div>
        <FAQSection2 />
      </div>
      <div className="px-4 mb-20 md:px-20">
        <CTAfooter />
      </div>
      <Footer />
    </main>
  );
}