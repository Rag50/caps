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
  {
    id: "10",
    question: "10. What is an auto subtitle generator?",
    answer: "An auto subtitle generator is an AI-powered tool that converts spoken words in video/audio into text captions with time codes. Capsai.co’s generator uses advanced speech recognition to transcribe and timestamp speech automatically, producing editable subtitles for any video.",
  },
  {
    id: "11",
    question: "11. Why should I add captions to my videos?",
    answer: "Captions increase accessibility and viewer engagement. They allow people with hearing impairments or those watching without sound to understand your content. They also improve watch time and social shares. From an SEO perspective, captions provide text that search engines can index, helping your videos rank better.",
  },
  {
    id: "12",
    question: "12. How does Capsai’s AI subtitle generator work?",
    answer: "Capsai uses machine learning speech-to-text technology. When you upload a video or audio file, the system analyzes the audio waveforms and predicts the spoken words and timing. The AI corrects for noise and accents, then outputs a time-coded transcript. You then review it in our editor before exporting.",
  },
  {
    id: "13",
    question: "13. How accurate are Capsai’s subtitles?",
    answer: "Capsai is extremely accurate — up to 99.9% under good conditions. It’s optimized for clarity even in noisy environments. While no tool is perfect, you can achieve 100% accuracy by quickly editing any minor errors in the caption editor. Many users report Capsai’s auto-generated captions are the most precise they’ve seen.",
  },
  {
    id: "14",
    question: "14. Which languages does Capsai support?",
    answer: "Capsai supports 30+ languages for subtitles. Key options include English, Spanish, French, Arabic, Portuguese, and especially Hindi and Hinglish. We prioritize Indian languages, so Hindi (Devanagari script) and Romanized Hinglish captions are available. You can auto-translate any generated captions into these languages with one click.",
  },
  {
    id: "15",
    question: "15. Can I create Hindi and Hinglish subtitles?",
    answer: "Yes. Capsai provides robust Hindi transcription and romanized Hinglish. You can generate captions in Devanagari (Hindi script) or as Latin-script Hinglish. This makes it easy to target India’s massive audience. The tool even auto-detects when you input Hindi/Hinglish content and transcribes accordingly.",
  },
  {
    id: "16",
    question: "16. What caption file formats can I export?",
    answer: "Capsai supports SRT, VTT, and plain TXT export. These common caption file formats work with YouTube, Facebook, and most platforms. Additionally, you can export your video with burned-in subtitles (hardcoded captions) if a platform doesn’t allow external files.",
  },
  {
    id: "17",
    question: "17. How do I add captions to TikTok or Instagram?",
    answer: "TikTok and Instagram Reels don’t accept sidecar files, so you must burn captions into the video. With Capsai, simply style your captions, then choose the option to export a video with embedded subtitles. Upload that video to TikTok/Instagram, and viewers will see the captions directly on the footage.",
  },
  {
    id: "18",
    question: "18. Can I edit or fix the captions?",
    answer: "Absolutely. After auto-generation, open the built-in caption editor. Click any subtitle line to correct spelling, punctuation, or speaker names. You can also adjust the timing of lines. The editor is user-friendly, so manual fixes take only a few seconds per correction.",
  },
  {
    id: "19",
    question: "19. How do I customize the look of my subtitles?",
    answer: "Capsai’s subtitle editor gives you full creative control. You can change the font type, size, color, and alignment. Add background boxes or outlines to ensure readability. In the styling panel, pick animations like karaoke highlights or pulsing effects. Every element is adjustable to fit your brand aesthetic.",
  },
  {
    id: "20",
    question: "20. What is a Brand Kit?",
    answer: "The Brand Kit is Capsai’s feature for saving your visual settings. Upload your logo and choose your brand colors and fonts. Save these as presets so that every time you add captions, you can apply your custom styles instantly. This ensures all your videos share a unified, professional look without redoing each style manually.",
  },
  {
    id: "21",
    question: "21. Can I animate or highlight specific words in captions?",
    answer: "Yes. Capsai offers dynamic text animations. For example, you can apply a “karaoke” effect where each word lights up as spoken. Or use a pulsing background behind key phrases to draw attention. These animated effects make your captions engaging and emphasize important parts of your message.",
  },
  {
    id: "22",
    question: "22. What steps do I follow to subtitle my first video?",
    answer: "1) Upload your video file or paste a URL into Capsai. 2) Click Auto Subtitle to let AI transcribe. 3) In the editor, review and style the captions (fonts, colors, animations). 4) Click Export to download an SRT/VTT/TXT file or a video with burned-in captions. It’s a simple 3-step flow: generate, edit/style, export.",
  },
  {
    id: "23",
    question: "23. Is Capsai free to use?",
    answer: "Yes. Capsai offers a free tier to get you started. You get a set number of free transcription minutes each month to test the workflow. The free plan has no upfront cost or watermarks (aside from usage limits). It’s a risk-free way to see how auto-captioning can boost your content.",
  },
  {
    id: "24",
    question: "24. What features come with paid plans?",
    answer: "Paid plans expand your capabilities. You’ll get more monthly minutes for transcription, faster processing, and batch export of multiple videos at once. Advanced features like unlimited Brand Kit templates, priority customer support, and higher usage quotas become available. Paid users also access any new features first.",
  },
  {
    id: "25",
    question: "25. How mobile-friendly is Capsai?",
    answer: "Capsai’s entire interface is web-based and fully responsive. You can upload videos, edit captions, and export results from a smartphone or tablet just as easily as on desktop. The subtitle editor adapts to small screens, so content creators can subtitle and style videos on the go.",
  },
  {
    id: "26",
    question: "26. What platforms can I use Capsai with?",
    answer: "Any platform that uses captions. YouTube, Vimeo, Facebook, LinkedIn, TikTok, Instagram, and more. If the platform allows uploading SRT/VTT, just upload the file we export. If not (like Instagram Reels), upload the burned-in video. Capsai itself runs in any web browser—no special integration needed.",
  },
  {
    id: "27",
    question: "27. Does Capsai require downloading software?",
    answer: "No, Capsai is 100% online. You don’t need to install any app. Work entirely in your browser. All video processing happens on our servers, so even longer videos process quickly without taxing your computer.",
  },
  {
    id: "28",
    question: "28. How does Capsai compare to VEED, Kapwing, Descript, or HappyScribe?",
    answer: "All these tools offer AI captions, but Capsai has its unique strengths. Like VEED or Kapwing, Capsai can auto-generate and style subtitles with high accuracy (99.9%). Compared to Descript or HappyScribe, Capsai focuses on caption design, branding and SEO features. Capsai stands out with specialized Hindi/Hinglish support, a free unlimited-subtitles tier, and easy animation templates. In short, Capsai matches the accuracy of VEED/Kapwing, and adds Indian-language focus and dynamic styling that some others lack.",
  },
  {
    id: "29",
    question: "29. Is Capsai better than Descript or HappyScribe?",
    answer: "Descript is great for editing videos by editing text, and HappyScribe for transcription in many languages. Capsai specializes in video captions with a focus on style and SEO. All these tools give accurate transcription, but Capsai emphasizes ease-of-use (one-click subtitles), creative caption animations, and branding. It’s the best choice if your main goal is professional-looking captions and localized reach (especially for Indian languages).",
  },
  {
    id: "30",
    question: "30. How fast is subtitle generation?",
    answer: "Very fast. For short videos (a few minutes), subtitles appear in seconds. Longer videos are auto-transcribed in under a few minutes. Capsai’s cloud AI engine is optimized for speed, so you get your first draft quickly and can start editing right away.",
  },
  {
    id: "31",
    question: "31. Can I upload an existing transcript?",
    answer: "Yes. If you already have an SRT or text transcript, just upload it to Capsai. The subtitles will load into the editor for styling and timing adjustments. This is useful if you used another tool or have a transcript from voice actors."
  },
  {
    id: "32",
    question: "32. Does Capsai work on any device?",
    answer: "Yes. Capsai is browser-based and works on Windows, Mac, Linux, iOS, and Android devices. Any modern browser (Chrome, Safari, etc.) can run the editor. You only need an internet connection — the heavy lifting is done on our servers."
  },
  {
    id: "33",
    question: "33. How do I handle multiple speakers?",
    answer: "Capsai’s transcription can often distinguish different voices. In the editor, you can edit speaker labels if needed. If your video is a conversation, simply click a caption line and tag the speaker name (e.g., “Host:” or “Guest:”). Proper naming helps ensure clarity in multi-person videos."
  },
  {
    id: "34",
    question: "34. Can Capsai generate transcripts (text files)? ",
    answer: "Yes. Along with subtitle files, you can export a plain TXT transcript of your video’s speech. This is handy for blog posts or SEO. The TXT export strips time codes and formatting, leaving just the spoken words."
  },
  {
    id: "35",
    question: "35. Can I subtitle audio-only files?",
    answer: "Absolutely. Capsai accepts audio files (MP3, WAV, etc.) just like videos. Upload your podcast or interview audio, and Capsai will produce captions/text from it. Then style and export them as needed."
  },
  {
    id: "36",
    question: "36. How does Capsai handle noisy audio?",
    answer: "Capsai’s AI includes noise-cancellation and is trained on diverse audio samples. It filters out background sounds (like traffic or chatter) and focuses on the primary speakers. The result is clean, accurate captions even from less-than-perfect recordings. You’ll typically need fewer edits than with many other tools."
  },
  {
    id: "37",
    question: "37. Do captions really increase watch-time?",
    answer: "Yes. By displaying text, you keep the viewer’s eyes and ears engaged. Silent viewers (often 85% of mobile viewers) can still follow along. This inclusivity and clarity translate to longer views. Many users see watch-time climb after adding captions."
  },
  {
    id: "38",
    question: "38. Are Capsai captions watermark-free?",
    answer: "Yes. Captions created with Capsai do not have any watermark logos. You get clean caption text. (The video editor itself has branding on the interface, but the captions you export are purely your style.)"
  },
  {
    id: "39",
    question: "39. Can I undo mistakes?",
    answer: "The editor is flexible. If you accidentally delete or change a subtitle line, you can revert it before saving. It’s a live editor, so you can always go back or edit again as many times as needed before finalizing."
  },
  {
    id: "40",
    question: "40. What happens after I export my captions?",
    answer: "Once exported, you’ll have caption files or a new video ready to publish. Upload the SRT/VTT file to your video platform or use the burned-in video. You can also save these files as an archive for your records or to use in future edits."
  },
  {
    id: "41",
    question: "41. Is customer support available?",
    answer: "Yes. We offer email support and a comprehensive Help Center with guides. Paid plan users get priority support, meaning faster response times and dedicated help for any issues."
  },
  {
    id: "42",
    question: "42. How can I try Capsai?",
    answer: "Get started instantly. Go to Capsai.co, sign up for a free account (no credit card needed), and upload any video to generate subtitles. The intuitive interface guides you through each step. Within minutes you can see improved accessibility and SEO results."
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
