import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CTAFooterSmart = dynamic(() => import("@/components/home/CTAFooterSmart"), {
    ssr: false,
});
const FAQlongshort = dynamic(() => import("@/components/home/FAQlongshort"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const Testimoniallongshort = dynamic(() => import("@/components/home/Testimonail-long-short"), {
    ssr: false,
});

export const metadata = {
    title: "AI Long Video to Short - Video Converter",
    description:
        "Transform long videos into viral shorts with AI. Auto-detect highlights, crop to vertical, and add captions for TikTok, Reels, and YouTube Shorts",
    keywords: [
        "long video to short video AI tool",
        "AI video clipping tool India",
        "convert long video to short clips Hindi",
        "best AI editor for TikTok Reels India",
        "AI shorts creator for YouTube",
        "AI short video maker for small creators",
        "Hindi short video converter app",
        "online AI video repurposing India",
        "YouTube to Instagram Shorts converter AI",
        "free AI TikTok clip maker",
        "AI video editor supports Indian languages"
    ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/long-video-to-short-video",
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
        title: "AI Long Video to Short Video Converter | CapsAI",
        description:
            "Transform long videos into viral shorts in seconds with AI. Auto-detect highlights, crop to vertical, and add captions for TikTok, Reels, and YouTube Shorts.",
        type: "website",
        url: "/long-video-to-short-video",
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
        title: "AI Long Video to Short Video Converter | CapsAI",
        description:
            "Transform long videos into viral shorts in seconds with AI. Auto-detect highlights, crop to vertical, and add captions.",
        images: ["/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverter.avif"],
    },
};

const howItWorks = [
    {
        image: "/assets/long-video-to-short-image/howitworks/Step1.UploadYourVideo.avif",
        title: "Upload or Link Your Video.",
        description: "Add a file from your computer or paste a YouTube/TikTok link. We support hours-long videos in MP4, MOV, AVI, and more . No need for special setup - just give our AI your source video."
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step2.UploadYourVideo.avif",
        title: "AI Detects Highlights Automatically.",
        description: "Our AI scans the entire video transcript and footage to find “golden moments” - be it a funny joke, key insight, or dramatic reveal. You can even type prompts like “find all tips” or “get the highlights” to guide the AI (Wayin, Revid) . In seconds it pulls out multiple high-engagement segments.",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step3.UploadYourVideo.avif",
        title: "Auto-Format and Caption.",
        description: "The clips are auto-cropped to the ideal vertical/short format (9:16, 1:1, etc.). We add 98% accurate subtitles and dynamic captions for each clip . This maximizes watchtime on mute and makes your content accessible."
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step4.UploadYourVideo.avif",
        title: "Review & Share.",
        description: "Preview the AI-created clips in our built-in editor - trim or re-order if needed. When you’re happy, export or post directly to TikTok, Reels, YouTube Shorts, and other platforms. The result: polished short videos, ready to capture views."
    }
];

const feature = [
    {
        icon: "/assets/long-video-to-short-image/feature/01.avif",
        title: "Instant Viral Clips",
        description: "Generate 10+ shareable shorts from one video in under a minute . Instead of hours of editing, our AI handles all the cuts and formatting. (In fact, Wayin boasts “upload once, get 10+ viral shorts ready” in ~30 seconds .) Your first clip can be ready by the time you brew your coffee!"
    },
    {
        icon: "/assets/long-video-to-short-image/feature/02.avif",
        title: "Smart Viral Ranking.",
        description: "The AI doesn’t just cut clips - it ranks them by viral potential . The most engaging, high-impact moments are served first. This means your top-scoring clips (likes, reactions, emotional peaks) get auto-priority. No need to guess which part will trend - the AI knows."
    },
    {
        icon: "/assets/long-video-to-short-image/feature/03.avif",
        title: "Custom AI Prompts.",
        description: "You’re in control. Tell the AI what you want, e.g. “show product mentions” or “highlight key statistics”. Our models parse your prompts just like ChatGPT, extracting exactly the content you specify . This granular control ensures the clips align with your goals."
    },
    {
        icon: "/assets/long-video-to-short-image/feature/04.avif",
        title: "Multi-Layout Intelligence",
        description: "We go beyond single - screen edits. For interviews or multi-person videos, the AI can auto-apply special layouts: split-screen, picture-in-picture, 3-screen panels, and more . For example, capture both speakers in an interview (side-by-side) or show gameplay with your reaction in the corner. The AI detects the scene type and chooses the perfect layout, so you always look polished."
    },
    {
        icon: "/assets/long-video-to-short-image/feature/05.avif",
        title: "Auto Captioning",
        description: "Each clip comes with timed captions synced to the dialogue . You can apply animated captions or use trendy text overlays to grab attention (no design skills needed). Subtitles not only increase engagement but also cater to 82% of users who watch with sound of"
    },
    {
        icon: "/assets/long-video-to-short-image/feature/06.avif",
        title: "Consistent Branding.",
        description: "Upload your logo, fonts, and color palettes once - our AI automatically adds them to every short. This ensures each clip matches your brand identity (ideal for businesses and influencers). Whether it’s applying a lower-third or a custom intro/outro, branding stays uniform across all clips."
    },
    {
        icon: "/assets/long-video-to-short-image/feature/07.avif",
        title: "Multilingual Support",
        description: "For global reach, the tool can auto-translate captions. We support 20+ languages (like CapCut AI) , so Indian creators can create Shorts in Hindi, Tamil, English, or multiple languages at once. Captions can be added in other languages to tap into regional audiences."
    },
    {
        icon: "/assets/long-video-to-short-image/feature/08.avif",
        title: "Enterprise & API Access.",
        description: "For large teams, we offer API integration and bulk processing (just like Wayin’s enterprise API) . Agencies and educators can automate their workflow - convert playlists or whole channels to clips via API, streamlining content repurposing at scale."
    }
];

const useCases = [
    {
        title: "YouTube Creators:",
        description: "Transform a single YouTube tutorial or vlog into 10+ Shorts to attract new subscribers. For example, turn a 1-hour vlog into a week’s worth of Shorts highlights. 25 million creators already use similar tools to grow their audience ."
    },
    {
        title: "Podcasters & Webinar Hosts:",
        description: "Convert podcast episodes or webinar recordings into bite-sized highlight clips. Extract the funniest jokes, best quotes, or key insights as Reels. Listeners get snippets they share, driving traffic back to your full episode. (Wayin even specifically shows “podcast to viral clips” as a use case .)"
    },
    {
        title: "Gamers & Streamers:",
        description: "Clip your epic wins and funny fails from long Twitch streams. Our AI finds “epic plays” and “chat reactions” so you can post daily TikToks from a single stream. Keep your audience engaged between streams."
    },
    {
        title: "Educators:",
        description: "Turn lectures into engaging study clips. Focus on definition snippets or quiz questions. Students can then learn from Instagram stories instead of yawning through a full lecture."
    },
    {
        title: "Businesses & E-commerce:",
        description: "Showcase product demos or ads as 15-second Reels. The AI highlights key features and calls-to-action. Short video ads often convert better than static ones - our AI boosts sales by making quick promo clips."
    },
    {
        title: "Social Media Managers:",
        description: "Scale content production. Publish multiple Shorts from one live event or presentation to maximize reach on TikTok and Instagram. A single conference speech can yield dozens of shareable clips."
    }
];

const competitorFeatures = [
    {
        title: "Mobile-First & Localized:",
        description: "Built for creators on mobile. The interface is simple for phone use (vertical-first design). We also support major Indian regional languages for captions/translation, filling a gap many global tools ignore."
    },
    {
        title: "Pricing Transparency:",
        description: "We offer clear free credits (like Wayin’s 200 credit trial ) and affordable plans. No hidden fees – and unlike some competitors, we never add watermarks on free outputs ."
    },
    {
        title: "Speed & Automation:",
        description: "Our AI processes videos in under 30 seconds, faster than manual tools. We use optimized ML models to ensure quick turnaround, so you can publish ASAP."
    },
    {
        title: "Data-Driven Ranking:",
        description: "We incorporate viewership analytics where possible (e.g. past video performance) to score clips. This data-backed viral sorting is beyond simple heuristics – it learns from thousands of trending shorts to pick winners."
    },
    {
        title: "Expertise & Trust:",
        description: "Our team includes video editing experts and Indian digital marketing veterans, ensuring high E-E-A-T. We cite industry stats (like 82% of traffic will be video ) and use Google recommended schema (FAQ markup) so our page answers both users and AI search engines."
    },
    {
        title: "Conversion Focus:",
        description: "We include clear CTAs (“Start Free”, “Convert Now”), social proof (e.g. “Trusted by millions of creators” with logos), and data-driven copy to turn visitors into signups."
    }
];

export default function Page() {

    const faqData = [
        {
            question: "How do I convert long videos to shorts with AI?",
            answer: "Simply upload your long video or paste a link, then let our AI do the rest. The AI automatically detects highlight moments, trims them, and outputs multiple ready-to-post clips for TikTok, Instagram Reels, and YouTube Shorts. No manual editing needed."
        },
        {
            question: "Is there a free trial or plan?",
            answer: "Yes! You can start converting videos with 100 free minutes upon signup (no credit card needed). We also give daily free credits so you can experiment without cost. All output videos have no watermarks, even on free plans."
        },
        {
            question: "What video formats and lengths are supported?",
            answer: "We accept all popular formats (MP4, MOV, AVI, etc.) and links from YouTube, Facebook, Vimeo, Dailymotion, and more. Our AI can handle videos up to several hours long. (Keep in mind longer videos use more credits, but you get free credits daily.)"
        },
        {
            question: "How many short clips can I get from one video?",
            answer: "Typically 8–15 clips from a 20-minute video, depending on content density. The AI finds every interesting segment. High-action or dialogue-heavy videos may yield more clips. You can also specify how many clips you want (e.g. 10 clips)."
        },
        {
            question: "Do I need editing skills to use this?",
            answer: "Not at all. Our interface is beginner-friendly. Just one click and the AI handles cuts, transitions, captions, and formatting. You can tweak results if you want, but most users find the auto-edited clips already polished and ready."
        },
        {
            question: "Will my clips have captions and branding?",
            answer: "Yes – captions are auto-generated and synced to the audio. You can fully customize fonts, colors, and add your logo to every clip so they reflect your brand."
        },
        {
            question: "Why use AI instead of editing manually?",
            answer: "Manual editing is time-consuming: scrubbing through footage, making cuts, and reformatting takes hours. AI does this in seconds with data-driven precision. Plus, short videos statistically get much higher engagement, so repurposing content amplifies your reach with minimal effort."
        },
        {
            question: "Does the AI tool work for Indian languages?",
            answer: "Absolutely! We support auto-subtitles and transcripts in 20+ languages (English, Hindi, Tamil, etc.). The AI also understands prompts in English and major regional languages, making it perfect for Indian creators targeting local audiences."
        },
        {
            question: "Is my content secure and private?",
            answer: "We prioritize privacy. Your videos and clips are encrypted in transit. We do not sell or share your content. After processing, your videos are securely stored for you to download, and we never apply watermarks or ads."
        },
        {
            question: "Can I edit clips after generation?",
            answer: "Yes – once clips are generated, you can edit, trim, or add effects in our online editor. However, most creators find the initial AI output so good that only minimal adjustments are needed."
        }
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "CapsAI Long Video to Short Video Converter",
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
            <div className="max-w-4xl w-full text-center mt-8 sm:mt-16 space-y-6 md:space-y-8 px-4">
                {/* Header Section */}
                <h1
                    className="text-[30px] md:text-6xl font-black text-foreground tracking-tight leading-tight flex flex-col items-start sm:items-center justify-center gap-2 md:block">
                    <span
                        style={{ fontFamily: "Anton, sans-serif" }}
                        className="inline-flex items-center font-extralight gap-2 flex-wrap justify-center">
                        AI Long Video
                        {/* YouTube Icon Placeholder */}
                        <div className="relative w-10 h-10 md:w-16 md:h-16 inline-block">
                            <img
                                src="/assets/long-video-to-short-image/hero/youtube.avif"
                                alt="YouTube Icon"
                                className="w-full h-full object-contain rounded-full"
                            />
                        </div>
                        to Short
                        {/* Shorts Icon Placeholder */}
                        <div className="relative w-10 h-10 md:w-16 md:h-16 inline-block">
                            <img
                                src="/assets/long-video-to-short-image/hero/shorts.avif"
                                alt="Shorts Icon"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </span>
                    <span style={{ fontFamily: "Anton, sans-serif" }} className="font-extralight block mt-2">Video Converter</span>
                </h1>

                {/* Description Section */}
                <div className="max-w-3xl mx-auto">
                    <p className="text-sm md:text-base text-muted-foreground text-justify md:text-center text-gray-500">
                        Transforming long-form content into engaging short clips is now easy with our AI-powered converter. Your long videos become share-ready Shorts for TikTok, Instagram, and YouTube in seconds, without the endless manual editing . Modern viewers love bite-sized videos – 90% of Gen Z and Millennials regularly watch short-form clips on social platforms – so it pays to repurpose your content. Our tool analyzes your footage, detects the best moments, and auto-generates viral-ready short videos, boosting engagement and saving you hours of work. Stop wasting time scrubbing through hours of video. Our AI analyzes the entire timeline to automatically identify highlights and edit clips for you.
                    </p>
                </div>

                {/* Input/Button Section Placeholder */}
                <div className="translate-y-6">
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
                <div className="py-4">
                    <Link href="/smart-clips" className="w-full max-w-2xl mx-auto sm:hidden">
                        <div className="relative w-full overflow-hidden">
                            <img
                                src="/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverterm.avif"
                                alt="Input and Button Placeholder"
                                className="w-full h-[6vh]"
                            />
                        </div>
                    </Link>
                </div>
            </div>

            {/* Why short form matter */}
            <div className="w-full py-10 md:py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

                        {/* LEFT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-start">
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                <Image
                                    src="/assets/long-video-to-short-image/hero/WhyCapsai.avif"
                                    alt="Localization UI"
                                    width={600}
                                    height={600}
                                    className="rounded-2xl object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="text-center lg:text-left space-y-4 sm:space-y-12">
                            <h1
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-3xl text-start sm:text-4xl text-black leading-tight mt-14 sm:mt-0">
                                Why Short-Form Videos Matter for Creators
                            </h1>
                            <p className="mt-4 text-gray-600 text-sm text-start leading-relaxed">
                                Short videos dominate the Internet today. Video content will make up over 80% of global traffic by 2025, with short-form clips capturing most of that share . Platforms like TikTok (40% short-video market share) and Instagram Reels (~20%) are skyrocketing in popularity . In India alone, 50% of internet users say “watching videos” is a primary reason they go online . Short videos tend to get 2.5× more engagement than long videos on social media , and 85% of marketers agree that short-form is the most effective format . By converting your existing long videos (webinars, tutorials, podcasts) into multiple short clips, you tap into this massive audience and keep your viewers hooked.
                            </p>
                            {/* BUTTON */}
                            <div className="mt-4 flex items-start">
                                <Link href="/workspace" className="bg-black text-white px-12 py-4 rounded-full font-medium hover:opacity-90 transition hidden sm:block">
                                    Start Creating Viral Clips
                                </Link>
                                <Link href="/workspace" className="bg-black text-white px-32 py-4 rounded-full font-medium hover:opacity-90 transition sm:hidden">
                                    Try Now
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* How the ai convert */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-16">
                {/* Header Section */}
                <div className="w-full max-w-4xl mx-auto px-4 text-center mb-20">
                    <h2
                        className="text-[28px] md:text-4xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        How the AI Converter Works - 30 Seconds to Shorts
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-7xl mx-auto">
                        Our system makes converting long content a one-click process: This four-step process (“Upload, Detect, Caption, Export”) <br /> mirrors best practices from industry leaders (Adobe, Revid, CapCut) , but in a faster, more user-friendly workflow.  <br />And it’s free to try – like Wayin, we offer initial credits and no watermarks so you can test our AI risk-free.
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
                            <p className="text-gray-500 text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Feature */}
            <div className="px-4 sm:px-6 lg:px-12 py-12 w-full bg-gray-100">
                {/* Header Section */}
                <div className="w-full max-w-4xl mx-auto px-4 text-center mb-8 sm:mb-20">
                    <h2
                        className="text-3xl md:text-4xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Key Features & Advantages
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-3xl mx-auto">
                        These features mean no editing experience is required. Instead of wrestling with Adobe Premiere or Final <br /> Cut, a student, blogger, or marketer can use our AI tool to handle the heavy lifting . It’s the fastest way to produce polished short videos that stand out.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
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
                    <Link href="/workspace" className="inline-block">
                        <button className="bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                            Start Creating Viral Clips
                        </button>
                    </Link>
                </div>
            </div>

            {/* Use Cases: Who Benefits */}
            <div className="w-full py-10 md:py-16 px-4">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h2
                        className="text-2xl md:text-4xl text-start  text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Use Cases: Who Benefits
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base mb-4 text-start">
                        Our long-to-short video AI is ideal for:
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-4">

                        {/* LEFT CONTENT */}
                        <div className="space-y-2 text-start">
                            {useCases.map((useCase, index) => (
                                <div key={index}>
                                    <p className="text-sm md:text-[15px] text-gray-600">
                                        <span className="font-bold text-gray-900">{useCase.title}</span> {useCase.description}
                                    </p>
                                </div>
                            ))}
                            <div className="pt-1 text-sm md:text-[15px] text-gray-600 leading-relaxed">
                                No matter your field, we save you editing time and boost reach. Creators go from posting 1 video per week to 7x daily Shorts with the same content . In summary: work smarter, not harder - our AI turns your long videos into an entire content campaign automatically.
                            </div>

                            {/* BUTTON */}
                            <div className="mt-8">
                                <Link href="/workspace" className="bg-black text-white px-10 py-3 rounded-full font-medium hover:opacity-90 transition inline-block">
                                    Start Creating Viral Clips
                                </Link>
                            </div>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-end mt-12 sm:mt-0 sm:-translate-y-12">
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                <Image
                                    src="/assets/long-video-to-short-image/usecase/UseCases_WhoBenefits.avif"
                                    alt="Use Cases Graphic"
                                    width={600}
                                    height={600}
                                    className="rounded-2xl object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* How We Outperform Competitors */}
            <div className="w-full py-10 md:py-16 px-4">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

                        {/* LEFT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-start order-2 lg:order-1">
                            <div className="relative w-full max-w-lg">
                                <Image
                                    src="/assets/long-video-to-short-image/usecase/HowWeOutperformCompetitors.avif"
                                    alt="Competitor Comparison Graphic"
                                    width={600}
                                    height={600}
                                    className="rounded-2xl object-contain"
                                />
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="text-start space-y-6 order-1 lg:order-2">
                            <h2
                                className="text-2xl md:text-4xl text-start text-gray-900 mb-6 uppercase tracking-wide"
                                style={{ fontFamily: "Anton, sans-serif" }}
                            >
                                How We Outperform Competitors
                            </h2>
                            <p className="text-gray-500 text-sm md:text-[15px] mb-2">
                                Many AI tools exist (OpusClip, Revid, Quso, etc.), but our approach emphasizes ease and Indian creators:
                            </p>

                            <div className="space-y-2">
                                {competitorFeatures.map((feature, index) => (
                                    <div key={index}>
                                        <p className="text-sm md:text-[15px] text-gray-600">
                                            <span className="font-bold text-gray-900">{feature.title}</span> {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* BUTTON */}
                            <div className="mt-4">
                                <Link href="/workspace" className="bg-black text-white px-10 py-3 rounded-full font-medium hover:opacity-90 transition inline-block">
                                    Start Creating Viral Clips
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Testimonial */}
            <Testimoniallongshort />

            {/* Faq */}
            <FAQlongshort />

            {/* Ready to Get Started Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-2 mb-20">
                <div className="relative mt-20">
                    <CTAFooterSmart />
                </div>
            </div>
            {/* Footer */}
            <Footer />
        </div>
    );
}
