import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), {
    ssr: false,
});
const FAQSection5 = dynamic(() => import("@/components/home/FAQSection5"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const TestimonialVideo = dynamic(() => import("@/components/home/Testimonial-Video"), {
    ssr: false,
});

const seoContentSections = [
    {
        title: "Reach a Global Audience on Every Platform",
        intro: "Use Capsai’s AI-powered subtitle generator to automatically create subtitles in 100+ languages. Instantly translate subtitles, export SRT or VTT files, and publish your videos across YouTube, Instagram, LinkedIn, TikTok, and other social platforms.",
        contentPoints: [
            "With multilingual subtitles, your content becomes accessible to viewers worldwide - without extra editing work. Capsai handles subtitle timing, subtitle translation, and subtitle export in one seamless workflow, so you can focus on creating while your subtitles help you reach new audiences.",
            "Make every video searchable, accessible, and globally ready with accurate, professionally formatted subtitles - all generated online in minutes."
        ],
        image: "/assets/ai-subtitle-image/creator/ReachaGlobalAudienceonEveryPlatform.avif",
        orientation: "image-left"
    },
    {
        title: "Boost Engagement and Viewer Retention",
        intro: "Adding accurate subtitles keeps viewers watching longer - especially on mute-first social feeds. With Capsai’s auto subtitle generator, you can generate subtitles instantly and keep your audience engaged from the first second to the last.",
        contentPoints: [
            "Customize your subtitles with branded fonts, colors, positioning, and on-screen subtitle animations to make your content more dynamic and easier to follow. Well-designed subtitles not only improve clarity but also increase watch time and viewer retention.",
            "With a single click, burn subtitles directly into your video file or export subtitle files for platform uploads. Highlight key moments with styled subtitles, reinforce your message with clear caption text, and improve click-through rates across YouTube, Instagram, TikTok, and other social platforms.",
            "Smart subtitles don’t just improve accessibility - they drive engagement, boost retention, and help your videos perform better everywhere."
        ],
        image: "/assets/ai-subtitle-image/creator/BoostEngagementandViewerRetention.avif",
        orientation: "image-right"
    },
    {
        title: "Make Your Video Content Searchable",
        intro: "Turn spoken audio into SEO-friendly text with Capsai’s automatic subtitle generator. When you add subtitles, search engines can index every spoken word - so your videos show up in more searches and attract more organic viewers. Export clean transcripts for blog posts or video descriptions, include the transcript in your page’s VideoObject schema, or burn subtitles directly into MP4s for social platforms.",
        contentPoints: [
            "Use translated subtitles to unlock regional search traffic, and keep subtitle formatting consistent with reusable templates. With accurate subtitles and indexed transcripts, your videos become discoverable content assets that drive long-term traffic.",
            "Automatically convert speech to searchable text with Capsai’s subtitle generator. Export SRT/VTT or clean transcripts, add them to your page and VideoObject schema, or burn subtitles into MP4s — all to help your videos rank in more search results and bring steady, organic traffic."
        ],
        outro: "Localisation isn’t just translating the words - it’s translating intent. That’s why Capsai also helps localise titles, descriptions, and alt text so your content truly matches regional search behaviour.",
        image: "/assets/ai-subtitle-image/creator/MakeYourVideoContentSearchable.avif",
        orientation: "image-left"
    }
];

const benefits = [
    {
        icon: "/assets/ai-subtitle-image/feature/01.avif",
        title: "Intelligent CPS Management",
        description: "Control Characters Per Second (CPS) to ensure your subtitles are easy to read and perfectly paced. Capsai automatically optimizes subtitle length and timing so viewers have enough time to comfortably read every subtitle without feeling rushed."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/02.avif",
        title: "Edit Subtitle Start Time",
        description: "Set precise subtitle starting timestamps to control exactly when subtitles appear. Adjust subtitle timing manually or fine-tune timecodes to sync subtitles perfectly with speech."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/03.avif",
        title: "Multiple Subtitle Export Formats",
        description: "Download your subtitles in industry-standard formats including SRT, VTT, STL, and TXT. Capsai also supports export formats compatible with Final Cut Pro, Premiere, Avid, and other professional editing tools."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/04.avif",
        title: "Subtitle Sharing & Collaboration",
        description: "Share subtitle files with your team in view-only or edit mode. Collaborate on subtitle edits, review subtitle timing, and manage subtitle projects together in one centralized workspace."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/05.avif",
        title: "Visual Timeline & Soundwave Editor",
        description: "Edit subtitles in real time using a visual timeline and audio waveform. See exactly where subtitles align with speech and quickly adjust subtitle positioning for frame-accurate synchronization."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/06.avif",
        title: "Team Workspaces for Subtitle Projects",
        description: "Create dedicated workspaces to organize subtitle files and collaborate efficiently. Manage subtitle templates, track revisions, and streamline subtitle workflows across your team."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/07.avif",
        title: "Video Integrations & Subtitle APIs",
        description: "Integrate Capsai with your video platforms and tools. Automate subtitle generation using API access and connect subtitle workflows directly to your content pipeline."
    },
    {
        icon: "/assets/ai-subtitle-image/feature/08.avif",
        title: "Multilingual Subtitle Translator",
        description: "Translate subtitle files into 100+ languages instantly. Maintain subtitle timing and formatting while expanding your content reach with accurate multilingual subtitles."
    }
];

export const metadata = {
    title: "AI Video Subtitle Generator – Free Export",
    description:
        "Create subtitles in seconds using AI, brand-kit styling, and support for more than 30+ languages. Start free and reach wider audiences.",
    keywords: [
        "video subtitle generator",
        "auto subtitle generator",
        "free subtitle generator",
        "AI subtitle generator",
        "subtitle generator online",
        "video caption generator",
        "auto caption generator",
        "subtitle editor online",
        "SRT VTT exporter",
        "burned-in captions",
        "subtitle translation",
        "multilingual subtitles",
        "Hindi subtitles",
        "Hinglish subtitles",
        "romanized Hinglish subtitles",
        "subtitle templates",
        "subtitle styling",
        "subtitle timing editor",
        "batch subtitle processings"
    ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/video-subtitle-generator",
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
        title: "AI Video Subtitle Generator – Free Export | CapsAI",
        description:
            "Create accurate, styled subtitles for your videos automatically. Supports 100+ languages. Export SRT, VTT or burned-in captions.",
        type: "website",
        url: "/video-subtitle-generator",
        siteName: "CapsAI",
        locale: "en_US",
        images: [
            {
                url: "/assets/ai-subtitle-image/hero/autosubtitlegenerator.avif",
                width: 1200,
                height: 630,
                alt: "CapsAI Video Subtitle Generator",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Video Subtitle Generator – Free Export | CapsAI",
        description:
            "Generate 99.9% accurate subtitles for videos. Fast, accurate AI caption tool.",
        images: ["/assets/ai-subtitle-image/hero/autosubtitlegenerator.avif"],
    },
};

export default function VideoSubtitleGeneratorPage() {

    const faqData = [
        {
            question: "What are subtitles?",
            answer: "Subtitles are text originating from a dialog or commentary transcript or screenplay in movies, TV shows, video games, and the like, generally shown at the bottom of the screen, but may also be at the top of the screen if the text at the bottom of the screen is already present."
        },
        {
            question: "How can I generate subtitles for my videos?",
            answer: "By using CapsAI's automatic subtitle generator you will be able to generate subtitles in 120+ languages. Just upload or add a link to your video and our subtitling software will extract the speech from your video file and convert it into subtitles with 85% accuracy."
        },
        {
            question: "Is CapsAI’s Subtitle Generator free to use?",
            answer: "CapsAI offers both free trials and paid plans. You can test the subtitle generator for free and upgrade for more features or longer videos."
        },
        {
            question: "Can I edit subtitles after they’re generated?",
            answer: "Yes! CapsAI includes an easy-to-use online subtitle editor that lets you adjust timing, text, and formatting before exporting your final subtitles."
        },
        {
            question: "How accurate are AI-generated subtitles?",
            answer: "The automatic subtitles are up to 85-95% accurate. For professional results, you can choose human-made subtitles with up to 99% accuracy."
        },
        {
            question: "Why should I use subtitles on my videos?",
            answer: "Adding subtitles improves video accessibility, boosts engagement, increases watch time, and helps your content reach global audiences."
        },
        {
            question: "Is it safe to upload my videos to CapsAI?",
            answer: "Yes, all video and audio files are securely stored and processed using industry-standard encryption and data privacy practices."
        },
        {
            question: "What file formats can I export subtitles in?",
            answer: "You can export subtitles in industry-standard formats such as SRT, VTT, STL, and TXT. These formats work across YouTube, Vimeo, players, and most video editors."
        },
        {
            question: "What’s the difference between SRT and VTT subtitles?",
            answer: "SRT is a simple subtitle format widely supported by platforms; VTT (WebVTT) adds styling and metadata (positioning, cues) useful for web players and advanced caption styling."
        },
        {
            question: "Can I burn subtitles into my video or keep them as sidecar files?",
            answer: "Yes - Capsai lets you either burn subtitles (hardcode into an MP4) or export sidecar subtitle files (SRT/VTT) so you can choose the workflow that fits each platform."
        },
        {
            question: "Do subtitles support speaker labels and non-speech cues?",
            answer: "Absolutely - you can include speaker names, [music], [laughter], and other SDH cues so subtitles are accessible and compliant for Deaf and hard-of-hearing viewers."
        },
        {
            question: "Will translated subtitles preserve timing and readability?",
            answer: "Yes - when translating subtitles Capsai maintains timestamps and adjusts line breaks so translated subtitles remain readable and appear at a natural pace."
        },
        {
            question: "How do I fix subtitle timing or out-of-sync captions?",
            answer: "Use global time shift to offset all subtitles or edit individual line timestamps in the waveform editor to sync captions precisely with speech."
        },
        {
            question: "What is CPS (characters per second) and why does it matter for subtitles?",
            answer: "CPS measures reading speed; Capsai helps optimize CPS so subtitles aren’t too long for viewers to read, improving comprehension and watch time."
        },
        {
            question: "Can I change subtitle font, size and color?",
            answer: "Yes - customize subtitle font, size, color, background box, outline, and drop shadow to match your brand and improve readability on different platforms."
        },
        {
            question: "Are subtitles searchable by search engines?",
            answer: "Yes - when you host the transcript/subtitles on your page and include it in VideoObject schema, search engines can index spoken content for better discoverability."
        },
        {
            question: "Can I generate subtitles from a YouTube or TikTok link?",
            answer: "Yes — paste a public YouTube, TikTok, or Vimeo link and Capsai will fetch the audio, transcribe it, and create time-coded subtitles automatically."
        },
        {
            question: "How accurate are AI-generated subtitles for different accents?",
            answer: "Accuracy varies by audio quality and accent, but Capsai’s models are tuned to handle diverse accents; you can quickly edit any remaining subtitle errors in the editor."
        },
        {
            question: "Do subtitles work for podcasts and long-form audio?",
            answer: "Yes - export subtitle transcripts as TXT for episode show-notes or publish full transcripts beneath embedded audio to improve SEO and accessibility."
        },
        {
            question: "Can I batch-generate subtitles for multiple videos at once?",
            answer: "Yes - Capsai supports batch subtitle generation so teams can process series, playlists, and course modules in a single workflow."
        },
        {
            question: "Are subtitle exports compatible with professional editors like Premiere or Final Cut?",
            answer: "Yes - Capsai exports subtitle formats (SRT, STL, etc.) compatible with Premiere Pro, Final Cut Pro, Avid, and other NLEs for post-production workflows."
        },
        {
            question: "What’s the difference between closed captions and subtitles?",
            answer: "Subtitles display spoken dialogue; closed captions (CC/SDH) include non-speech cues and can be turned on/off, improving accessibility and legal compliance."
        },
        {
            question: "Can I translate subtitles into regional dialects like Hinglish?",
            answer: "Yes - Capsai supports romanized and regional subtitle outputs (e.g., Hinglish) so captions match how local audiences search and read."
        },
        {
            question: "How do I add subtitles to an HTML5 video player?",
            answer: "Upload the SRT/VTT file and add a <track kind=\"subtitles\" src=\"file.vtt\" srclang=\"en\" label=\"English\"> element to your HTML5 <video> tag."
        },
        {
            question: "Can I preview burned-in subtitles for different devices?",
            answer: "Yes - preview modes for desktop and mobile let you check subtitle size, placement, and safe areas before exporting the final file."
        },
        {
            question: "How do I create SDH-compliant subtitles?",
            answer: "Include speaker labels, non-speech cues, accurate timestamps, and proper punctuation in your subtitle files to meet SDH (subtitles for deaf and hard-of-hearing) requirements."
        },
        {
            question: "Are subtitle files stored securely?",
            answer: "Yes - subtitle files and transcripts are processed securely with standard encryption and project controls; you can delete projects and files at any time."
        },
        {
            question: "Can I use subtitles to improve YouTube SEO?",
            answer: "Yes - upload SRT to YouTube or publish the transcript beneath your video and add VideoObject schema so subtitles help your video rank for long-tail queries."
        },
        {
            question: "Can Capsai auto-detect multiple languages in a single video for subtitles?",
            answer: "Capsai can detect and transcribe multiple spoken languages; you can then generate and export separate subtitle files for each detected language."
        },
        {
            question: "Do subtitles support RTL (right-to-left) languages like Arabic?",
            answer: "Yes - Capsai supports RTL subtitle formats and ensures proper rendering and line breaks for languages like Arabic and Hebrew."
        },
        {
            question: "How do I handle profanity and sensitive words in subtitles?",
            answer: "Use the editor’s find-and-replace or the profanity filter to mask, remove, or replace words across your subtitle file before export."
        },
        {
            question: "Can I restrict who can edit or download subtitle files?",
            answer: "Yes - team and workspace permissions let you set view-only or edit access so subtitle files are controlled and audited by your team."
        },
        {
            question: "Are subtitles included when I download a burned-in MP4?",
            answer: "Burned-in MP4 contains the subtitle pixels rendered into the video; sidecar downloads (SRT/VTT) are separate files you can also download."
        },
        {
            question: "How can I optimize subtitles for mobile viewers?",
            answer: "Use shorter subtitle lines, larger fonts, careful placement above UI elements, and test in mobile preview to ensure readability in small screens."
        },
        {
            question: "Can I export timestamps-only subtitle files for chapter markers?",
            answer: "Yes - export subtitle or transcript files with timestamps that can be repurposed as chapter markers or clickable timestamps in video players."
        },
        {
            question: "Is there an API to automate subtitle creation in my workflow?",
            answer: "Yes - Capsai offers API endpoints to upload media, request subtitle generation, and retrieve SRT/VTT files so you can automate bulk subtitle workflows."
        },
        {
            question: "What should I do if my subtitles contain repeated words or AI errors?",
            answer: "Use the in-editor search, waveform alignment, and quick edit tools to remove repetitions, correct errors, and re-run a targeted pass for improved subtitle accuracy."
        }
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "CapsAI Video Subtitle Generator",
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
        <div className="min-h-screen bg-white font-sans text-gray-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* Main Container */}
            <div className=" px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col items-center text-center">

                {/* Heading */}
                <h1
                    className="text-4xl md:text-6xl mb-6 tracking-tight text-gray-900"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    Auto Subtitle Generator
                </h1>

                {/* Subheading */}
                <p className="text-lg text-gray-600 max-w-2xl mb-8 leading-relaxed">
                    Create subtitles in seconds using AI, brand-kit styling, and support for more than 30+ languages. Start free and reach wider audiences.
                </p>

                <div className="w-full h-[40vh] sm:h-full max-w-4xl relative aspect-video overflow-hidden hidden sm:block">
                    <div className="absolute inset-0 flex h-[40vh] sm:h-full flex-col items-center justify-center">
                        <Link href="/upload-video" className="relative w-full h-full">
                            <Image
                                src="/assets/ai-subtitle-image/hero/autosubtitlegenerator.avif"
                                alt="Video Subtitle Generator Interface"
                                fill
                                className="object-contain"
                            />
                        </Link>
                    </div>
                </div>
                <div className="w-full h-[40vh] max-w-6xl relative overflow-hidden mx-auto rounded-2xl sm:hidden block">
                    <div className="absolute inset-0 flex flex-col h-[40vh] items-center justify-center">
                        <Link href="/upload-video" className="relative w-full h-full">
                            <Image
                                src="/assets/ai-subtitle-image/hero/AutoSubtitleGenerator-m.avif"
                                alt="Video Subtitle Generator Interface"
                                fill
                                className="object-contain hover:scale-105 transition-transform duration-500"
                            />
                        </Link>
                    </div>
                </div>

                {/* Feature Highlights Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mx-auto">

                    {/* Rating (Stars) */}
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative w-32 h-6 md:w-40 md:h-14">
                            <Image
                                src="/assets/ai-subtitle-image/hero/star.png"
                                alt="5 Star Rating"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <p className="font-medium text-slate-600 text-[16px]">Rated 4.9 out of 5 stars</p>
                    </div>

                    {/* Free to Start */}
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative w-24 h-12 md:w-32 md:h-14">
                            <Image
                                src="/assets/ai-subtitle-image/hero/Freetostart.avif"
                                alt="Free to start icon"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <p className="font-medium text-slate-600 text-[16px]">Free to start</p>
                    </div>

                    {/* Languages */}
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative w-32 h-10 md:w-52 md:h-16">
                            <Image
                                src="/assets/ai-subtitle-image/hero/30+language.avif"
                                alt="30+ Languages icon"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <p className="font-medium text-slate-600 text-[16px]">30+ languages</p>
                    </div>

                </div>

                {/* How It Works Section */}
                <div className="w-full max-w-7xl mx-auto mt-24 md:mt-32">
                    <h2
                        className="text-3xl md:text-5xl mb-8 text-center"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        How to auto generate subtitles in 3 steps
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 text-left">
                        {/* Step 1 */}
                        <div className="flex flex-col">
                            <div className="p-2 mb-6 aspect-square relative flex items-center justify-center">
                                <div className="relative w-full h-full overflow-hidden">
                                    <Image
                                        src="/assets/ai-subtitle-image/steps/Step1.UploadYourVideo.avif"
                                        alt="Upload Video Interface"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">Step 1. Upload Your Video</h3>
                            <p className="text-gray-600 text-[16px] leading-relaxed">
                                Upload your video file in seconds – Capsai supports MP4, MOV, AVI, MKV, and 60+ other formats. You can also paste a YouTube, Vimeo, or TikTok link to start instantly. Once uploaded, our AI subtitle generator begins processing your video and preparing accurate, time-coded subtitles automatically.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col">
                            <div className="p-2 mb-6 aspect-square relative flex items-center justify-center">
                                <div className="relative w-full h-full overflow-hidden">
                                    <Image
                                        src="/assets/ai-subtitle-image/steps/Step2.SelecttheLanguage.avif"
                                        alt="Select Language Interface"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">Step 2. Select the Language</h3>
                            <p className="text-gray-600 text-[16px] leading-relaxed">
                                Choose your source language and let Capsai generate perfectly synced subtitles in seconds. You can also translate subtitles into 100+ languages to expand your reach globally. Every subtitle is precisely timed and structured for natural reading flow.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col">
                            <div className="p-2 mb-6 aspect-square relative flex items-center justify-center">
                                <div className="relative w-full h-full overflow-hidden">
                                    <Image
                                        src="/assets/ai-subtitle-image/steps/Step3.Edit,Style&Export.avif"
                                        alt="Edit and Export Interface"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">Step 3. Edit, Style & Export</h3>
                            <p className="text-gray-600 text-[16px] leading-relaxed">
                                Fine-tune subtitle text, adjust subtitle timing on the waveform, and customize subtitle fonts, colors, positioning, and animations. When you're ready, export subtitle files in SRT, VTT, or STL format – or burn subtitles directly into your video for social platforms.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Content section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-32 mb-20 md:mb-0 space-y-24">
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
                                    className="text-3xl text-gray-900 mb-2"
                                    style={{ fontFamily: "Anton, sans-serif" }}
                                >
                                    {section.title}
                                </h2>

                                {section.intro && (
                                    <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                        {section.intro}
                                    </p>
                                )}
                                <div className="space-y-4">
                                    {section.contentPoints.map((point, idx) => (
                                        <p key={idx} className="text-gray-700 text-sm md:text-base leading-relaxed">
                                            {point}
                                        </p>
                                    ))}
                                </div>
                                <div className="">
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

                {/* Feature section */}
                <div className="px-4 sm:px-6 lg:px-8 max-w-8xl w-full">
                    <h2
                        className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Other subtitling features
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        {benefits.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white p-4 rounded-2xl"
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
                            <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                Generate Subtitles
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Ai subtitle editor */}
                <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-32">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">

                        {/* Left Content - Text */}
                        <div className="w-full md:w-1/2 flex flex-col items-start text-left gap-6 md:gap-10">
                            <h1
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-4xl md:text-5xl text-gray-900 font-anton">
                                AI Online Subtitle Editor
                            </h1>

                            <p className="text-[16px] text-gray-600 max-w-lg leading-relaxed">
                                Our user-friendlysubtitle editor let you edit your subtitles and make them match your audience in minutes.
                            </p>

                            <Link href="/workspace" className="inline-block">
                                <button className="bg-black text-white px-14 py-3 md:py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                    Generate Subtitles
                                </button>
                            </Link>
                        </div>

                        {/* Right Content - Image */}
                        <div className="w-full md:w-1/2 relative">
                            <div className="relative w-full h-[40vh] sm:h-full aspect-video md:aspect-square rounded-3xl overflow-hidden">
                                {/* Placeholder for the image */}
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                    <Image
                                        src="/assets/ai-subtitle-image/AIOnlineSubtitleEditor.avif"
                                        alt="Auto Subtitles Generator"
                                        fill
                                        className=" object-contain"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Testimonial */}
                <TestimonialVideo />

                {/* The benefits of capsai */}
                <div className="w-full py-10 md:py-16">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

                            {/* LEFT IMAGE */}
                            <div className="w-full flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-md lg:max-w-lg">
                                    <Image
                                        src="/assets/ai-subtitle-image/TheBenefitsofUsingCapsaiforSubtitleCreation.avif"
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
                                    className="text-3xl sm:text-4xl text-black leading-tight mt-14 sm:mt-0">
                                    The Benefits of Using Capsai for Subtitle Creation
                                </h1>

                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Using AI for subtitle generation with Capsai makes adding subtitles faster, easier, and more efficient than ever. Instead of spending hours manually typing and syncing subtitles, Capsai’s auto subtitle generator handles the heavy lifting in minutes. Your subtitles are generated automatically with accurate timing, meaning you only need minimal subtitle editing before publishing
                                </p>

                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Capsai delivers highly accurate subtitles that require fewer corrections, saving you valuable production time. Whether you're creating subtitles for YouTube, Instagram Reels, online courses, or marketing videos, Capsai ensures your subtitle workflow stays smooth and scalable.
                                </p>

                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    With built-in subtitle translation in over 100 languages, you can instantly convert your subtitles into multilingual subtitle files. Translating subtitles is just a few clicks away, helping you reach a global audience without recreating subtitles from scratch
                                </p>

                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Customization is another major advantage. Capsai allows you to style your subtitles exactly how you want — adjust subtitle font size, subtitle position, subtitle colors, background boxes, and animation effects. You can create branded subtitle templates so every video maintains consistent subtitle design across platform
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

                {/* FAQ section */}
                <FAQSection5 />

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
    );
}