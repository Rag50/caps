import React, { useState } from "react";

const faqData = [
  {
    id: "item-1",
    question: "How can I download a YouTube Shorts video?",
    answer:
      "To download a YouTube Shorts video, simply copy the Shorts video URL from YouTube, paste it into the input box above, click Download, and choose your preferred video quality. The video will instantly save to your device without needing any software or login.",
  },
  {
    id: "item-2",
    question: "Is this YouTube Shorts downloader free to use?",
    answer:
      "Yes! Our YouTube Shorts downloader is completely free and has no hidden charges. You don't need to create an account or download any app — just paste the link and start downloading.",
  },
  {
    id: "item-3",
    question: "What video quality can I download?",
    answer:
      "You can download Shorts in various resolutions, including 720p, 1080p, and 4K (if available). Our tool ensures the best possible quality is preserved during the download.",
  },
  {
    id: "item-4",
    question: "Can I download Shorts on my phone or tablet?",
    answer:
      "Absolutely. This tool works perfectly on all devices, including mobile phones and tablets. Just open the page in your browser, paste the link, and download the video directly to your gallery.",
  },
  {
    id: "item-5",
    question: "Do I need to install any app or register to use this tool?",
    answer:
      "No, you don't need to install anything or sign up. This is a completely browser-based tool that works instantly on desktop and mobile.",
  },
  {
    id: "item-6",
    question: "Can I save the Shorts video as audio (MP3)?",
    answer:
      "Yes! You can choose to extract just the audio from a YouTube Shorts video by selecting the MP3 option during download. It's quick and free.",
  },
  {
    id: "item-7",
    question: "Are there any limits on how many videos I can download?",
    answer:
      "No, there are no limits. You can download as many YouTube Shorts as you like — without ads, watermarks, or restrictions.",
  },
  {
    id: "item-8",
    question: "Is it legal to download YouTube Shorts?",
    answer:
      "Downloading Shorts for personal use is typically fine. However, we recommend you only download content that you own or have permission to use. Please respect copyright laws and YouTube's terms of service.",
  },
];

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
  <section className="w-full max-w-6xl px-2 py-12 mx-auto sm:px-6 lg:px-1">
    <div className="mb-8 text-center">
      <h2
        className="mb-2 text-3xl sm:text-4xl text-foreground dark:text-gray-300"
        style={{ fontFamily: 'Anton, sans-serif' }}
      >
        📌 Frequently Asked{" "}
        <span
          className="text-red-600 text-faq-accent dark:text-red-800"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Questions
        </span>
      </h2>
    </div>

    <div className="p-6 sm:p-8">
      <div className="w-full space-y-4">
        {faqData.map((faq, index) => (
          <div
            key={faq.id}
            className="px-4 py-2 transition-colors border-b rounded-lg border-faq-border sm:px-6 bg-[#F5F5F5] dark:bg-[#1A1A1A] hover:bg-faq-background dark:hover:bg-[#2A2A2A]"
          >
            <button
              className="flex items-center justify-between w-full font-medium text-left transition-colors sm:text-base text-foreground hover:text-faq-accent dark:text-white dark:hover:text-red-400"
              onClick={() => toggleItem(faq.id)}
            >
              <span
                className="mb-2 font-black text-md"
                style={{ fontFamily: 'gilroy, sans-serif' }}
              >{`${index + 1}. ${faq.question}`}</span>
              <svg
                className={`w-5 h-5 transition-transform text-gray-400 dark:text-gray-300 ml-2 ${
                  openItem === faq.id ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openItem === faq.id && (
              <div
                className="pt-2 pb-4 my-2 text-sm leading-relaxed sm:text-base text-muted-foreground dark:text-gray-300"
                style={{ fontFamily: 'gilroy, sans-serif' }}
              >
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);
};

export default FAQ;
