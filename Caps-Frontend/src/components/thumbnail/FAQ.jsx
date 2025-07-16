import React, { useState } from "react";

const faqData = [
  {
    id: "item-1",
    question: "What is a YouTube Thumbnail Downloader?",
    answer:
      "A YouTube Thumbnail Downloader is a free online tool that lets you extract and download the thumbnail images of any public YouTube video in high resolution. Just paste the video link, and you’ll get access to HD, SD, and other available thumbnail sizes instantly.",
  },
  {
    id: "item-2",
    question: "How can I download a YouTube video thumbnail using Capsai?",
    answer:
      "Simply copy the URL of the YouTube video, paste it into the input field on this page, and click the 'Download Thumbnail' button. Our tool will instantly fetch all available thumbnail sizes that you can preview and save.",
  },
  {
    id: "item-3",
    question: "Do I need to sign up or install anything to use this tool?",
    answer:
      "No, there’s no sign-up, login, or installation required. The Capsai YouTube Thumbnail Downloader works completely online and is free to use without any limitations.",
  },
  {
    id: "item-4",
    question: "4. Can I download thumbnails in HD quality?",
    answer:
      "Yes! Our tool fetches the highest quality thumbnails available for the video, including Full HD (1280x720) and 480p resolutions. You can download both standard and high-quality versions depending on what YouTube provides.",
  },
  {
    id: "item-5",
    question: "Is it legal to download YouTube thumbnails?",
    answer:
      "Downloading thumbnails is allowed for personal or fair use purposes such as research, commentary, education, or thumbnails for reaction videos. However, always ensure you respect copyright and content ownership when using them.",
  },
  {
    id: "item-6",
    question: "Does this tool work for private or age-restricted videos?",
    answer:
      "No, our downloader only works with publicly available YouTube videos. Private, age-restricted, or region-blocked content cannot be accessed for thumbnail extraction due to YouTube’s privacy settings.",
  },
  {
    id: "item-7",
    question: "Can I use these thumbnails in my own videos or content?",
    answer:
      "You can use thumbnails for personal use, inspiration, or design references. For commercial or public use, it’s best to create your own thumbnails or seek permission from the original content owner to avoid copyright infringement.",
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
