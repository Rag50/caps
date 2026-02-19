"use client";
import { useState } from "react";

export default function FAQautosubtitle() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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

    return (
        <section className="w-full max-w-[1290px] mx-auto px-8 md:px-8 mb-8 sm:mb-0 py-12">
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