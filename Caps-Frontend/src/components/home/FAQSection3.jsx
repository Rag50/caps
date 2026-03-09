"use client";
import { useState } from "react";

export default function FAQSection3() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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