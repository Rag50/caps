"use client";
import { useState } from "react";

export default function FAQSection2() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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
        "@type": "FAQPage",
        "mainEntity": faqData.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer,
            },
        })),
    };

    return (
        <section className="w-full max-w-[1370px] mx-auto px-8 md:px-8 mb-20">
            {/* Inject SEO Schema directly into the head/body */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Header */}
            <div className="flex items-center gap-2 justify-center mb-10">
                <span className="text-2xl">📌</span>
                <h2 className="text-[25px] md:text-[40px] font-bold text-center" style={{ fontFamily: "Anton, sans-serif" }}>
                    Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Questions</span>
                </h2>
            </div>

            {/* Accordion Items */}
            <div className="flex flex-col gap-4">
                {faqData.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex items-center justify-between text-left focus:outline-none py-2"
                        >
                            <span className="text-lg md:text-xl font-bold text-gray-900 dark:text-white pr-8">
                                {faq.question}
                            </span>
                            <span
                                className={`
                                    flex items-center justify-center w-8 h-8 md:w-10 md:h-10 
                                    border border-gray-200 dark:border-gray-600 rounded-lg 
                                    transition-all duration-300
                                    ${openIndex === index ? "bg-gray-100 dark:bg-gray-800" : "bg-white dark:bg-transparent"}
                                `}
                            >
                                <svg
                                    className={`w-4 h-4 md:w-5 md:h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
                                }`}
                        >
                            <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}