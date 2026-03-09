"use client";

import { useState } from "react";

const initialQuestions = [
  {
    id: "1",
    question: "1. What is Capsai’s AI Subtitle Generator and how does it work?",
    answer:
      "Capsai’s AI Subtitle Generator automatically transcribes your video’s audio and syncs accurate subtitles in seconds. Our model uses advanced speech‑to‑text algorithms to identify speakers, punctuation, and timing. You simply upload a video (MP4, MOV, AVI) or audio file (MP3, WAV), select your language, and download the subtitle file or “burned‑in” video—no manual timestamping required.",
  },
  {
    id: "2",
    question: "2. Which languages does Capsai support?",
    answer: "Capsai currently supports transcription in over 30 languages, including English, Hindi, Spanish, French, Mandarin, and more. We continuously add new language packs, with specialized dialect and accent models to ensure high accuracy for regional variants.",
  },
  {
    id: "3",
    question: "3. How accurate are the subtitles?",
    answer: "In typical use, Capsai achieves over 95% word‑level accuracy in clear, noise‑free recordings. For challenging audio (background noise, multiple speakers), accuracy remains above 90%, and you can instantly edit transcripts in our built‑in editor to correct any discrepancies.",
  },
  {
    id: "4",
    question: "4. Can I customize the subtitle appearance?",
    answer: `Yes. In our online editor you can adjust:
    - Font style & size (choose from 10+ web‑safe fonts)
    - Text color & background (solid or semi‑transparent)
    - Positioning (bottom, top, or custom coordinates)
    - Timing (drag‑and‑drop timelines for fine‑tuning)`
  },
];

const additionalQuestions = [
  {
    id: "5",
    question: "5. What output formats are available?",
    answer: "Download your subtitles in SRT, VTT, or TXT. You can also export a video file with “burned‑in” subtitles in MP4 or MOV. All formats are compatible with popular video platforms like YouTube, Vimeo, and social media sites.",
  },
  {
    id: "6",
    question: "6. How fast is the processing?",
    answer: "For videos up to 30 minutes, Capsai delivers a fully time‑coded transcript in under 2 minutes. Processing time scales linearly, so a 2‑hour webinar typically completes in about 8–10 minutes.",
  },
  {
    id: "7",
    question: "7. Is there a free trial or pricing plan?",
    answer: "We offer a free tier that includes 10 minutes of subtitle generation. Paid plans start at Rs 29 for 20 minutes of generation, with ability to fuel minutes once consumed the existing.",
  },
  {
    id: "8",
    question: "8. How secure is my content?",
    answer: "Your videos and transcripts are encrypted at rest (AES‑256) and in transit (TLS 1.2+). We do not share or sell your data. You can delete all your files from our servers at any time via your account dashboard.",
  },
  {
    id: "9",
    question: "9. What if I need help or want to suggest a feature?",
    answer: "Our support team is available 24/7 via live chat and email ai.editor@capsai.co. We welcome feature or other requests - just submit them through the “Help” tab in your dashboard, and we’ll keep you posted on updates.",
  },
];

// AUTOMATICALLY GENERATE SEO SCHEMA (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HOMEPAGE",
  "mainEntity": additionalQuestions.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState("1");
  const [showAll, setShowAll] = useState(false);

  const toggle = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const questionsToRender = showAll
    ? [...initialQuestions, ...additionalQuestions]
    : initialQuestions;

  return (
    <div className="flex flex-col items-center md:items-start justify-between gap-10 px-6 py-20 bg-white dark:bg-black w-[98%] mx-auto lg:flex-row">
      {/* Inject SEO Schema directly into the head/body */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Left Heading */}
      <div className="lg:w-1/2">
        <h1
          className="text-[44px] md:text-7xl font-extrabold text-black dark:text-white leading-[1.1] text-center md:text-start"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Frequently <br /> asked questions
        </h1>
      </div>

      {/* Right FAQ Cards */}
      <div
        className="relative w-full lg:w-[700px] space-y-4 p-6 md:p-9 rounded-3xl
                  dark:border dark:border-white/20 bg-[#F5F5F5] dark:bg-white/10 
                  dark:backdrop-blur-[12px]
                  dark:shadow-[inset_0_0_0.5px_rgba(255,255,255,0.3),_0_0_20px_rgba(255,255,255,0.1),_0_4px_30px_rgba(0,0,0,0.1)]"
      >

        {questionsToRender.map((item) => (
          <div key={item.id} className="border-b last:border-none border-white/10">
            <button
              className="flex items-center justify-between w-full py-5 text-xl font-thin text-left text-black md:pl-4 dark:text-white"
              style={{ fontFamily: "Anton, sans-serif" }}
              onClick={() => toggle(item.id)}
            >
              {item.question}
              <span className="text-3xl">
                {openIndex === item.id ? "−" : "+"}
              </span>
            </button>
            {openIndex === item.id && (
              <p className="pb-4 pr-2 text-sm leading-relaxed text-gray-700 md:pl-4 dark:text-white/80 md:text-base">
                {item.answer}
              </p>
            )}
          </div>
        ))}

        {/* Toggle View All / Hide */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-3 font-medium text-black transition bg-white rounded-full shadow hover:shadow-md"
          >
            {showAll ? "Hide questions" : "View all questions"}
          </button>
        </div>

        {/* Fade at Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-24 pointer-events-none bg-gradient-to-t from-white/10 via-transparent to-transparent rounded-b-3xl" />
      </div>

    </div>
  );
}
