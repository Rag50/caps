"use client";
import { useState } from "react";

export default function FAQSection5() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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