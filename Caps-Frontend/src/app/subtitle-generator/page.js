import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const CTAfooter = dynamic(() => import("@/components/home/CTAfooter"), {
    ssr: false,
});
const FAQsection3 = dynamic(() => import("@/components/home/FAQSection3"), {
    ssr: false,
});
const Footer = dynamic(() => import("@/components/home/Footer"), {
    ssr: false,
});

export const metadata = {
    title: "Auto Subtitle Generator | 99.9% Accuracy",
    description:
        "Auto Subtitle Generator - 99.9% accurate AI captions. Generate subtitles in English, Hindi & Hinglish. Export SRT/VTT/TXT or burn captions.",
    // keywords: [
    //     "AI subtitle generator",
    //     "automatic subtitle generator",
    //     "video caption tool",
    //     "best subtitle generator",
    //     "free subtitle generator online",
    //     "YouTube subtitle generator",
    //     "add subtitles to video online",
    //     "transcript vs subtitles",
    //     "Hindi subtitle generator",
    //     "free Hindi captions generator",
    //     "Hinglish subtitle tool",
    //     "how to make subtitles",
    //     "AI subtitles hindi english",
    //     "Hindi English subtitles generator",
    //     "Add Hinglish subtitles to reels",
    //     "Engaging Urdu Hinglish captions",
    //     "how to create Hinglish subtitles online"
    // ],
    authors: [{ name: "CapsAI" }],
    metadataBase: new URL("https://capsai.co"),
    alternates: {
        canonical: "https://capsai.co/subtitle-generator",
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
        title: "Auto Subtitle Generator 99.9% Accuracy | CapsAI",
        description:
            "Generate 99.9% accurate subtitles for your videos. Fast, accurate AI caption tool for YouTube, Instagram Reels & Shorts.",
        type: "website",
        url: "/auto-subtitle-generator-99.9%-accuracy",
        siteName: "CapsAI",
        locale: "en_US",
        images: [
            {
                url: "/assets/subtitle-generator99-image/AutoSubtitleGenerator-99.9Accuracy.avif",
                width: 1200,
                height: 630,
                alt: "CapsAI Auto Subtitle Generator 99.9% Accuracy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Auto Subtitle Generator 99.9% Accuracy | CapsAI",
        description:
            "Generate 99.9% accurate subtitles for videos. Fast, accurate AI caption tool.",
        images: ["/assets/subtitle-generator99-image/AutoSubtitleGenerator-99.9Accuracy.avif"],
    },
};

const benefits = [
    {
        icon: "/assets/subtitle-generator99-image/benefits/01.avif",
        title: "SEO Boost",
        description: "Subtitle transcripts let search engines crawl your video's content, so your videos rank for more keywords and long-tail queries. Adding captions is like giving Google extra text to understand your topic and serve it to more viewers."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/02.avif",
        title: "Higher Engagement",
        description: "Most mobile viewers scroll with the sound off. Captions keep them watching and clicking \"Like\". Accurate, on-screen text increases retention, shares, and overall watch time across social and web platforms."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/03.avif",
        title: "Multilingual Reach",
        description: "Engage global and local audiences by creating subtitles in 30+ languages. Capsai.co specializes in Indian markets, with strong Hindi and Romanized Hinglish support, so you can quickly translate or generate native-language captions."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/04.avif",
        title: "Fast & Accurate",
        description: "Industry-leading AI speech recognition gives you near-perfect subtitles (up to 99.9% accuracy). Noise reduction and smart transcription handle background sounds and accents, cutting editing time drastically."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/05.avif",
        title: "Brand Control",
        description: "Customize everything - from fonts and colors to animated effects - so your captions match your style. Save your favorite looks in a Brand Kit to produce on-brand videos at scale."
    },
    {
        icon: "/assets/subtitle-generator99-image/benefits/06.avif",
        title: "Flexible Exports",
        description: "Download SRT, VTT, or TXT caption files for SEO or platform upload. Or export videos with burned-in subtitles for sites that don't accept sidecar files (like Instagram Reels or TikTok)."
    }
];

const coreFeatures = [
    {
        icon: "/assets/subtitle-generator99-image/core-feature/01.avif",
        title: "Automatic Transcription",
        description: "Upload a video or paste a URL, and Capsai's AI engine generates time-coded subtitles instantly. You get an editable caption transcript without typing a single word."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/02.avif",
        title: "One-Click Subtitle Creation",
        description: "Simply click the \"Auto Subtitle\" button after uploading. The tool produces a ready-to-edit subtitle file in seconds. If you have an existing SRT, just upload it to apply new styles instantly."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/03.avif",
        title: "Easy Editing Interface",
        description: "The built-in editor lets you click on any caption line to correct mistakes or adjust timing. Proper names, slang, and industry jargon are easy to fix or add, ensuring perfect accuracy."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/04.avif",
        title: "Full Export Options",
        description: "Download your captions as SRT, VTT, or TXT. If you need hardcoded captions, export a video file with burned-in subtitles. You can also grab a plain transcript for blogs or documentation."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/05.avif",
        title: "Dynamic Styling",
        description: "Make captions pop. Change fonts, sizes, colors, outlines, and backgrounds. Apply animations like karaoke-style highlights or pulsing emphasis on key words to draw attention in your videos."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/06.avif",
        title: "Brand Kit & Templates",
        description: "Save your logo, fonts, colors, and caption styles in a Brand Kit. Apply these presets to any video to maintain a consistent on-brand look effortlessly across all your content."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/07.avif",
        title: "Translation & Localization",
        description: "Auto-translate subtitles into Hindi, Hinglish, or 30+ world languages with a click. Generate multi-language captions to expand your audience and improve international SEO."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/08.avif",
        title: "Noise Reduction",
        description: "Capsai's AI filters out background noise for cleaner transcriptions. Even if you recorded on a busy street or at a crowded event, the captions stay accurate and legible."
    },
    {
        icon: "/assets/subtitle-generator99-image/core-feature/09.avif",
        title: "Batch Processing",
        description: "Need subtitles for a series of videos? Batch upload multiple files and Capsai will auto-generate captions for each one, saving hours of repetitive work for playlists and training sessions."
    }
];

const howItWorks = [
    {
        image: "/assets/subtitle-generator99-image/how-it-works/SEOBenefitsofMulti‑LanguageSubtitles_ AGujaratiVideoCaseStudy01.avif",
        title: "Auto - generate subtitles:",
        description: "Upload your video file or paste a video link into Capsai. Click \"Auto Subtitle\" and the AI transcribes the audio into time-coded captions automatically. (Tip: If you already have an SRT file, you can upload it instead to jump straight to styling.)"
    },
    {
        image: "/assets/subtitle-generator99-image/how-it-works/SEOBenefitsofMulti‑LanguageSubtitles_ AGujaratiVideoCaseStudy02.avif",
        title: "Edit and style:",
        description: "Open the subtitle editor to review the text. Click any line to correct typos, names, or jargon. Next, customize the look: choose fonts, colors, and an animation style (karaoke, highlights, pulses, etc.). You can even highlight specific words or phrases to emphasize them during playback."
    },
    {
        image: "/assets/subtitle-generator99-image/how-it-works/SEOBenefitsofMulti‑LanguageSubtitles_ AGujaratiVideoCaseStudy03.avif",
        title: "Export and publish:",
        description: "When you're done editing, click Export. Download the captions as SRT, VTT, or TXT files for use on platforms like YouTube or Vimeo. Or choose the burned-in option to export a video file with captions embedded for upload to Instagram, TikTok, and other social apps. Save your captioned video as a template to reuse your branding and style on future projects."
    }
];


const stylingFeatures = [
    {
        icon: "/assets/subtitle-generator99-image/styles/01.avif",
        title: "Choose brand fonts & colors:",
        description: "Pick from many fonts or upload your own. Set your brand colors for text and backgrounds to reinforce your visual identity."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/02.avif",
        title: "Ensure readability:",
        description: "Add background boxes, outlines, or drop shadows so captions stand out against any scene. Make sure viewers don't miss your message on busy video backgrounds."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/03.avif",
        title: "Apply animations:",
        description: "Use karaoke-style highlighting or pulsing effects to draw the eye to keywords or calls-to-action in your subtitles. Animated captions have higher viewer retention."
    },
    {
        icon: "/assets/subtitle-generator99-image/styles/04.avif",
        title: "Save caption templates:",
        description: "Link your styles to saved templates in the Brand Kit. One click applies all your preferences (font, size, color, effect) to new videos, ensuring a consistent style across all your content."
    }
];

const seoContentSections = [
    {
        title: "SEO & Discoverability",
        intro: "Subtitles dramatically improve how search engines understand and rank your videos. Here’s how to get the maximum SEO value:",
        contentPoints: [
            "Publish transcripts: Place the full subtitle transcript as text on your video page or blog. This gives Google lots of relevant keywords to index and improves your page’s visibility.",
            "Use schema markup: Implement the VideoObject schema with transcript and caption fields on your website. This tells search engines there’s indexed caption text with your video, making you eligible for rich results.",
            "Localize everything: If you translate captions (e.g. to Hindi), also translate your video’s title, description, and alt text for that language. This pushes your content to rank for regional queries and audiences.",
            "Descriptive filenames: Name your caption files with targeted keywords (e.g. how-to-edit-video-hindi.srt). Search engines can use these signals to index your captions properly.",
            "Accurate timestamps: Clean, precise timestamping ensures platforms and search features display your captions correctly, which improves user experience and SEO performance."
        ],
        outro: "By following these tips, your subtitled videos become powerful SEO assets, ranking higher and attracting viewers who search with natural language and questions.",
        image: "/assets/subtitle-generator99-image/seo/SEO&Discoverability.avif",
        orientation: "image-left"
    },
    {
        title: "Content Repurposing",
        intro: "Make one master video do the work of many pieces of content:",
        contentPoints: [
            "Create short clips: Use Capsai to auto-subtitle and split your long videos into clips for TikTok, Instagram Reels, YouTube Shorts, LinkedIn, and more. Each clip keeps engaging captions.",
            "Use templates for different formats: Adapt the same video to different aspect ratios (vertical, square, widescreen) with captions that automatically adjust. This saves editing time while keeping your brand look consistent.",
            "Scale your message: Repurpose webinar recordings or podcast episodes into multiple captioned videos. Use your Brand Kit and subtitle templates to ensure the tone and style remain cohesive across all repurposed content."
        ],
        outro: "Efficient repurposing means higher ROI. Capsai’s tools help you quickly tailor one video to multiple audiences and platforms, while maintaining a unified brand style.",
        image: "/assets/subtitle-generator99-image/seo/ContentRepurposing.avif",
        orientation: "image-right"
    },
    {
        title: "Technical Tips for SEO-Friendly Captions",
        intro: "",
        contentPoints: [
            "Host transcripts on the page: Always publish your caption transcript on the video’s landing page or blog post. This adds keyword-rich text to the page.",
            "Add VideoObject schema: Mark up your videos with structured data including the transcript/caption information. Google’s robots will recognize and use your caption content.",
            "Ensure clean timecodes: Check that your subtitles’ timestamps match the audio exactly. Proper syncing increases the chance platforms will trust and display your captions correctly.",
            "Localize metadata: When you translate captions, also translate the video’s title, description, and alt text. This way, local search queries can find your content in any language.",
            "Optimize filenames & URLs: Serve caption files with descriptive names (e.g. auto-subtitle-generator-demo-hindi.srt). A semantic URL and file name help search engines index your caption files properly."
        ],
        outro: "Following these tips will make your captions work harder for SEO, turning each subtitled video into an asset that drives ongoing discovery and traffic.",
        image: "/assets/subtitle-generator99-image/seo/TechnicalTipsforSEO-FriendlyCaptions.avif",
        orientation: "image-left"
    }
];

const checklistPoints = [
    "Ensure clear audio: Use a good microphone or record in a quiet place to minimize background noise. Cleaner audio yields more accurate captions.",
    "Label speakers: If your video has multiple people, prepare to add or confirm speaker names in the editor for clarity (e.g., \"John:\" vs \"Jane:\").",
    "Provide context words: Before finalizing, add any specific product names, technical terms, or local phrases in the editor to improve transcription accuracy.",
    "Choose caption type: Decide if you need burned-in captions (for social media) or separate SRT/VTT files (for SEO and platforms that support them).",
    "Localize metadata: If translating captions (e.g., to Hindi), also translate your video's title, description, and tags to target the right audience and keywords."
];

export default function page() {

    const faqData = [
        {
            question: "What output formats are available?",
            answer: "Download your subtitles in SRT, VTT, or TXT. You can also export a video file with “burned‑in” subtitles in MP4 or MOV. All formats are compatible with popular video platforms like YouTube, Vimeo, and social media sites.",
        },
        {
            question: "How fast is the processing?",
            answer: "For videos up to 30 minutes, Capsai delivers a fully time‑coded transcript in under 2 minutes. Processing time scales linearly, so a 2‑hour webinar typically completes in about 8–10 minutes.",
        },
        {
            question: "Is there a free trial or pricing plan?",
            answer: "We offer a free tier that includes 10 minutes of subtitle generation. Paid plans start at Rs 29 for 20 minutes of generation, with ability to fuel minutes once consumed the existing.",
        },
        {
            question: "How secure is my content?",
            answer: "Your videos and transcripts are encrypted at rest (AES‑256) and in transit (TLS 1.2+). We do not share or sell your data. You can delete all your files from our servers at any time via your account dashboard.",
        },
        {
            question: "What if I need help or want to suggest a feature?",
            answer: "Our support team is available 24/7 via live chat and email ai.editor@capsai.co. We welcome feature or other requests - just submit them through the “Help” tab in your dashboard, and we’ll keep you posted on updates.",
        },
        {
            question: "What is an auto subtitle generator?",
            answer: "An auto subtitle generator is an AI-powered tool that converts spoken words in video/audio into text captions with time codes. Capsai.co’s generator uses advanced speech recognition to transcribe and timestamp speech automatically, producing editable subtitles for any video.",
        },
        {
            question: "Why should I add captions to my videos?",
            answer: "Captions increase accessibility and viewer engagement. They allow people with hearing impairments or those watching without sound to understand your content. They also improve watch time and social shares. From an SEO perspective, captions provide text that search engines can index, helping your videos rank better.",
        },
        {
            question: "How does Capsai’s AI subtitle generator work?",
            answer: "Capsai uses machine learning speech-to-text technology. When you upload a video or audio file, the system analyzes the audio waveforms and predicts the spoken words and timing. The AI corrects for noise and accents, then outputs a time-coded transcript. You then review it in our editor before exporting.",
        },
        {
            question: "How accurate are Capsai’s subtitles?",
            answer: "Capsai is extremely accurate — up to 99.9% under good conditions. It’s optimized for clarity even in noisy environments. While no tool is perfect, you can achieve 100% accuracy by quickly editing any minor errors in the caption editor. Many users report Capsai’s auto-generated captions are the most precise they’ve seen.",
        },
        {
            question: "Which languages does Capsai support?",
            answer: "Capsai supports 30+ languages for subtitles. Key options include English, Spanish, French, Arabic, Portuguese, and especially Hindi and Hinglish. We prioritize Indian languages, so Hindi (Devanagari script) and Romanized Hinglish captions are available. You can auto-translate any generated captions into these languages with one click.",
        },
        {
            question: "Can I create Hindi and Hinglish subtitles?",
            answer: "Yes. Capsai provides robust Hindi transcription and romanized Hinglish. You can generate captions in Devanagari (Hindi script) or as Latin-script Hinglish. This makes it easy to target India’s massive audience. The tool even auto-detects when you input Hindi/Hinglish content and transcribes accordingly.",
        },
        {
            question: "What caption file formats can I export?",
            answer: "Capsai supports SRT, VTT, and plain TXT export. These common caption file formats work with YouTube, Facebook, and most platforms. Additionally, you can export your video with burned-in subtitles (hardcoded captions) if a platform doesn’t allow external files.",
        },
        {
            question: "How do I add captions to TikTok or Instagram?",
            answer: "TikTok and Instagram Reels don’t accept sidecar files, so you must burn captions into the video. With Capsai, simply style your captions, then choose the option to export a video with embedded subtitles. Upload that video to TikTok/Instagram, and viewers will see the captions directly on the footage.",
        },
        {
            question: "Can I edit or fix the captions?",
            answer: "Absolutely. After auto-generation, open the built-in caption editor. Click any subtitle line to correct spelling, punctuation, or speaker names. You can also adjust the timing of lines. The editor is user-friendly, so manual fixes take only a few seconds per correction.",
        },
        {
            question: "How do I customize the look of my subtitles?",
            answer: "Capsai’s subtitle editor gives you full creative control. You can change the font type, size, color, and alignment. Add background boxes or outlines to ensure readability. In the styling panel, pick animations like karaoke highlights or pulsing effects. Every element is adjustable to fit your brand aesthetic.",
        },
        {
            question: "What is a Brand Kit?",
            answer: "The Brand Kit is Capsai’s feature for saving your visual settings. Upload your logo and choose your brand colors and fonts. Save these as presets so that every time you add captions, you can apply your custom styles instantly. This ensures all your videos share a unified, professional look without redoing each style manually.",
        },
        {
            question: "Can I animate or highlight specific words in captions?",
            answer: "Yes. Capsai offers dynamic text animations. For example, you can apply a “karaoke” effect where each word lights up as spoken. Or use a pulsing background behind key phrases to draw attention. These animated effects make your captions engaging and emphasize important parts of your message.",
        },
        {
            question: "What steps do I follow to subtitle my first video?",
            answer: "1) Upload your video file or paste a URL into Capsai. 2) Click Auto Subtitle to let AI transcribe. 3) In the editor, review and style the captions (fonts, colors, animations). 4) Click Export to download an SRT/VTT/TXT file or a video with burned-in captions. It’s a simple 3-step flow: generate, edit/style, export.",
        },
        {
            question: "Is Capsai free to use?",
            answer: "Yes. Capsai offers a free tier to get you started. You get a set number of free transcription minutes each month to test the workflow. The free plan has no upfront cost or watermarks (aside from usage limits). It’s a risk-free way to see how auto-captioning can boost your content.",
        },
        {
            question: "What features come with paid plans?",
            answer: "Paid plans expand your capabilities. You’ll get more monthly minutes for transcription, faster processing, and batch export of multiple videos at once. Advanced features like unlimited Brand Kit templates, priority customer support, and higher usage quotas become available. Paid users also access any new features first.",
        },
        {
            question: "How mobile-friendly is Capsai?",
            answer: "Capsai’s entire interface is web-based and fully responsive. You can upload videos, edit captions, and export results from a smartphone or tablet just as easily as on desktop. The subtitle editor adapts to small screens, so content creators can subtitle and style videos on the go.",
        },
        {
            question: "What platforms can I use Capsai with?",
            answer: "Any platform that uses captions. YouTube, Vimeo, Facebook, LinkedIn, TikTok, Instagram, and more. If the platform allows uploading SRT/VTT, just upload the file we export. If not (like Instagram Reels), upload the burned-in video. Capsai itself runs in any web browser—no special integration needed.",
        },
        {
            question: "Does Capsai require downloading software?",
            answer: "No, Capsai is 100% online. You don’t need to install any app. Work entirely in your browser. All video processing happens on our servers, so even longer videos process quickly without taxing your computer.",
        },
        {
            question: "How does Capsai compare to VEED, Kapwing, Descript, or HappyScribe?",
            answer: "All these tools offer AI captions, but Capsai has its unique strengths. Like VEED or Kapwing, Capsai can auto-generate and style subtitles with high accuracy (99.9%). Compared to Descript or HappyScribe, Capsai focuses on caption design, branding and SEO features. Capsai stands out with specialized Hindi/Hinglish support, a free unlimited-subtitles tier, and easy animation templates. In short, Capsai matches the accuracy of VEED/Kapwing, and adds Indian-language focus and dynamic styling that some others lack.",
        },
        {
            question: "Is Capsai better than Descript or HappyScribe?",
            answer: "Descript is great for editing videos by editing text, and HappyScribe for transcription in many languages. Capsai specializes in video captions with a focus on style and SEO. All these tools give accurate transcription, but Capsai emphasizes ease-of-use (one-click subtitles), creative caption animations, and branding. It’s the best choice if your main goal is professional-looking captions and localized reach (especially for Indian languages).",
        },
        {
            question: "How fast is subtitle generation?",
            answer: "Very fast. For short videos (a few minutes), subtitles appear in seconds. Longer videos are auto-transcribed in under a few minutes. Capsai’s cloud AI engine is optimized for speed, so you get your first draft quickly and can start editing right away.",
        },
        {
            question: "Can I upload an existing transcript?",
            answer: "Yes. If you already have an SRT or text transcript, just upload it to Capsai. The subtitles will load into the editor for styling and timing adjustments. This is useful if you used another tool or have a transcript from voice actors.",
        },
        {
            question: "Does Capsai work on any device?",
            answer: "Yes. Capsai is browser-based and works on Windows, Mac, Linux, iOS, and Android devices. Any modern browser (Chrome, Safari, etc.) can run the editor. You only need an internet connection — the heavy lifting is done on our servers.",
        },
        {
            question: "How do I handle multiple speakers?",
            answer: "Capsai’s transcription can often distinguish different voices. In the editor, you can edit speaker labels if needed. If your video is a conversation, simply click a caption line and tag the speaker name (e.g., “Host:” or “Guest:”). Proper naming helps ensure clarity in multi-person videos.",
        },
        {
            question: "Can Capsai generate transcripts (text files)?",
            answer: "Yes. Along with subtitle files, you can export a plain TXT transcript of your video’s speech. This is handy for blog posts or SEO. The TXT export strips time codes and formatting, leaving just the spoken words.",
        },
        {
            question: "Can I subtitle audio-only files?",
            answer: "Absolutely. Capsai accepts audio files (MP3, WAV, etc.) just like videos. Upload your podcast or interview audio, and Capsai will produce captions/text from it. Then style and export them as needed.",
        },
        {
            question: "How does Capsai handle noisy audio?",
            answer: "Capsai’s AI includes noise-cancellation and is trained on diverse audio samples. It filters out background sounds (like traffic or chatter) and focuses on the primary speakers. The result is clean, accurate captions even from less-than-perfect recordings. You’ll typically need fewer edits than with many other tools.",
        },
        {
            question: "Do captions really increase watch-time?",
            answer: "Yes. By displaying text, you keep the viewer’s eyes and ears engaged. Silent viewers (often 85% of mobile viewers) can still follow along. This inclusivity and clarity translate to longer views. Many users see watch-time climb after adding captions.",
        },
        {
            question: "Are Capsai captions watermark-free?",
            answer: "Yes. Captions created with Capsai do not have any watermark logos. You get clean caption text. (The video editor itself has branding on the interface, but the captions you export are purely your style.)",
        },
        {
            question: "Can I undo mistakes?",
            answer: "The editor is flexible. If you accidentally delete or change a subtitle line, you can revert it before saving. It’s a live editor, so you can always go back or edit again as many times as needed before finalizing.",
        },
        {
            question: "What happens after I export my captions?",
            answer: "Once exported, you’ll have caption files or a new video ready to publish. Upload the SRT/VTT file to your video platform or use the burned-in video. You can also save these files as an archive for your records or to use in future edits.",
        },
        {
            question: "Is customer support available?",
            answer: "Yes. We offer email support and a comprehensive Help Center with guides. Paid plan users get priority support, meaning faster response times and dedicated help for any issues.",
        },
        {
            question: "How can I try Capsai?",
            answer: "Get started instantly. Go to Capsai.co, sign up for a free account (no credit card needed), and upload any video to generate subtitles. The intuitive interface guides you through each step. Within minutes you can see improved accessibility and SEO results.",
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
                    <div className="w-full md:w-1/2 flex flex-col items-start text-left gap-6 md:gap-14">
                        <h1
                            style={{ fontFamily: "Anton, sans-serif" }}
                            className="text-4xl md:text-5xl font-bold text-gra leading-tight font-anton">
                            Auto Subtitle Generator - <br className="hidden md:block" />
                            99.9% Accuracy
                        </h1>

                        <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                            Auto Subtitle Generator - 99.9% accurate AI captions. Generate subtitles in English, Hindi & Hinglish. Export SRT/VTT/TXT or burn captions. Great for video SEO.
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
                                    src="/assets/subtitle-generator99-image/AutoSubtitleGenerator-99.9Accuracy.avif"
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


            {/* Core Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <h2
                    className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    Core Features of Capsai’s Auto Subtitle Generator
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                    {coreFeatures.map((item, index) => (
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
                            <h3 className="text-xl font-bold mb-3 text-gray">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* How It Works Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-16 bg-[#F3F9FF]">
                <h2
                    className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    How to Generate Subtitles with Capsai - 3 Simple Steps
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-14 max-w-6xl mx-auto">
                    {howItWorks.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-start text-left space-y-4"
                        >
                            <div className="relative w-full aspect-video overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <h3
                                style={{ fontFamily: "Anton, sans-serif" }}
                                className="text-2xl leading-relaxed font-extralight mt-4 text-gray-900">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>


            {/* Who Benefits From Capsai Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                    {/* Left Content - Text */}
                    <div className="w-full md:w-1/2 text-left space-y-6">
                        <h2
                            className="text-4xl text-gray-900 mb-6"
                            style={{ fontFamily: "Anton, sans-serif" }}
                        >
                            Who Benefits from Capsai
                        </h2>

                        <div className="space-y-2 text-gray-700 leading-relaxed text-sm md:text-base">
                            <p>
                                <span className="font-semibold text-black">YouTubers & Content Creators:</span> Improve video SEO with indexable captions. Reach viewers who watch muted, and drive up engagement and watch time. Create accessible content without extra cost.
                            </p>
                            <p>
                                <span className="font-semibold text-black">Marketers & Agencies:</span> Produce attention-grabbing ads and social videos. Dynamic captions boost CTR on ads and posts. Quickly generate localized ads for different regions.
                            </p>
                            <p>
                                <span className="font-semibold text-black">Podcasters & Interviewers:</span> Turn audio episodes into shareable captioned clips. Boost discoverability of audio content by uploading transcripts and short video snippets to social.
                            </p>
                            <p>
                                <span className="font-semibold text-black">Educators & eLearning:</span> Add lecture subtitles to help students follow along. Enhance comprehension and retention of online lessons. Create searchable training video libraries for compliance and review.
                            </p>
                            <p>
                                <span className="font-semibold text-black">Businesses & Enterprises:</span> Create searchable meeting transcripts and training captions. Use subtitles in webinars and presentations. Maintain consistency across large teams with saved templates and brand kits.
                            </p>
                        </div>

                        <div>
                            <Link href="/workspace" className="inline-block">
                                <button className="bg-black text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                    Generate Subtitles
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Content - Image */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="relative w-full aspect-square rounded-3xl overflow-hidden">
                            {/* Placeholder for Who Benefits Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                <Image
                                    src="/assets/subtitle-generator99-image/export-caps/WhoBenefitsfromCapsai.avif"
                                    alt="Who Benefits"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Multilingual Support Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-16">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                    {/* Left Content - Image */}
                    <div className="w-full md:w-1/2 relative order-2 md:order-1">
                        <div className="relative w-full aspect-square rounded-3xl overflow-hidden">
                            {/* Placeholder for Multilingual Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                <Image
                                    src="/assets/subtitle-generator99-image/export-caps/Multilingual&HinglishSupport.avif"
                                    alt="Multilingual Support"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Text */}
                    <div className="w-full md:w-1/2 text-left space-y-6 order-1 md:order-2">
                        <h2
                            className="text-4xl text-gray-900 mb-6"
                            style={{ fontFamily: "Anton, sans-serif" }}
                        >
                            Multilingual & Hinglish Support
                        </h2>

                        <p className="text-gray-700 text-sm md:text-base">
                            Capsai.co is built for global and local markets alike. We offer 30+ language support, including industry-leading accuracy for Hindi and Hinglish (Hindi written in Roman script). Easily generate captions in Devanagari script or romanized text so your Indian audience can consume content in their native language. Auto-translate any English captions to Hindi/Hinglish in one click. Localization like this not only widens your audience but also boosts your rankings for region-specific search terms and long-tail queries in local languages.
                        </p>

                        <div>
                            <Link href="/workspace" className="inline-block">
                                <button className="bg-black text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                    Generate Subtitles
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>


            {/* Styling that Converts Section */}
            <div className="px-4 sm:px-6 lg:px-8 py-16 mb-20 bg-[#FAFAFA]">
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl md:text-5xl text-gray-900 mb-6"
                        style={{ fontFamily: "Anton, sans-serif" }}
                    >
                        Styling that Converts
                    </h2>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto">
                        Captions aren't just functional - they're part of your video's design and branding. With Capsai you can:
                    </p>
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

                <div className="mt-8 text-center">
                    <p className="text-gray-500 text-sm md:text-base max-w-5xl mx-auto">
                        These small design choices - font choice, contrast, and animation - can significantly impact mobile viewer attention and retention, turning passive viewers into active watchers.
                    </p>
                </div>
            </div>

            {/* SEO & Content Repurposing Sections */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 space-y-24">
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
            <div>
                <FAQsection3 />
            </div>

            {/* Quick Checklist Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-20">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                    {/* Left Content - Image */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="relative w-full aspect-square rounded-3xl overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                <Image
                                    src="/assets/subtitle-generator99-image/checklist/QuickChecklist—PreparingaVideoforAuto-Subtitling.avif"
                                    alt="Quick Checklist"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Text */}
                    <div className="w-full md:w-1/2 text-left space-y-6">
                        <h2
                            className="text-4xl md:text-[2.5rem] leading-relaxed text-gray-900 mb-6"
                            style={{ fontFamily: "Anton, sans-serif" }}
                        >
                            Quick Checklist – Preparing a Video for Auto-Subtitling
                        </h2>

                        <ul className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base list-disc ml-5">
                            {checklistPoints.map((point, index) => {
                                const splitPoint = point.split(':');
                                const hasBoldPrefix = splitPoint.length > 1;
                                return (
                                    <li key={index}>
                                        {hasBoldPrefix ? (
                                            <>
                                                <span className="font-semibold text-black">{splitPoint[0]}:</span>
                                                {splitPoint.slice(1).join(':')}
                                            </>
                                        ) : (
                                            point
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="pt-0">
                            <Link href="/workspace" className="inline-block">
                                <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                    Generate Subtitles
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ready to Get Started Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 mb-20">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                    {/* Left Content - Text */}
                    <div className="w-full md:w-1/2 text-left space-y-8">
                        <h2
                            className="text-4xl md:text-5xl text-gray-900"
                            style={{ fontFamily: "Anton, sans-serif" }}
                        >
                            Ready to Get Started?
                        </h2>

                        <p className="text-gray-700 text-lg">
                            Turn mute scrollers into engaged viewers with Captions by Capsai. Upload your first video now and auto-generate subtitles in seconds - all on our free tier. Tweak the text, style the captions with your brand’s look, and export. Watch your video reach rise as search engines index your new captions and viewers stay longer. No credit card is needed to try. Start creating SEO-friendly, 99.9% accurate subtitles today and see the impact on your views and engagement!
                        </p>

                        <div className="pt-2">
                            <Link href="/workspace" className="inline-block">
                                <button className="bg-black text-white px-12 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg">
                                    Generate Subtitles
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Content - Image */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="relative w-full aspect-square rounded-3xl overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-white/20">
                                <Image
                                    src="/assets/subtitle-generator99-image/checklist/CapsAIAutoSubtitleGenerator.avif"
                                    alt="Ready to Get Started"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative mt-20">
                    <CTAfooter />
                </div>
            </div>
            <Footer />
        </div>
    );
}