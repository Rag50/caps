import dynamic from "next/dynamic";
import Image from "next/image";
import Script from 'next/script';

// Import components that will be rendered on the server
import Hero from "../components/home/Hero";
import ImageList from "../components/home/ImageList";

// Dynamically import non-critical components to improve initial page load
const TestimonialCarousel = dynamic(() => import("../components/home/TestimonialCarousel"), { ssr: false });
const FAQSection = dynamic(() => import("../components/home/FAQSection"), { ssr: false });
const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), { ssr: false });
const Footer = dynamic(() => import("../components/home/Footer"), { ssr: false });
const Card = dynamic(() => import("../components/home/Card"), { ssr: false });

// Import the new Client Component that contains all hooks and interactive logic
import HomePageClient from './HomePageClient';

// ✅ SEO BEST PRACTICE: All metadata is defined and exported here.
// This is read by Next.js on the server and placed in the <head>.
export const metadata = {
  title: "Capsai – AI Subtitle Generator",
  description: "Generate accurate AI-powered subtitles in 30+ languages. Export SRT/VTT, add auto-captions to Instagram Reels & YouTube. Watermark-free on paid plans.",
  keywords: [
    "auto subtitle generator",
    "AI subtitle generator",
    "video caption tool",
    "multilingual subtitles",
    "Hindi subtitles",
    "Hinglish captions",
    "SEO-friendly captions",
    "SRT VTT export",
    "burned-in captions",
    "subtitle animations",
    "brand kit captions",
    "subtitle translation",
    "speech recognition subtitles",
    "batch subtitles",
    "mobile captions editor",
    "content repurposing",
    "educational subtitles",
    "enterprise transcripts",
    "YouTube subtitles",
    "TikTok captions",
    "Instagram Reels subtitles",
    "accessibility captions",
    "engagement subtitles",
    "podcast transcripts",
    "translated captions",
    "dynamic captions tool",
    "subtitle editor",
    "free subtitle generator",
    "99.9% accurate subtitles",
    "VEED alternative",
    "Kapwing alternative"
  ],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://capsai.co",
  },
  openGraph: {
    title: "Capsai – AI Subtitle Generator",
    description: "Create captions for videos in 30+ languages. Export SRT, VTT. Perfect for YouTube, Reels, educators, and creators.",
    url: "https://capsai.co",
    images: [{ url: 'https://capsai.co/og-image.png', width: 1200, height: 630, alt: 'Capsai AI Subtitle Generator' }],
    type: 'website',
  },
  twitter: {
    card: "summary_large_image",
    title: "Capsai – Free AI Subtitle Generator",
    description: "Auto-captions for YouTube & Instagram Reels. Free & watermark-free export.",
    images: ['https://capsai.co/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Can I export subtitles?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, export SRT, VTT, or TXT subtitles for YouTube, Reels, etc." }},
      { "@type": "Question", "name": "Is there watermark-free export?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, all paid tiers include watermark-free downloads." }},
      { "@type": "Question", "name": "Which languages are supported?", "acceptedAnswer": { "@type": "Answer", "text": "We support over 30 languages including English, Spanish, French, Hindi, Arabic, and more." }},
      { "@type": "Question", "name": "Can I edit the subtitles after they are generated?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can review and manually edit any generated subtitles before exporting." }},
      { "@type": "Question", "name": "Do you support different video formats?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, popular formats like MP4, MOV, and AVI are supported for subtitle generation." }},
      { "@type": "Question", "name": "Is there a free trial?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can try our service for free with limited exports before upgrading." }}
    ]
  },
};


export default function Home() {
  return (
    <>
      <div className="dark:bg-black">

        {/* 🔥 FIXED LCP HERO WRAPPER */}
        <div className="relative mt-[75px] sm:mt-0 mx-3 md:mx-5 rounded-2xl h-[393px] md:h-[781px] ">

          {/* Mobile Background LCP Image */}
          <Image
            src="https://cdn.capsai.co/bgmobile1.webp"
            alt="Capsai background"
            fill
            priority
            className="object-cover rounded-3xl sm:hidden"
            sizes="(max-width: 640px) 100vw, 0px"
            quality={90}
          />

          {/* Desktop Background LCP Image */}
          <Image
            src="https://cdn.capsai.co/bg1.webp"
            alt="Capsai background desktop"
            fill
            priority
            className="object-cover rounded-xl hidden sm:block"
            sizes="(min-width: 640px) 100vw, 0px"
            quality={90}
          />

          {/* CONTENT OVERLAY */}
          <div className="relative w-full h-full">
            <div className="relative">
              <Hero />
            </div>

            <div className="absolute flex flex-col items-center mt-8 md:mx-0 mx-2 top-[65%] md:top-[55%] md:left-[20%]">
              <ImageList />
            </div>
          </div>
        </div>

        {/* REST OF PAGE */}
        <div className="mt-[160px] md:mt-[390px]">
          <div className="flex flex-col items-center justify-center w-full md:mb-20 md:mx-30">
            <Card />
          </div>

          <h2
            className="text-center text-[44px] md:text-6xl px-2 md:px-0 mt-6 md:mt-[120px] leading-[1.2] md:leading-[1] tracking-[-0.02em] md:tracking-[0]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Trusted by <br className="block md:hidden"/> 10,000 + Creators Across Globe
          </h2>

          <TestimonialCarousel />
        </div>

        <FAQSection />

        <div className="md:mb-[120px] mb-[80px] md:mt-[120px]">
          <CTAfooter />
        </div>

        <footer>
          <Footer />
        </footer>

        <HomePageClient />
      </div>
    </>
  );
}