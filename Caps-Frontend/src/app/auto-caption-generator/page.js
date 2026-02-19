import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const Testimonialautosubtitle = dynamic(() => import("@/components/home/Testimonialautosubtitle"), {
    ssr: false,
});
const FAQautosubtitle = dynamic(() => import("@/components/home/FAQautosubtitle"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const CTAFooterSmart = dynamic(() => import("@/components/home/CTAFooterSmart"), {
    ssr: false,
});

export const metadata = {
    title: "AI Caption Generator - Automatic Video Subtitles",
    description:
        "Automatically generate accurate AI captions and subtitles in 30+ languages. Customize styles for viral Reels, TikToks, and YouTube videos instantly",
    keywords: [
        "caption",
        "caption generator",
        "auto caption generator",
        "AI caption generator",
        "video caption generator",
        "generate captions automatically",
        "auto captions for videos",
        "closed caption generator",
        "caption maker online",
        "caption editor online",
        "YouTube caption generator",
        "Instagram video caption generator",
        "translate captions automatically",
        "SRT generator",
        "subtitle and caption generator"
    ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/auto-caption-generator",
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
        title: "AI Caption Generator - Automatic Video Subtitles",
        description:
            "Instantly generate accurate captions and subtitles for your videos with AI. Support for 30+ languages, custom styles, and multiple speakers.",
        type: "website",
        url: "/auto-caption-generator",
        siteName: "CapsAI",
        locale: "en_US",
        images: [
            {
                url: "/assets/ai-subtitle-image/hero/autosubtitlegenerator.avif",
                width: 1200,
                height: 630,
                alt: "CapsAI Caption Generator",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Caption Generator - Automatic Video Subtitles",
        description:
            "Instantly generate accurate captions and subtitles for your videos with AI. Support for 30+ languages, custom styles, and multiple speakers.",
        images: ["/assets/ai-subtitle-image/hero/autosubtitlegenerator.avif"],
    },
};

const feature = [
    {
        icon: "/assets/clipscutter-image/feature/01.avif",
        title: "AI-Powered Accuracy:",
        description: "Auto-generate captions with near-perfect accuracy. Capsai's model rivals top tools like VEED, which emphasizes “99.9% accuracy” in transcription, so you can trust the captions to match your speech closely."
    },
    {
        icon: "/assets/clipscutter-image/feature/02.avif",
        title: "Instant Subtitles:",
        description: "One-click captioning with support for common export formats (SRT, VTT, TXT). Users can download subtitle files or burn captions into the video"
    },
    {
        icon: "/assets/clipscutter-image/feature/03.avif",
        title: "Multi-Language Support:",
        description: "Generate captions in 30+ languages (including English, Hindi, etc.) and even translate captions. For example, Kapwing's generator supports 100+ languages; Capsai matches this by offering global language compatibility."
    },
    {
        icon: "/assets/clipscutter-image/feature/04.avif",
        title: "Multiple Speakers & Accessibility:",
        description: "Capsai's AI auto-detects multiple speakers and separates them into distinct caption streams. It also supports closed captions (including non-spoken audio and speaker labels) for full accessibility compliance."
    },
    {
        icon: "/assets/clipscutter-image/feature/05.avif",
        title: "Customization & Styling:",
        description: "Change fonts, colors, and animations. Like VEED's brand kit, Capsai lets you align captions to your branding (e.g. add logo) and highlight keywords for emphasis."
    },
    {
        icon: "/assets/clipscutter-image/feature/06.avif",
        title: "Full Suite Integration:",
        description: "Works in-browser with no downloads. Because our caption editor is cloud-based, you can start captioning right away on any device. (VEED notes that “no need to download anything” is a benefit of online tools.)",
    },
];

const howItWorks = [
    {
        image: "/assets/long-video-to-short-image/howitworks/Step1.UploadYourVideo.avif",
        title: "Upload or Paste Video:",
        description: "Start by uploading your video file or pasting a video URL into Capsai's Caption Generator.",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step2.UploadYourVideo.avif",
        title: "Auto-Generate Captions:",
        description: "Select the “Auto Caption” option and Capsai's AI will transcribe the audio and generate subtitles automatically. (You can also upload an existing caption file if you have one.)",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step3.UploadYourVideo.avif",
        title: "Edit and Style:",
        description: "Review the editable transcript on the left. Click on any line to correct mistakes or timing. Customize styles on the right panel (choose fonts, colors, animations, background). You can even add highlights or word-by-word effects to make captions pop"
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step4.UploadYourVideo.avif",
        title: "Export or Share:",
        description: "When satisfied, export the video with captions embedded (burned in) or download the subtitle file in SRT, VTT, or TXT format. The caption files are ready for YouTube, social media, or any distribution. "
    }
];

const whycaps = [
    {
        icon: "/assets/clipscutter-image/feature/01.avif",
        title: "Highest Accuracy:",
        description: "Capsai leverages cutting-edge speech recognition (matching VEED’s 99.9% claim) to minimize errors. Your captions stay accurate even with background noise or multiple speakers."
    },
    {
        icon: "/assets/clipscutter-image/feature/02.avif",
        title: "True Multi-Platform Captions:",
        description: "Unlike generic transcribers, Capsai formats captions for any platform. Whether you need subtitles for YouTube, auto-captions for Instagram Reels, or transcripts for podcasts, Capsai handles them all seamlessly."
    },
    {
        icon: "/assets/clipscutter-image/feature/03.avif",
        title: "Brand Consistency:",
        description: "Add your logo or brand colors to every caption set, ensuring a professional look. (VEED highlights a Brand Kit that saves styles for future videos.) Capsai similarly lets you save templates and brand presets."
    },
    {
        icon: "/assets/clipscutter-image/feature/04.avif",
        title: "Language & Translation:",
        description: "With support for dozens of languages and auto-translation, Capsai connects you with global audiences. (Kapwing’s translator tool covers 100+ languages - we provide the same range so international viewers get precise captions.)"
    },
    {
        icon: "/assets/clipscutter-image/feature/05.avif",
        title: "All-in-One Tool:",
        description: "Capsai isn't just a caption generator. It's part of a suite (including our AI Subtitle and Auto-Translate tools) that together cover every video editing need. This integration saves time versus stitching together multiple services."
    },
    {
        icon: "/assets/clipscutter-image/feature/06.avif",
        title: "Trusted by Professionals:",
        description: "Like Kapwing and VEED, Capsai powers subtitles for millions of creators. We emphasize user-friendliness and fast results, as reflected in our Trusted Reviews and Ratings (e.g. VEED's 4.6/5 from 319 reviews). Your satisfaction is our priority."
    },
];
export default function () {

    const faqData = [
        {
            question: "What is Capsai’s Caption Generator?",
            answer: "It’s an AI-driven tool that automatically creates captions and subtitles for your videos. By uploading a video or providing a link, the tool uses advanced speech-to-text AI to transcribe audio into highly accurate text in seconds."
        },
        {
            question: "Which file formats are supported?",
            answer: "Capsai exports in standard subtitle and transcript formats including SRT, VTT, and TXT. You can choose to burn captions directly into the video or download the subtitle file for external use on other platforms."
        },
        {
            question: "How many languages can it handle?",
            answer: "Our AI supports 30+ languages, including English, Hindi, and Spanish. You can generate native captions or even translate your existing captions between languages to reach a global audience."
        },
        {
            question: "Is it free to use the caption generator?",
            answer: "Yes, you can try auto-captioning for free. While free users may have certain monthly limits, it allows you to test the accuracy before upgrading for unlimited usage and advanced features."
        },
        {
            question: "How do I edit or customize captions?",
            answer: "After generation, you can click any caption line in the transcript panel to edit text or timing. The sidebar also allows you to fully customize the style, including fonts, colors, and animations."
        },
        {
            question: "Does the generator detect multiple speakers?",
            answer: "Yes, Capsai automatically identifies and splits captions per speaker. This feature makes it incredibly easy to manage and edit transcriptions for interviews or multi-person videos."
        },
        {
            question: "Why should I add captions to my videos?",
            answer: "Captions boost accessibility and engagement, especially since over 80% of mobile videos are watched without sound. They also improve SEO by making your video content searchable via text."
        },
        {
            question: "How long does the captioning process take?",
            answer: "The process is lightning fast. Short videos under 30 seconds process almost instantly, while longer content typically takes only a minute or two of processing time per minute of video."
        }
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "CapsAI Caption Generator",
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
            {/* Hero section */}
            <div className=" px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col items-center text-start sm:text-center">
                {/* Heading */}
                <h1
                    className="text-4xl md:text-5xl mb-6 tracking-tight text-gray-900 max-w-2xl w-full mx-auto"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    AI Caption Generator – Automatic Video Subtitles
                </h1>

                {/* Subheading */}
                <p className="text-lg text-gray-600 max-w-4xl mb-8">
                    AI Caption Generator instantly turns your videos into text captions and subtitles. Using advanced speech-to-text, Capsai automatically generate subtitles for your video with up to 99.9% accuracy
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
            </div>

            {/* key Feature */}
            <div className="px-4 sm:px-6 lg:px-12 py-12 w-full bg-gray-100">
                {/* Header Section */}
                <div className="w-full max-w-4xl sm:-space-y-3 mx-auto px-4 text-center mb-8 sm:mb-16">
                    <h2
                        className="text-3xl md:text-5xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Key Features
                    </h2>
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
                            <p className="text-start text-gray-600 dark:text-gray-400 text-[15px]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 text-center">
                    <Link href="/smart-clips" className="inline-block">
                        <button className="bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                            Try Auto Captions Free
                        </button>
                    </Link>
                </div>
                <div className="py-10">
                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-6xl mx-auto">
                        Time-Saving Workflow: Automate tedious captioning. As VEED explains, “Adding subtitles to your video can be time-consuming. But with our tool, you can get the job done quickly without sacrificing accuracy”. Capsai's caption generator similarly trims hours from your editing process.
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

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-xl mx-auto">
                        Each step is optimized for beginners – no technical skills needed – so you can caption videos in seconds and move on to sharing them.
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
                                className="text-lg md:text-xl font-extralight text-gray-900 mb-3 leading-tight max-w-xl w-full ">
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

            {/* Why Capsai caption is better */}
            <div className="px-4 sm:px-6 lg:px-12 py-12 w-full bg-gray-100">
                {/* Header Section */}
                <div className="w-full max-w-4xl sm:-space-y-3 mx-auto px-4 text-center mb-8 sm:mb-16">
                    <h2
                        className="text-3xl md:text-5xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Why Capsai’s Caption Generator is Better
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-3xl mx-auto">
                        By focusing on accuracy, flexibility, and speed, Capsai’s Caption Generator gives you faster results and better-quality captions than other tools.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {whycaps.map((item, index) => (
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
            </div>

            {/* Testimonial */}
            <Testimonialautosubtitle />

            {/* Faq */}
            <FAQautosubtitle />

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