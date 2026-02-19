import React, { useState } from "react";

const faqData = [
  {
    id: "item-1",
    question: "What is an Instagram Reels downloader?",
    answer:
      "An Instagram Reels downloader is a free online tool that lets you save Instagram Reels videos to your device for offline viewing. Simply enter the Reel’s link into the tool and it fetches the video file (in MP4 format) so you can watch or reuse it later. This helps casual users, marketers, and influencers archive or repurpose engaging Reels content on any device.",
  },
  {
    id: "item-2",
    question: "How do I download an Instagram Reel?",
    answer:
      "t’s easy: copy the Reel’s share URL, paste it into the downloader, and hit Download. For example, open the Instagram Reel, tap the three-dot menu, choose “Copy Link,” then paste that link into our tool’s input box Finally, click the Download button – the video will be saved in HD quality to your device. (On most browsers this goes to your default Downloads folder.)",
  },
  {
    id: "item-3",
    question: "Where do the downloaded videos go?",
    answer:
      "Once downloaded, the Reels file is saved directly to your device’s default download folder. On smartphones this is usually your “Downloads” directory, and on PCs it’s your browser’s Download folder. You can then move or rename the file as you like.",
  },
  {
    id: "item-4",
    question: "Is the downloader safe to use?",
    answer:
      "Yes. Our downloader is 100% safe and secure - we do not require any login or personal data, and we do not store your downloaded content. All processing happens on our site; no malware or hidden scripts are involved. As with any tool, be sure you’re downloading content from reputable sites and avoid clicking suspicious ads or pop-ups.",
  },
  {
    id: "item-5",
    question: "Is this tool free? Do I need to sign up?",
    answer:
      "Absolutely. The service is completely free with no hidden fees or premium tier. You don’t need an account or any registration - just use the tool immediately. In fact, we pride ourselves on an ad-free, registration-free experience. (As noted by similar services, “No ads. No watermarks. No registration.) You only need the Instagram link to get started.",
  },
  {
    id: "item-6",
    question: "Can I use it on any device?",
    answer:
      "Yes – our downloader works on any platform or browser. You can use it from a desktop PC, laptop, tablet, or smartphone. It’s fully mobile-friendly: simply open your phone’s browser, paste the link, and download. This cross-platform support ensures you can save Reels whenever and wherever you want.",
  },
  {
    id: "item-7",
    question: "Are there any download limits?",
    answer:
      "No fixed limits. You can download as many Reels as you like. Our service is intended to be unlimited, just like other tools that advertise “unlimited Instagram video downloads”. We only ask users to use it fairly. In practice, you should be able to download reels one after another without being blocked.",
  },
  {
    id: "item-8",
    question: "What about video quality and format?",
    answer:
      "Our downloader preserves the Reel’s original quality. The video is saved as an MP4 file in the highest available resolution. For example, if the Reel was uploaded in HD (1080p), you’ll get an HD download. If the original was lower quality, the download will match that. We do not compress or downscale the video. (Some tools even let you extract MP3 audio – we focus on full video MP4 downloads.)",
  },
  {
    id: "item-9",
    question: "Will the downloaded video have a watermark?",
    answer:
      "No. Like our reference tool Vidfly, we provide watermark-free downloads. The saved Reel is exactly the same content without any extra logos, captions, or Instagram branding. This means you can watch or edit the video without any overlay.",
  },
  {
    id: "item-10",
    question: "Are there any ads or pop-ups?",
    answer:
      "None at all. We intentionally keep our interface clean and ad-free. You won’t be forced to watch ads or deal with pop-up windows. This contrasts with many free tools that litter the page with ads. Our priority is a smooth user experience, so you can focus on downloading your Reels without distractions.",
  },
  {
    id: "item-11",
    question: "Is it legal to download Instagram Reels?",
    answer:
      "Generally, yes for personal use. Instagram’s terms forbid reposting or selling content without permission, but downloading for your own offline use (for example, inspiration or archiving) is typically allowed. In short: you can save Reels you enjoy, but be careful not to violate copyrights. Do not redistribute or publicly share anyone’s content without their consent. Always respect the original creator’s rights and Instagram’s rules.",
  },
  {
    id: "item-12",
    question: "Why should I use this downloader instead of others?",
    answer:
      "Our tool stands out by being free, ad-free, and feature-rich. Unlike many competitors, we don’t show ads or require logins, and our downloads never have watermarks. We also add extra value with our subtitle service, allowing instant captioning of videos. In short, you get high-quality HD Reels without hassle – perfect for social media managers, creators, or anyone who wants a smooth, professional download experience.",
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
        <h2 className="mb-2 text-3xl sm:text-4xl text-foreground" style={{ fontFamily: 'Anton, sans-serif' }}>
          📌 Frequently Asked{" "}
          <span
                className="inline-block text-transparent bg-clip-text"
                style={{
                    backgroundImage:
                    'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: 'Anton, sans-serif'
                }}
                >
                Questions
            </span>
        </h2>
      </div>

        <div className="p-6 sm:p-8 dark:bg-black">
            <div className="w-full space-y-4">
                {faqData.map((faq, index) => (
                <div
                    key={faq.id}
                    className="px-4 py-2 transition-colors border-b rounded-lg border-faq-border sm:px-6 hover:bg-faq-background bg-[#F5F5F5] dark:bg-black"
                >
                    <button
                    className="flex items-center justify-between w-full font-medium text-left transition-colors sm:text-base text-foreground hover:text-faq-accent"
                    onClick={() => toggleItem(faq.id)}
                    >
                    <span className="mb-2 font-black text-md" style={{ fontFamily: 'gilroy, sans-serif' }}>{`${index + 1}. ${faq.question}`}</span>
                    <svg
                        className={`w-5 h-5 transition-transform text-gray-400 ml-2 ${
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
                    <div className="pt-2 pb-4 my-2 text-sm leading-relaxed sm:text-base text-muted-foreground" style={{ fontFamily: 'gilroy, sans-serif' }}>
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
