"use client";
import { useState } from "react";

export default function FAQlongshortviral() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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

    return (
        <section className="w-full max-w-[1290px] mx-auto px-8 md:px-8 mb-20 sm:mb-0 py-12">
            {/* Header */}
            <div className="flex items-center gap-2 justify-center mb-10">
                <span className="text-2xl">📌</span>
                <h2 className="text-[25px] md:text-[35px] text-center" style={{ fontFamily: "Anton, sans-serif" }}>
                    Frequently Asked <span className="text-[25px] md:text-[35px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Questions</span>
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