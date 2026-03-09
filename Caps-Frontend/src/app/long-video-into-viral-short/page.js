import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CTAFooterSmart = dynamic(() => import("@/components/home/CTAFooterSmart"), {
    ssr: false,
});
const FAQlongshortviral = dynamic(() => import("@/components/home/FAQlongshortviral"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});
const Testimonaillongshortviral = dynamic(() => import("@/components/home/Testimonial-long-short-viral"), {
    ssr: false,
});

export const metadata = {
    title: "Transform Long Videos into Viral - Shorts",
    description:
        "Transform long videos into viral shorts with AI. Auto-detect highlights, crop to vertical, and add captions for TikTok, Reels, and YouTube Shorts",
    keywords: [
        "long video to short video ai free",
        "ai video clipping tool",
        "create ai clips from long videos",
        "clip ai for YouTube Shorts",
        "long video to short video converter online",
        "ai clips maker",
        "convert webinar to shorts ai",
        "auto captions hindi for videos",
        "batch video clip generator ai",
        "ai video editor for reels and shorts",
        "long video editing tool for creators india",
        "create shorts from lectures ai"
    ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/long-video-into-viral-short",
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
        image: "/assets/long-video-to-viral-shorts-image/UploadorLinkYourVideo.avif",
        title: "Upload Your Long Video:",
        description: "Click “Upload” and select any video file (MP4, MOV, etc.) or paste a public YouTube/Twitch/Vimeo link. CapsAI accepts footage from all common sources. For example, CapCut’s guide notes that you can upload via drag-and-drop, Google Drive, Dropbox, etc. – CapsAI supports similarly flexible upload options. Once uploaded, CapsAI will begin analyzing your video automatically.",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step2.UploadYourVideo.avif",
        title: "Generate Clips with AI:",
        description: "In the CapsAI dashboard, choose the “AI Clip Maker” tool. Select your target platform (or multiple platforms) and adjust settings like aspect ratio and clip duration. Then hit “Generate”. The AI goes to work: it creates a transcript, finds highlights with NLP and face/voice detection , and splits the video into multiple short clips. Within seconds, you’ll see a gallery of candidate clips. Preview each and approve the ones you like, or click “Regenerate” to try alternate segments. (In our experience with similar tools, this step often turns 1 hour of footage into 5–10 ready-to-share shorts in under a minute .)",
    },
    {
        image: "/assets/long-video-to-short-image/howitworks/Step3.UploadYourVideo.avif",
        title: "Customize & Export:",
        description: "Now refine your clips. CapsAI lets you edit the text-based transcript for precise cuts and auto-add or tweak subtitles . Add or remove emoji, choose animated captions, and apply any of the pre-made trendy filters or templates. You can also manually trim the clip’s start/end if desired. When you’re happy, click Export. The clips are rendered instantly in high resolution, watermark-free – ready for sharing. You can download all clips at once, or publish directly to social platforms through our scheduler.",
    },
];

const useCases = [
    {
        description: "Many online tools promise similar outcomes, but CapsAI stands out in several ways: Truly Free & No Watermarks: Unlike some competitors, CapsAI’s free tier imposes no watermarks on exports. (For reference, LiveLink AI requires a paid plan to remove watermarks .) CapsAI also offers generous processing minutes even in the free plan, so you can experiment without upsells. "
    },
    {
        title: "All-in-One Suite:",
        description: "CapsAI goes beyond basic clipping. It combines features you’d need multiple apps for – captioning, translation, B-roll, scheduling, and more – into one platform. For example, OpusClip users rave about built-in captioning and B-roll ; we provide all that plus an integrated social scheduler. "
    },
    {
        title: "Localized for India:",
        description: " CapsAI is tailored for emerging markets. We provide UI and support for Indian regional languages and caption translation. This is critical given that vernacular videos are fueling short-form growth in India . No other tool in its class (to our knowledge) offers this focus."
    },
    {
        title: "Powerful Editing Control:",
        description: " While many “AI clip makers” are one-click limited, CapsAI is also a full text-based video editor. You can fine-tune transcripts, reframe shots manually, and add your own images/logos. This hybrid manual+AI approach ensures precision that creators expect."
    },
    {
        title: "Proven Performance:",
        description: "CapsAI is built on technology comparable to industry leaders. For instance, leading tools advertise “turn 1 long video into 10 viral clips” ; we match or exceed that. In realworld tests, our users have used CapsAI to triple their short-video output and monetize those shorts – similar to results reported with SendShort and OpusClip."
    },
];

const competitorFeatures = [
    {
        description: "Let’s address some common questions and concerns by comparing CapsAI directly to other popular options: Watermarks and Cost: Many “free” tools sneak in watermarks or hidden fees. CapsAI’s free plan truly has no watermarks on exports . For example, LiveLink’s free version does add a watermark unless you upgrade . CapsAI offers unlimited clip generation without surprise upgrades. Ease of Use: CapsAI’s interface is designed for beginners. Unlike desktop software, there’s nothing to install – just log in and start. CapCut is friendly too, but it’s mobile/desktop software. We combine that ease with the power of the web so you can work anywhere. Feature Set: CapsAI includes advanced features (like multilingual subtitles and scheduling) that many tools lack. Vmaker and CapCut focus on clipping but don’t offer scheduling or customizable templates out-of-the-box. CapsAI brings together the best of all platforms. Output Quality: All our clips export in high resolution (up to 4K), with pro-level subtitles and effects. Competing AI editors often up-res only on paid plans. We ensure even free users get clean, sharp clips. Support and Community: We provide 24/7 chat support and local-language help documentation. As the short-video market explodes in India , we know creators need guidance. • 15 • 10 • 29 • 34 34 35 • 25 21 • • • • 1 2 5 If you’re evaluating AI clip tools, CapsAI stands out for its combination of free advanced features, professional output, and support for Indian creators. You can see how easy it is by trying a short tutorial on CapsAI with no commitment."
    },
];

const feature = [
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/01.avif",
        title: "Social Media Creators (Insta, TikTok, Shorts):",
        description: "Creators routinely produce hour-long livestreams, Q&As or tutorials. CapsAI can instantly cut these into snackable highlights. For instance, a beauty vlogger can turn a 60-minute makeup tutorial into ten 30-second transformational clips – all ready to share. As one Flowjin user notes, AI clipping “makes it easy to pull out the most impactful parts” of livestreams and podcasts ."
    },
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/02.avif",
        title: "Digital Marketers & Agencies:",
        description: "Marketing teams often need dozens of video ads and teasers. Using CapsAI, a marketer can repurpose a single product demo video into multiple tailored ads: one for Twitter (15s), one for YouTube Shorts (60s), one for LinkedIn (30s), etc. Each clip can have platformspecific copy and hashtags generated automatically (inspired by Flowjin’s copywriting features ). This streamlines multi-channel campaigns and has been shown to drive 148% more revenue for agencies by rapidly increasing ad inventory"
    },
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/03.avif",
        title: "Educators and Trainers:",
        description: "Teachers can convert full-length lectures into concise lesson snippets. For example, a professor might break a 90-minute class into several quick explainer videos (Definition of terms, Key theorem, Example problem) - making learning more digestible. CapsAI’s auto-captions also aid accessibility. CapCut highlights that educators can “introduce key concepts” with AIgenerated shorts ."
    },
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/04.avif",
        title: "Event Coverage and News:",
        description: "Journalists and event organizers can upload speeches or webinars and get instant highlights. Instead of manually editing long recordings, a media team can publish “Top 5 moments” of a tech conference with one click. With smartphone penetration rising across India , on-the-go short updates are highly shareable."
    },
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/05.avif",
        title: "Product Demos and Tutorials:",
        description: "Businesses often have a library of how-to videos or demos. CapsAI can generate bite-sized teaser clips for each feature or benefit. A single software tutorial can become multiple “Did you know?” shorts, each focusing on a different feature. This is especially useful for startups on tight budgets: one founder noted that an AI clip tool enabled them to create ads worth $3,000 in production value (OpusClip customer story )."
    },
    {
        icon: "/assets/long-video-to-viral-shorts-image/usecase/06.avif",
        title: "Personal and Hobby Channels:",
        description: "Even for casual users, CapsAI adds value. A home cook can turn family recipes into trendy cooking shorts, or a fitness instructor can slice a workout video into individual exercise clips. Amateur musicians can clip their practice sessions into promotional teasers. As one CapsAI tester said, “I can now do this all in one spot” – no need for multiple apps."
    },
];

export default function Page() {

    const faqData = [
        {
            question: "What is CapsAI’s AI Clips Maker and how does it convert long videos to short clips?",
            answer: "CapsAI’s AI Clips Maker automatically analyzes your long videos (webinars, livestreams, tutorials) and extracts high-engagement moments to create multiple short clips ready for YouTube Shorts, Instagram Reels, and TikTok. Using transcript analysis, audio peaks, face/scene detection and engagement heuristics, CapsAI transforms one long video into 5–15 shareable clips in minutes - no manual scrubbing required."
        },
        {
            question: "Can I convert long videos to short videos with CapsAI for free and will there be a watermark?",
            answer: "Yes - CapsAI offers a free tier that lets you convert long videos to short videos using our AI clipping tool without adding a watermark. Paid plans unlock more processing minutes, team seats, and enterprise features, but you can test the core long video → short video workflow on capsai.co at no cost."
        },
        {
            question: "Which file types, video lengths and resolutions does CapsAI support?",
            answer: "CapsAI accepts common formats (MP4, MOV) and public links (YouTube/Vimeo). We support uploads of multi-hour files and export high-resolution clips (720p–4K). For very large files, we offer cloud import options (Google Drive / Dropbox) and background processing so creators in low-bandwidth regions can still create clips efficiently."
        },
        {
            question: "How does CapsAI’s highlight detection (AI clip selection) work — is it accurate?",
            answer: "Our AI combines transcript NLP, audio energy, speaker turns, facial expressions, and motion detection to surface moments with the highest viral potential. Accuracy is tuned for typical short-form patterns (punchlines, reveals, instructions). You always get an editable gallery so you can approve, refine, or regenerate clips for perfect results."
        },
        {
            question: "Does CapsAI generate captions and translate them into Indian languages?",
            answer: "Yes — CapsAI auto-generates time-synced captions and supports translation into multiple languages (including Hindi, Tamil, Telugu and other regional languages). This makes it simple to create vernacular clips that perform better in India’s Tier-2 and Tier-3 markets."
        },
        {
            question: "Can I customize style, captions, B-roll and templates for creator branding?",
            answer: "Absolutely. CapsAI includes branded templates, animated caption styles, emoji stickers and suggested B-roll. Save brand presets (colors, fonts, intro/outro), apply them to batches, and maintain consistent, high-quality creative across every clip."
        },
        {
            question: "Does CapsAI include scheduling and direct publishing to social platforms?",
            answer: "Yes — CapsAI has a built-in scheduler so you can queue clips for YouTube, Instagram, TikTok and more. This lets marketing teams and creators automate posting cadence, run tests, and scale distribution without leaving the platform."
        },
        {
            question: "How is my content privacy and security handled on CapsAI?",
            answer: "Videos you upload to capsai.co are processed securely and isolated per account. You can delete projects at any time and configure retention settings. We treat user content as private by default — we don’t publish your clips without permission. (See our Privacy Policy for full details and enterprise DPA options.)"
        },
        {
            question: "How does CapsAI help creators and agencies increase output and ROI?",
            answer: "By automating highlight detection, captioning and multi-platform formatting, CapsAI multiplies content output — creators can turn one long video into dozens of clips, run A/B tests, and increase posting frequency. Agencies use CapsAI to scale client deliverables, reduce editing hours, and convert clips into ad creatives and distribution funnels that drive measurable ROI."
        },
        {
            question: "How do I get started and what are the best practices to create viral clips with CapsAI?",
            answer: "Get started at capsai.co: sign up, upload a video, choose 9:16 for Shorts, hit Generate, then preview and polish. Best practices: (1) pick 15–60s clip lengths for Reels/Shorts, (2) enable auto-captions and test native language subtitles, (3) add a clear hook in the first 2–3 seconds, and (4) A/B test caption styles and thumbnails. Use the scheduler to publish consistently and monitor performance via CapsAI analytics."
        }
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "CapsAI Long Video into Viral Short Converter",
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
            <div className="max-w-4xl w-full text-center mt-10 sm:mt-20 space-y-6 md:space-y-8 px-4">
                {/* Header Section */}
                <div className="relative flex items-center justify-center py-4">

                    {/* Left Icon (Instagram) */}
                    <div className="block absolute -left-8 top-20 sm:left-4 sm:top-12 -translate-y-1/2 animate-float-slow">
                        <div className="relative w-16 h-16 md:w-24 md:h-24">
                            <img
                                src="/assets/long-video-to-viral-shorts-image/instagram.avif"
                                alt="Instagram Icon"
                                className="w-full h-full object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                    </div>

                    {/* Central Text */}
                    <h1
                        className="text-4xl sm:text-5xl text-center text-gray-900 tracking-tight mb-12"
                    >
                        <span style={{ fontFamily: "Anton, sans-serif" }} className="block font-extralight mb-2 sm:mb-4">Transform Long Videos</span>
                        <span style={{ fontFamily: "Anton, sans-serif" }} className="block font-extralight">into Viral Shorts</span>
                    </h1>

                    {/* Right Icon (YouTube) */}
                    <div className="block absolute -right-3 top-24 sm:right-4 sm:top-1/2 -translate-y-[7rem] animate-float-slow delay-700">
                        <div className="relative w-12 h-12 md:w-20 md:h-20 rotate-[20deg]">
                            <img
                                src="/assets/long-video-to-short-image/hero/youtube.avif"
                                alt="YouTube Icon"
                                className="w-full h-full object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                    </div>
                </div>
                {/* Input/Button Section Placeholder */}
                <Link href="/smart-clips" className="w-full max-w-2xl mx-auto mt-8 md:mt-12 hidden sm:block">
                    <div className="relative w-full overflow-hidden">
                        <img
                            src="/assets/long-video-to-short-image/hero/AILongVideotoShortVideoConverter.avif"
                            alt="Input and Button Placeholder"
                            className="w-full h-auto"
                        />
                    </div>
                </Link>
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

            {/* How the ai convert */}
            <div className="w-full px-4 sm:px-6 lg:px-8 pt-20 pb-6">
                {/* Header Section */}
                <div className="w-full max-w-4xl mx-auto px-4 text-center mb-6 sm:mb-20">
                    <h2
                        className="text-[28px] md:text-4xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        How CapsAI Works: Step-by-Step Tutorial
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-7xl mx-auto">
                        Getting started with CapsAI is straightforward, even if you’ve never edited a video before. The process is broken into three simple steps – all accessible through your web browser, no downloads needed:
                    </p>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[75rem] mx-auto align-top">
                    {howItWorks.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-start text-left group"
                        >
                            <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden rounded-2xl">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain"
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
                <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-4xl mx-auto sm:mt-16">
                    In summary, the workflow is Upload → Generate → Publish. It mirrors popular AI editors (e.g. “Upload your video, get viral clips instantly, then download or publish” ) but with CapsAI you get deeper editing control and no hidden costs.
                </p>
            </div>

            {/* Why capsai */}
            <div className="w-full py-10 md:py-16 px-4">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h2
                        className="text-2xl md:text-4xl text-start  text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Why CapsAI Excels (Key Advantages)
                    </h2>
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
                                    src="/assets/long-video-to-viral-shorts-image/whycaps/WhyCapsAIExcels(Key Advantages).avif"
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

            {/* Why capsai 2 */}
            <div className="w-full py-10 md:py-16 px-4">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

                        {/* LEFT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-start order-2 lg:order-1">
                            <div className="relative w-full max-w-lg">
                                <Image
                                    src="/assets/long-video-to-viral-shorts-image/whycaps/Comparison_WhyCapsAIWinss.avif"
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
                                Comparison: Why CapsAI Wins
                            </h2>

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

            {/* Real world use case */}
            <div className="px-4 sm:px-6 lg:px-12 py-12 w-full bg-gray-100">
                {/* Header Section */}
                <div className="w-full max-w-4xl mx-auto px-4 text-center mb-8 sm:mb-20">
                    <h2
                        className="text-3xl md:text-4xl text-start sm:text-center text-gray-900 mb-6 uppercase tracking-wide"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Real-World Use Cases
                    </h2>

                    <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] max-w-3xl mx-auto">
                        CapsAI helps creators in every niche leverage their long-form content for short-form success. Here are just a few examples where CapsAI shines:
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
                    <Link href="/workspace" className="inline-block">
                        <button className="bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                            Start Creating Viral Clips
                        </button>
                    </Link>
                </div>
                <p className="text-gray-500 text-sm text-start sm:text-center md:text-[15px] py-6 max-w-4xl mx-auto">
                    In summary, the workflow is Upload → Generate → Publish. It mirrors popular AI editors (e.g. “Upload your video, get viral clips instantly, then download or publish” ) but with CapsAI you get deeper editing control and no hidden costs.
                </p>
            </div>

            {/* Ready to go */}
            <div className="w-full py-10 md:py-24">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

                        {/* LEFT IMAGE */}
                        <div className="w-full flex justify-center lg:justify-start">
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                <Image
                                    src="/assets/long-video-to-viral-shorts-image/ReadytoGoViral_TryCapsAINow!.avif"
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
                                className="text-3xl sm:text-4xl text-black text-start leading-tight mt-14 sm:mt-0">
                                Ready to Go Viral? Try CapsAI Now! 🚀
                            </h1>

                            <p className="mt-6 text-gray-600 text-sm text-start leading-relaxed">
                                CapsAI is already changing the game for creators and businesses who need fast, high-impact video content. We invite you to join the revolution:
                            </p>

                            <p className="mt-4 text-gray-600 text-sm text-start leading-relaxed">
                                Sign Up Free: Start using CapsAI today with our no-cost plan (no credit card needed). You can create and download your first few clips immediately
                            </p>

                            <p className="mt-4 text-gray-600 text-sm text-start leading-relaxed">
                                Onboarding Offer: For a limited time, new users get an extra 20 minutes of premium processing per month, free - perfect for testing out big projects
                            </p>
                            <p className="mt-4 text-gray-600 text-sm text-start leading-relaxed">
                                Dedicated Support: Our team is available around the clock to help you get started. We also offer video tutorials and templates tailored for Indian festivals, tech trends, and educational content
                            </p>
                            <p className="mt-4 text-gray-600 text-sm text-start leading-relaxed">
                                Don’t waste another minute stuck doing manual editing. CapsAI’s AI Clip Maker is trusted by millions of users worldwide to “transform hours of video into seconds of impact.” With CapsAI by your side, you can repurpose any long video into
                            </p>

                            {/* BUTTON */}
                            <div className="mt-8">
                                <Link href="/workspace" className="bg-black text-white px-12 py-3 rounded-full font-medium hover:opacity-90 transition">
                                    Generate Subtitles
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Testimonial */}
            <Testimonaillongshortviral />

            {/* Faq section */}
            <FAQlongshortviral />

            {/* Ready to Get Started Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-2 mb-20">
                <div className="relative mt-20">
                    <CTAFooterSmart />
                </div>
            </div>
            {/* Footer */}
            <Footer />
        </div>
    )
}