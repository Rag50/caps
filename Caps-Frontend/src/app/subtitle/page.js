import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), {
    ssr: false,
});
const FAQSection = dynamic(() => import("@/components/home/FAQSection4"), {
    ssr: false,
});
const TestimonialSubtitle = dynamic(() => import("@/components/home/Testimonial-Subtitle"), {
    ssr: false,
});

export const metadata = {
    title: "Free Auto Subtitle Generator - 99.9% Accuracy",
    description: "Generate 99% accurate subtitles in seconds. Free auto subtitle generator with custom styles, translations, and export options (SRT, VTT, burned-in).",
    // keywords: [
    //     "auto subtitle generator",
    //     "AI subtitle generator",
    //     "auto caption generator",
    //     "video caption generator",
    //     "SRT VTT export",
    //     "burn-in captions",
    //     "Hindi subtitles",
    //     "Hinglish captions",
    //     "transcript for SEO",
    //     "subtitle editor online"
    // ],

    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/subtitle",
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
        title: "Auto Subtitle Generator - Free | CapsAI",
        description: "Generate 99% accurate subtitles in seconds. Free auto subtitle generator for YouTube, Instagram, and TikTok.",
        type: "website",
        url: "/subtitle",
        siteName: "CapsAI",
        locale: "en_US",
        images: [
            {
                url: "/assets/subtitle-image/HowtoAddCaptionstoYouTubeShortsUsingMobileApps.avif",
                width: 1200,
                height: 630,
                alt: "CapsAI Auto Subtitle Generator",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Auto Subtitle Generator - Free | CapsAI",
        description: "Generate 99% accurate subtitles in seconds. Free auto subtitle generator.",
        images: ["/assets/subtitle-image/HowtoAddCaptionstoYouTubeShortsUsingMobileApps.avif"],
    },
};


const benefits = [
    {
        icon: "/assets/subtitle-image/01.avif",
        title: "Automatic transcription (one click)",
        description: "Upload a file or paste a public URL and Capsai automatically generates a time-coded transcript you can edit inline. Our pipeline balances speed and accuracy so short clips return within seconds and longer recordings complete in minutes."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/06.avif",
        title: "Flexible export formats",
        description: "Download captions as SRT and VTT for platform uploads, choose TXT for blog transcripts and repurposing into articles, or export a burned-in MP4 for platforms that don’t accept sidecar files."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/05.avif",
        title: "Brand-ready styling",
        description: "Create a Brand Kit with fonts, color palettes, background boxes and drop shadows. Save caption templates to maintain consistent on-screen branding across series and campaigns."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/03.avif",
        title: "Caption animations and engagement effects",
        description: "Apply read-along karaoke highlights, pulsing emphasis, and entrance/exit animations to increase readability and watch-through. These subtle motion cues can lift engagement on short-form platforms."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/08.avif",
        title: "Robust noise handling",
        description: "Capsai’s preprocessing reduces background noise and normalizes levels to improve transcription accuracy on interviews, user-generated clips, and field recordings."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/07.avif",
        title: "Translation & localization",
        description: "Auto-translate captions and also localize metadata (title, description, alt text) to target regional search queries. Special handling for romanized Hinglish makes search-friendly captions that match how people actually type queries."
    }
];

const seoContentSections = [
    {
        title: "Why Capsai",
        intro: "Video discovery and engagement increasingly depend on the text that surrounds and lives inside your videos. Captions are no longer just an accessibility checkbox - they’re a growth tool. Capsai helps you capture search traffic, improve watch-through rates, and scale content production by turning spoken audio into usable, SEO-friendly text and platform-ready media.",
        contentPoints: [
            "What you get instantly: Time-coded SRT/VTT/TXT exports for platform uploads and SEO-friendly transcripts.",
            "Burned -in MP4 exports sized for Instagram Reels, TikTok and YouTube Shorts.",
            "Fast, editable transcripts with speaker labels and timing controls.",
            "Brand Kit for reusable fonts, colors and template presets.",
            "Support for Hindi, Hinglish & 30+ more languages"
        ],
        image: "/assets/subtitle-image/why-caps/WhyCapsai.avif",
        orientation: "image-left"
    },
    {
        title: "Who should use Capsai",
        intro: "YouTube Creators - Rank for search queries by adding indexable transcripts. Upload SRT to speed up YouTube subtitle publishing and create translated captions to expand global reach.",
        contentPoints: [
            "Social Marketers - Produce captioned Reels and TikToks fast. Burn captions into MP4 for platforms that don’t accept sidecar files.",
            "Podcasters & Editors - Generate transcripts for show notes, repurpose content into articles, and create short clips for social with time-synced captions.",
            "Educators & Trainers - Build searchable training archives, create SDH (subtitles for the deaf and hard-of-hearing), and increase comprehension through readable caption styling.",
            "Product Teams & Enterprise - Automate bulk processing and integrate with content workflows via API; maintain brand consistency with shared Brand Kits."
        ],
        image: "/assets/subtitle-image/why-caps/WhoshoulduseCapsai.avif",
        orientation: "image-right"
    },
    {
        title: "Languages & localization",
        intro: "Capsai emphasises Indian languages alongside global coverage. Generate subtitles in Devanagari Hindi or romanised Hinglish to match user search patterns and natural social consumption. For localisation projects",
        contentPoints: [
            "Capsai support: Hindi (Devanagari) generation and translation",
            "Add VideoObject schema: Mark up your videos with structured data including the transcript/caption information. Google’s robots will recognize and use your caption content.",
        ],
        outro: "Localisation isn’t just translating the words - it’s translating intent. That’s why Capsai also helps localise titles, descriptions, and alt text so your content truly matches regional search behaviour.",
        image: "/assets/subtitle-image/why-caps/Languages&localization.avif",
        orientation: "image-left"
    }
];

const stylingFeatures = [
    {
        icon: "/assets/subtitle-generator99-image/styles/01.avif",
        title: "1. SEO & discoverability",
        description: "Transcripts supply search engines with crawlable content. Hosting a full transcript beneath your embedded video and including caption metadata in VideoObject schema gives search engines the textual context they need to rank your videos for long-tail and conversational queries."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/02.avif",
        title: "2. Engagement & retention",
        description: "Most mobile users watch videos muted. Well-designed captions keep viewers engaged and improve completion rates. Animation options increase readability and can encourage shares and rewatches on short-form platforms."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/03.avif",
        title: "3. Localization & reach",
        description: "Supporting Devanagari Hindi and romanized Hinglish allows creators to reach India’s massive audience with captions that reflect natural speech and search behavior. Localizing metadata and captions helps content rank in regional searches and expands your audience."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/04.avif",
        title: "4. Efficiency & scale",
        description: "Teams save hours every week by automating transcription and reusing templates. Editors can quickly correct names or jargon and export multiple versions for different platforms without redoing timing work."
    }
];

const additionalFeatures = [
    {
        title: "Highly-accurate subtitles with minimal edits",
        description: [
            "Capsai's Automatic Subtitles Generator offer industry-leading accuracy while streamlining the subtitle creation process for individuals and teams - whether for single social media videos or entire content libraries. Simply upload your video or audio file to generate word-by-word subtitles and a fully editable transcript in seconds, with export options like SRT for easy use on other platforms. Save hours each week by eliminating manual transcription while ensuring your videos are engaging, accessible, and Use AI-powered subtitles for training material, diverse content needs social media, YouTube, or educational content, enhancing efficiency without the need for time-consuming edits."
        ],
        image: "/assets/subtitle-image/accurate/Highly-accuratesubtitleswithminimaledits.avif",
        buttonText: "Generate Subtitles"
    },
    {
        title: "Make videos more engaging, memorable, and easy to understand",
        description: [
            "Subtitles enhance clarity, boost retention, and keep viewers engaged, making your content more effective on any platform. They're especially valuable for product demos, tutorials, and instructional videos, where reading along helps viewers better understand technical terms and step-by-step instructions. This is particularly useful on platforms like YouTube, where built-in captions are often unreliable.",
            "By adding an extra layer of context, subtitles improve comprehension and help maintain audience focus, leading to longer watch times and better information retention. For creators producing in-depth explainers, Capsai's auto-subtitles provide an easy way to transform passive watching into active learning without any prior editing experience."
        ],
        image: "/assets/subtitle-image/accurate/Makevideosmoreengaging,memorable,andeasytounderstand.avif",
        buttonText: "Generate Subtitles"
    },
    {
        title: "Customize every detail to match your brand",
        description: [
            "Capsai's AI subtitles offer near-limitless one-click customizations, allowing you to adapt captions to a specific brand aesthetic or tailor them for different target audiences. Start with over 100 preset styles or create your own, customizing colors, sizes, drop shadows, borders, and backgrounds. You can even apply different styles for multiple speakers.",
            "Choose from hundreds of fonts (or upload your own), adjust opacity, and apply transitions, automatic emojis, or animated effects like word-by-word highlights to emphasize key terms within sentences. Enjoy full control over even the smallest details, such as line height, subtitle padding, and subtitle line duration. For streamlined cross-team collaboration, add a Brand Kit to store your preferred colors and fonts in one place, perfect for in-house creative teams or global freelancers."
        ],
        image: "/assets/subtitle-image/accurate/Customizeeverydetailtomatchyourbrand.avif",
        buttonText: "Generate Subtitles"
    },
    {
        title: "Scale content globally without high costs",
        description: [
            "Grow your online community and reach new audiences with in 100+ languages, including Spanish, Chinese, French, and Hindi. With just a few clicks, Capsai's online video editing software translates your subtitles and updates your video in seconds.",
            "Skip the cost of expensive translation services and use an AI Subtitle Generator to connect with native speakers worldwide — perfect for translating webinars, ads, podcasts, and e-learning content."
        ],
        image: "/assets/subtitle-image/accurate/Multilingual&HinglishSupport.avif",
        buttonText: "Generate Subtitles"
    }
];

export default function page() {

    const faqData = [
        {
            question: "Can I generate subtitles automatically without manual typing?",
            answer:
                "Yes. Capsai’s auto subtitle generator automatically converts speech into accurate subtitles in seconds. You don’t need to manually type subtitles - simply upload your video and the subtitles are generated instantly with proper timing.",
        },
        {
            question: "How do subtitles improve video watch time?",
            answer:
                "Subtitles help viewers understand content even when watching on mute. When subtitles are clear and readable, viewers stay longer, which improves watch time and overall engagement. Adding subtitles can significantly increase retention on platforms like YouTube, Instagram, and TikTok.",
        },
        {
            question: "Can I customize subtitle styles and fonts?",
            answer:
                "Absolutely. You can edit subtitle fonts, colors, background boxes, line spacing, and animations. Capsai allows you to create branded subtitle templates so every video has consistent subtitle styling across platforms.",
        },
        {
            question: "Does the auto subtitle generator support short-form videos?",
            answer:
                "Yes. Capsai is optimized for short-form content like Instagram Reels, YouTube Shorts, and TikTok. You can generate subtitles and export burned-in subtitle MP4 files sized specifically for vertical video formats.",
        },
        {
            question: "Can I use generated subtitles for blog SEO?",
            answer:
                "Yes. You can export subtitle transcripts as TXT files and publish them below your embedded video. These subtitle transcripts add keyword-rich text to your page, helping search engines understand your video content and improve SEO rankings.",
        },
        {
            question: "Can I import an existing subtitle file into Capsai?",
            answer:
                "Yes - upload SRT or VTT files to Capsai to edit timings, style subtitles, and export updated subtitle files. Importing existing subtitles saves time when you only need to restyle or re-sync captions.",
        },
        {
            question: "How do I choose between SRT and VTT for subtitles?",
            answer:
                "Use SRT for broad platform compatibility (YouTube, many players) and VTT when you need styling cues or captions with additional metadata. Both formats are supported for subtitle export in Capsai.",
        },
        {
            question: "Can Capsai detect multiple speakers in subtitles?",
            answer:
                "Yes - Capsai can auto-detect multiple speakers and add speaker labels in subtitles. You can also manually adjust speaker names in the subtitle editor for clearer, multi-voice transcripts.",
        },
        {
            question: "Do translated subtitles preserve timing and reading speed?",
            answer:
                "Capsai maintains subtitle timing and adjusts line breaks for natural reading speed when translating. You can fine-tune timestamps and line lengths in the editor to ensure translated subtitles remain readable.",
        },
        {
            question: "Can I bulk-generate subtitles for an entire playlist or course?",
            answer:
                "Yes - Capsai supports batch subtitle generation so you can upload multiple files and generate subtitles across episodes or lessons in one job, saving time for series and course creators.",
        },
        {
            question: "How do I make subtitles SEO-friendly?",
            answer:
                "Host the full subtitle transcript on the page, include the transcript in your VideoObject schema, and use descriptive filenames. These steps help search engines index your subtitle text and improve discoverability.",
        },
        {
            question: "Can I customize subtitle placement and safe area for mobile?",
            answer:
                "Yes — Capsai lets you choose subtitle placement, margins, and safe-area settings so burned-in subtitles render correctly on mobile screens and avoid overlapping UI elements.",
        },
        {
            question: "Are subtitle exports compatible with captioning standards (SDH)?",
            answer:
                "Yes - you can create subtitles that meet SDH (subtitles for the deaf and hard-of-hearing) requirements by including speaker labels, non-speech cues (e.g., [music], [laughter]), and accurate timestamps in your subtitle files.",
        },
        {
            question: "How secure are my subtitle files and transcripts?",
            answer:
                "Capsai processes subtitle generation securely in the cloud with project-level controls and deletion options. You can remove subtitle files or entire projects at any time to manage privacy and storage.",
        },
        {
            question: "Can I preview burned-in subtitles before export?",
            answer:
                "Yes - preview the styled, burned-in subtitles in Capsai’s editor (desktop and mobile views) before exporting MP4s. This ensures subtitle appearance, timing, and placement are perfect for each target platform.",
        },
    ];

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
        <div className="w-full bg-white min-h-screen font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">

                    {/* Left Content - Text */}
                    <div className="w-full md:w-1/2 flex flex-col items-start text-left gap-6 md:gap-10">
                        <h1
                            style={{ fontFamily: "Anton, sans-serif" }}
                            className="text-4xl md:text-6xl text-gra leading-tight font-anton">
                            Auto-Subtitle <br className="hidden md:block" />
                            Generator - Free
                        </h1>

                        <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                            Generate subtitles and captions in seconds. Customize however you want.
                        </p>

                        <Link href="/workspace" className="inline-block">
                            <button className="bg-black text-white px-14 py-3 md:py-6 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                Generate Subtitles
                            </button>
                        </Link>
                    </div>

                    {/* Right Content - Image */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden">
                            {/* Placeholder for the image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                <Image
                                    src="/assets/subtitle-image/HowtoAddCaptionstoYouTubeShortsUsingMobileApps.avif"
                                    alt="Auto Subtitles Generator"
                                    fill
                                    className=" object-center"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Key Benefits Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2
                    className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    Key Benefits
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                    {benefits.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-100 p-4 rounded-2xl"
                        >
                            <div className="pb-4">
                                <Image
                                    src={item.icon}
                                    alt={item.title}
                                    width={40}
                                    height={40}
                                />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="/workspace" className="inline-block">
                        <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                            Generate Subtitles
                        </button>
                    </Link>
                </div>
            </div>

            {/* SEO & Content Repurposing Sections */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 space-y-24">
                {seoContentSections.map((section, index) => (
                    <div key={index} className={`flex flex-col md:flex-row items-center gap-12 md:gap-12 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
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
                        <div className="w-full md:w-1/2 text-left space-y-6 md:space-y-8">
                            <h2
                                className="text-4xl md:text-5xl text-gray-900 mb-6"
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
                                <Link href="/workspace" className="inline-block">
                                    <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                        Generate Subtitles
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Styling that Converts Section */}
            <div className="px-4 sm:px-6 lg:px-8 py-16 mb-20 bg-[#FAFAFA]">
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl md:text-5xl text-gray-900 mb-6"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Benefits - Why captions matter for you growth
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 max-w-6xl mx-auto">
                    {stylingFeatures.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-start text-left"
                        >
                            <div className="pb-4">
                                <Image
                                    src={item.icon}
                                    alt={item.title}
                                    width={40}
                                    height={40}
                                />
                            </div>
                            <h3
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-lg mb-3 text-gray-900">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Additional Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 space-y-24">
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl md:text-5xl text-gray-900 mb-6"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        99% accurate subtitle in one click
                    </h2>
                </div>
                {additionalFeatures.map((feature, index) => (
                    <div key={index} className={`flex flex-col md:flex-row items-center gap-12 md:gap-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        {/* Image Side */}
                        <div className="w-full md:w-1/2 relative">
                            <div className="relative w-full aspect-square rounded-3xl overflow-hidden text-white/20">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="w-full md:w-1/2 text-left space-y-6">
                            <h2
                                className="text-3xl md:text-5xl text-gray-900 leading-tight"
                                style={{ fontFamily: "Anton, sans-serif" }}
                            >
                                {feature.title}
                            </h2>

                            <div className="space-y-4">
                                {feature.description.map((desc, idx) => (
                                    <p key={idx} className="text-gray-600 leading-relaxed text-sm md:text-base">
                                        {desc}
                                    </p>
                                ))}
                            </div>

                            <div className="pt-4">
                                <Link href="/workspace" className="inline-block">
                                    <button className="bg-black text-white px-10 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                        {feature.buttonText}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Testimonial */}
            <div className="-mt-14 sm:-mt-0">
                <TestimonialSubtitle />
            </div>

            {/* All in one localization */}
            <div className="w-full py-10 md:py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

                        {/* LEFT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-start">
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                <Image
                                    src="/assets/subtitle-image/SEO&Discoverability.avif"
                                    alt="Localization UI"
                                    width={600}
                                    height={600}
                                    className="rounded-2xl object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="text-center lg:text-left">
                            <h1
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-3xl sm:text-4xl lg:text-5xl text-black leading-tight mt-14 sm:mt-0">
                                All-in-One Localization for <br />
                                Global Reach
                            </h1>

                            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                Capsai’s Translation Studio gives creators and teams everything they need
                                for powerful subtitle localization—all in one easy-to-use online platform.
                                Built directly in the browser, the tool makes professional subtitle
                                translation simple, fast, and accessible to users of all skill levels.
                            </p>

                            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                With subtitle translations available in 100+ languages, Capsai helps you
                                expand your content to new audiences worldwide. Whether you’re creating
                                multilingual YouTube videos, localizing online courses, or adapting
                                marketing campaigns for international markets, accurate subtitle
                                translation ensures your message stays clear and culturally relevant.
                            </p>

                            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                Capsai preserves context, tone, and meaning when generating translated
                                subtitles, so your content feels natural in every language. You can edit
                                subtitles instantly, adjust timing, and export subtitle files in formats
                                like SRT, VTT, or TXT—ready for publishing across platforms.
                            </p>

                            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                Subtitles are essential for global discoverability. Translated subtitles
                                improve accessibility, increase watch time, and help search engines
                                understand your content in multiple languages. By adding multilingual
                                subtitles, you make your videos easier to find, easier to understand, and
                                easier to share.
                            </p>

                            {/* BUTTON */}
                            <div className="mt-6">
                                <Link href="/workspace" className="bg-black text-white px-12 py-3 rounded-full font-medium hover:opacity-90 transition">
                                    Generate Subtitles
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Faq section */}
            <div>
                <FAQSection />
            </div>

            {/* Ready to Get Started Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 mb-20">

                {/* CTA section */}
                <div className="relative mt-8">
                    <CTAfooter />
                </div>

            </div>

            {/* Footer */}
            <Footer />

        </div>
    )
}