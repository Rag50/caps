"use client";
import { useState } from "react";

export default function FAQlongshortviral() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqData = [
        {
            question: "What is Clip Cutter?",
            answer: "Capsai’s Clip Cutter is an online video editing tool that quickly trims long videos into short highlights. It uses AI to detect key moments so even non-editors can create polished clips in seconds, without installing software."
        },
        {
            question: "What formats and qualities are supported?",
            answer: "We support all major video formats (MP4, MOV, AVI, etc.) and resolutions up to 4K HD. Your clips will export in the same quality as the original video, ideal for sharing on any platform."
        },
        {
            question: "How long does it take to process a clip?",
            answer: "Quite fast – often just a few seconds. Thanks to optimized processing, our customers have clips ready almost instantly with lightning-fast processing that readies clips in seconds."
        },
        {
            question: "Can I download or share my clips directly?",
            answer: "Yes. After clipping, you can download the file or copy a shareable link immediately. No watermarks or extra steps. It’s designed for quick sharing on social media and messaging."
        },
        {
            question: "Can I cut multiple clips from the same video?",
            answer: "Absolutely. You can generate multiple clips from a single upload. Our interface lets you queue several segments and then batch export them all at once."
        },
        {
            question: "Do I need a Capsai account or software to use this tool?",
            answer: "No account or installation is needed – it’s browser-based and free to use for basic clipping. Optional signup unlocks extra features, but you can start clipping right away."
        },
        {
            question: "Can the clips cutter create multiple clips at once with the batch tool?",
            answer: "Yes, the tool supports multi-clip jobs so you can mark several ranges and process them in one session for batch export. This saves significant time for social schedules and bulk repurposing."
        },
        {
            question: "Will the tool preserve original video quality during export?",
            answer: "Absolutely. Capsai’s clips cutter preserves the source resolution and exports clips at the same quality (up to 4K if your source allows), ensuring your output stays crisp and platform-ready."
        },
        {
            question: "Is the clips cutter free to use and are there watermarks?",
            answer: "Basic features are free to try. While the free version may include certain limitations, our paid plans remove watermarks, add batch features, and unlock more processing minutes."
        },
        {
            question: "Can I cut YouTube videos directly?",
            answer: "Yes. Simply paste any public YouTube URL into the clips cutter and it will load the video for trimming without requiring any downloads or local installs."
        },
        {
            question: "How secure is Capsai’s clips cutter?",
            answer: "We process uploads securely and only store clips temporarily for download. Files are removed after a short retention period unless you explicitly choose to save them to your account."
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