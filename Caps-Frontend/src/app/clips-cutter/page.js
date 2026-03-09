import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CTAFooterSmart = dynamic(() => import("@/components/home/CTAFooterSmart"), {
    ssr: false,
});
const FAQclipcutter = dynamic(() => import("@/components/home/FAQclipcutter"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const Testimonialclipscutter = dynamic(() => import("@/components/home/Testimonial-clipcutter"), {
    ssr: false,
});

export const metadata = {
    title: "AI Clips Cutter - Long Videos to Short Clips ",
    description:
        "Transform long videos into viral shorts with AI. Auto-detect highlights, crop to vertical, and add captions for TikTok, Reels, and YouTube Shorts",
    keywords: [
        "clip cutter",
        "youtube clip cutter",
        "online clip cutter",
        "ai clip cutter",
        "video cutter online",
        "youtube video cutter",
        "automatic clip cutter",
        "best clip cutter",
        "how to cut YouTube videos into clips",
        "long video to short clips tool",
        "batch clip cutter for multiple clips",
        "free clip cutter online no watermark",
        "clip cutter for TikTok and Instagram Reels",
        "convert YouTube to short clips automatically",
        "clip cutter with captions and subtitles",
        "clip cutter for creators",
        "video clipping tool for social media",
        "auto video clipper for podcasts",
        "bulk video clip cutter for agencies",
        "clip cutter export presets for TikTok"
    ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/clips-cutter",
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
        title: "AI Clips Cutter - Long Videos to Short Clips",
        description:
            "Transform long videos into viral shorts in seconds with AI. Auto-detect highlights, crop to vertical, and add captions for TikTok, Reels, and YouTube Shorts.",
        type: "website",
        url: "/clips-cutter",
        siteName: "CapsAI",
        locale: "en_US",
        images: [
            {
                url: "/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverter.avif",
                width: 1200,
                height: 630,
                alt: "CapsAI Long Video to Short Video Converter",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Clips Cutter - Long Videos to Short Clips",
        description:
            "Transform long videos into viral shorts in seconds with AI. Auto-detect highlights, crop to vertical, and add captions.",
        images: ["/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverter.avif"],
    },
};


const feature = [
    {
        icon: "/assets/clipscutter-image/feature/01.avif",
        title: "AI Highlights Detection: ",
        description: "Automatically find and extract the most engaging segments of any video. Our AI engine scans the footage (audio and visuals) to clip key moments like punchlines, highlights, or transitions, saving you hours of manual review."
    },
    {
        icon: "/assets/clipscutter-image/feature/02.avif",
        title: "Precision Editing: ",
        description: "Fine-tune the exact start and end points with an intuitive frame-precise slider or timeline. Even beginners can trim by frame without any editing experience, as tools like Kapwing note: “accurately trim video by the frame even without any prior editing experience”."
    },
    {
        icon: "/assets/clipscutter-image/feature/03.avif",
        title: "High-Quality Output: ",
        description: "Produce clips in your choice of quality, up to 4K HD. Capsai preserves the original resolution and formats (MP4, AVI, MOV, etc.) so your clips stay crisp. Support for common export presets (for YouTube, Instagram, TikTok, etc.) means your clips are “platform-ready” out of the box."
    },
    {
        icon: "/assets/clipscutter-image/feature/04.avif",
        title: "Multi-Clip & Batch Export: ",
        description: "Cut multiple snippets from one video in a single session. You can generate several clips from the same source and export them together, streamlining social media batch posting (a capability highlighted by enterprise tools)."
    },
    {
        icon: "/assets/clipscutter-image/feature/05.avif",
        title: "Lightning-Fast Processing: ",
        description: "Capsai’s backend processes clips in seconds, not minutes. (For example, ClipCutter emphasizes “lightning fast processing” so users “get your clips ready in seconds”.) Enjoy instant feedback and downloads without long waits."
    },
    {
        icon: "/assets/clipscutter-image/feature/06.avif",
        title: "Clean, User-Friendly Interface:",
        description: "A simple, distraction-free design means anyone can start clipping right away. Just paste your YouTube link or upload a file, and a straightforward slider lets you set clip durations. No confusing menus or ads - focus on your content."
    },
];

const howItWorks = [
    {
        image: "/assets/long-video-to-short-image/howitworks/Step1.UploadYourVideo.avif",
        title: "Provide Your Video: ",
        description: " Start by pasting a YouTube link or uploading your video file (up to 500 MB). Capsai accepts all major formats. (No account signup is required - just like ClipCutter’s promise of “No account required, no software to install”, we keep onboarding friction-free.)",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step2.UploadYourVideo.avif",
        title: "AI Clip Selection:",
        description: " Upon uploading, our AI analyzes the video. It identifies scenes with high engagement (faces, movement, unique sounds, etc.) and suggests clip ranges. You can use our preview to accept or adjust these recommended cuts. (This echoes how GStory’s tool “identifies and clips your best video segments, helping you... go viral”.)",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step3.UploadYourVideo.avif",
        title: "Customize & Review: ",
        description: "You have the option to manually tweak the clip boundaries via a user-friendly timeline slider if needed. All edits happen in-browser instantly. (Kapwing’s Clip Maker similarly “scans your video and automatically cut[s] it into meaningful sections” - Capsai brings the same AI magic to every clip.)."
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step4.UploadYourVideo.avif",
        title: "Generate and Download: ",
        description: "Click “Create Clip” and Capsai quickly processes the request. Your trimmed clip is then ready for download or direct sharing. We supply a shareable link for easy embedding. (As ClipCutter notes: “Download your clip directly or copy the link to share”.)"
    }
];

const seoContentSections = [
    {
        title: "Why Capsai’s Clip Cutter is Better",
        intro: "Capsai outperforms other clip cutter tools in several key ways",
        contentPoints: [
            "Advanced AI vs. Manual Trimming: Traditional video trimmers (including ClipCutter) rely on users to drag sliders manually. Capsai uses AI to do the heavy lifting, automatically pinpointing highlights. You get professional-level editing with zero skill needed.",
            "Multiple Clips & Formats: Unlike some basic cutters, Capsai can batch-produce clips in one go and offers more output options (multi-clip export, subtitles, varied resolutions) – features typically found in premium tools.",
            "End-to-End Video Workflow: Capsai is more than a cutter. It’s part of a suite of AI video tools (like our Subtitle Generator) that streamline content creation. This ecosystem means one platform for clipping, captioning, translation, etc., boosting productivity and SEO through internal linking",
            "Trust & Performance: Our service is optimized for speed and security. We use the latest tech to ensure uploads are safe, processing is instant, and downloads are reliable. (We’ll highlight trust signals on the page - e.g. “Trusted by thousands of creators” or live review snippets - to convert visitors.)"
        ],
        outro: "By focusing on AI automation, multi-clip flexibility, and integration with Capsai’s other AI tools, we give users clear reasons to choose Capsai over generic clip cutters",
        image: "/assets/clipscutter-image/WhyCapsai’sClipCutterisBetter.avif",
        orientation: "image-left"
    },
];

export default function Page() {

    const faqData = [
        {
            question: "What is Clip Cutter?",
            answer: "Capsai’s Clip Cutter is an online video editing tool that quickly trims long videos into short highlights. It uses AI to detect key moments so even non-editors can create polished clips in seconds, without installing software."
        },
        {
            question: "What formats and qualities are supported?",
            answer: "We support all major video formats (MP4, MOV, AVI, etc.) and resolutions up to 4K HD. Your clips will export in the same quality as the original video, ideal for sharing on any platform."
        },
        {
            question: "How long does it take to process a clip?",
            answer: "Quite fast – often just a few seconds. Thanks to optimized processing, our customers have clips ready almost instantly with lightning-fast processing that readies clips in seconds."
        },
        {
            question: "Can I download or share my clips directly?",
            answer: "Yes. After clipping, you can download the file or copy a shareable link immediately. No watermarks or extra steps. It’s designed for quick sharing on social media and messaging."
        },
        {
            question: "Can I cut multiple clips from the same video?",
            answer: "Absolutely. You can generate multiple clips from a single upload. Our interface lets you queue several segments and then batch export them all at once."
        },
        {
            question: "Do I need a Capsai account or software to use this tool?",
            answer: "No account or installation is needed – it’s browser-based and free to use for basic clipping. Optional signup unlocks extra features, but you can start clipping right away."
        },
        {
            question: "Can the clips cutter create multiple clips at once with the batch tool?",
            answer: "Yes, the tool supports multi-clip jobs so you can mark several ranges and process them in one session for batch export. This saves significant time for social schedules and bulk repurposing."
        },
        {
            question: "Will the tool preserve original video quality during export?",
            answer: "Absolutely. Capsai’s clips cutter preserves the source resolution and exports clips at the same quality (up to 4K if your source allows), ensuring your output stays crisp and platform-ready."
        },
        {
            question: "Is the clips cutter free to use and are there watermarks?",
            answer: "Basic features are free to try. While the free version may include certain limitations, our paid plans remove watermarks, add batch features, and unlock more processing minutes."
        },
        {
            question: "Can I cut YouTube videos directly?",
            answer: "Yes. Simply paste any public YouTube URL into the clips cutter and it will load the video for trimming without requiring any downloads or local installs."
        },
        {
            question: "How secure is Capsai’s clips cutter?",
            answer: "We process uploads securely and only store clips temporarily for download. Files are removed after a short retention period unless you explicitly choose to save them to your account."
        }
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "CapsAI Clip Cutter",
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
        <div className="min-h-screen bg-transparent flex flex-col items-center justify-center ">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* Hero Section */}
            <div className="max-w-4xl w-full text-left sm:text-center mt-10 sm:mt-16 sm:mb-12 space-y-6 md:space-y-8 px-4">
                {/* Header Section */}
                <div className="flex flex-col items-start justify-start sm:items-center sm:justify-center space-y-6">

                    {/* H1 Heading */}
                    <h1
                        className="text-2xl sm:text-5xl text-left sm:text-center text-gray-900 tracking-tight font-black leading-tight"
                    >
                        {/* Line 1 */}
                        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2">
                            <span style={{ fontFamily: "Anton, sans-serif", fontWeight: "200" }}>AI Clip Cutter - Transform</span>
                            {/* Inline Image 1 (Horizontal) */}
                            <div className="relative w-16 h-10 sm:w-24 sm:h-14 md:w-32 md:h-20 overflow-hidden inline-flex items-center">
                                <img
                                    src="/assets/clipscutter-image/mrbeast1.avif"
                                    alt="Long Video"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span style={{ fontFamily: "Anton, sans-serif", fontWeight: "200" }}>Long</span>
                        </div>

                        {/* Line 2 */}
                        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2 mt-2">
                            <span style={{ fontFamily: "Anton, sans-serif", fontWeight: "200" }}>Videos into</span>
                            {/* Inline Image 2 (Vertical/Shorts) */}
                            <div className="relative w-10 h-14 sm:w-14 sm:h-20 md:w-16 md:h-24 overflow-hidden inline-flex items-center -mt-1">
                                <img
                                    src="/assets/clipscutter-image/mrbeast2.avif"
                                    alt="Short Clips"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span style={{ fontFamily: "Anton, sans-serif", fontWeight: "200" }}>Short Clips</span>
                        </div>
                    </h1>
                    {/* Description Paragraph */}
                    <p className="text-gray-500 text-xs sm:text-sm max-w-7xl w-full mx-auto px-2 text-left sm:text-center">
                        Capsai's AI-powered Clip Cutter automatically turns full-length videos (like YouTube uploads or MP4s) into short, engaging clips for social and marketing. Using advanced video analysis, Capsai identifies the best moments and trims your video with one click. No manual timeline editing is needed – simply paste a URL or upload a video, and our tool does the rest in seconds. The hero section should feature a clear headline (“AI-Powered Video Clipper”), a concise benefit-driven subheading (e.g. “Create Viral Shorts from Any Video in Seconds”), and a strong call-to-action (CTA) like “Get Started Free” that immediately grabs the visitor’s attention. Emphasize top keywords here (e.g. “clip cutter”, “video clipping tool”, “AI video editor”).
                    </p>
                </div>
                {/* Input/Button Section Placeholder */}
                <div className="py-6">
                    <Link href="/smart-clips" className="w-full max-w-2xl mx-auto hidden sm:block">
                        <div className="relative w-full overflow-hidden">
                            <img
                                src="/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverter.avif"
                                alt="Input and Button Placeholder"
                                className="w-full h-auto"
                            />
                        </div>
                    </Link>
                </div>
                <Link href="/smart-clips" className="w-full max-w-2xl mx-auto mt-8 md:mt-12 sm:hidden">
                    <div className="relative w-full overflow-hidden">
                        <img
                            src="/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverterm.avif"
                            alt="Input and Button Placeholder"
                            className="w-full h-[6vh]"
                        />
                    </div>
                </Link>
            </div>

            {/* key Feature */}
            <div className="px-4 sm:px-6 lg:px-12 py-12 w-full bg-gray-100">
                {/* Header Section */}
                <div className="w-full max-w-4xl sm:-space-y-3 mx-auto px-4 text-center mb-8 sm:mb-16">
                    <h2
                        className="text-3xl md:text-5xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Key Features of Capsai Clip Cutter
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-3xl mx-auto">
                        Capsai Clip Cutter includes powerful features designed for creators and marketers:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {feature.map((item, index) => (
                        <div
                            key={index}
                            className="p-4 rounded-2xl"
                        >
                            <div className="pb-4">
                                <Image
                                    src={item.icon}
                                    alt={item.title}
                                    width={40}
                                    height={40}
                                />
                            </div>
                            <h3 className="text-[23px] text-start font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-start text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 text-center">
                    <Link href="/smart-clips" className="inline-block">
                        <button className="bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                            Start Creating Viral Clips
                        </button>
                    </Link>
                </div>
                <div className="py-10">
                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-5xl mx-auto">
                        Versatile Use Cases: From social media marketers to educators, Capsai adapts to many needs. Extract highlights for Instagram Reels, turn lectures into short class clips, or create product demo snippets for online ads. (Similarly, ClipCutter lists “Content Creators”, “Educators”, “Social Media Managers”, etc. as common users.) Capsai supports all these scenarios with robust performance.
                    </p>
                </div>
            </div>

            {/* How it works */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-16">
                {/* Header Section */}
                <div className="w-full max-w-4xl mx-auto px-4 text-center mb-10">
                    <h2
                        className="text-[28px] md:text-4xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        How It Works
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-7xl mx-auto">
                        This clear step-by-step layout (upload → select → preview → download) aligns with user intent keywords like “How to cut YouTube videos” or “shorten video for social”, improving SEO.
                    </p>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-[75rem] mx-auto align-top">
                    {howItWorks.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-start text-left group"
                        >
                            <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <h3
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-lg md:text-xl font-extralight text-gray-900 mb-3 leading-tight max-w-[11rem] w-full ">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-500 text-sm leading-tight">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* why capsai clipcutter */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-20 space-y-24">
                {seoContentSections.map((section, index) => (
                    <div key={index} className={`flex flex-col md:flex-row items-center gap-12 md:gap-12 ${section.orientation === 'image-left' ? '' : 'md:flex-row-reverse'}`}>
                        {/* Image Side */}
                        <div className="w-full md:w-1/2 relative">
                            <div className="relative w-full aspect-square rounded-3xl overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                    <Image
                                        src={section.image}
                                        alt={section.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="w-full md:w-1/2 text-left space-y-1">
                            <h2
                                className="text-4xl text-gray-900 mb-6"
                                style={{ fontFamily: "Anton, sans-serif" }}
                            >
                                {section.title}
                            </h2>

                            {section.intro && (
                                <p className="text-gray-700 text-sm md:text-base">
                                    {section.intro}
                                </p>
                            )}

                            <ul className="space-y-2 text-gray-700 text-sm md:text-base list-disc ml-8">
                                {section.contentPoints.map((point, idx) => {
                                    const splitPoint = point.split(':');
                                    const hasBoldPrefix = splitPoint.length > 1;
                                    return (
                                        <li key={idx}>
                                            {hasBoldPrefix ? (
                                                <>
                                                    <span className="font-semibold text-black dark:text-white">{splitPoint[0]}:</span>
                                                    {splitPoint.slice(1).join(':')}
                                                </>
                                            ) : (
                                                point
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>

                            {section.outro && (
                                <p className="text-gray-700 text-sm pt-2">
                                    {section.outro}
                                </p>
                            )}

                            <div className="pt-2">
                                <Link href="/smart-clips" className="inline-block">
                                    <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                        Start Creating Viral Clips
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Testimonial */}
            <Testimonialclipscutter />

            {/* Faq section */}
            <FAQclipcutter />

            {/* Ready to Get Started Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-2 mb-20">
                <div className="relative">
                    <CTAFooterSmart />
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
}