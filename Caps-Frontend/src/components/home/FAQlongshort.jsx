"use client";
import { useState } from "react";

export default function FAQSection2() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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

    return (
        <section className="w-full max-w-[1370px] mx-auto px-8 md:px-8 mb-20">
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