"use client";
import { useState } from "react";

export default function FAQSection4() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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

    return (
        <section className="w-full max-w-[1290px] mx-auto px-8 md:px-8 mb-20">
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