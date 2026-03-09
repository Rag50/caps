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
  {
    id: "item-13",
    question: "What is an Instagram Reels Downloader?",
    answer:
      "An Instagram Reels Downloader is a tool that allows you to save Instagram Reels videos directly to your device using a public Reel URL."
  },
  {
    id: "item-14",
    question: "How do I download Instagram Reels?",
    answer:
      "Copy the Reel link, paste it into Capsai’s Instagram Reels Downloader, and click Download. Your Instagram Reel will be saved instantly."
  },
  {
    id: "item-15",
    question: "Is this Instagram Reels Downloader free?",
    answer:
      "Yes. Our Instagram Reels Downloader is completely free with unlimited downloads."
  },
  {
    id: "item-16",
    question: "Do I need to log in?",
    answer:
      "No login is required to use our Instagram Reels Downloader."
  },
  {
    id: "item-17",
    question: "Is it safe to download Instagram Reels?",
    answer:
      "Yes, for personal use. Always respect copyright and creator rights when downloading Instagram Reels videos."
  },
  {
    id: "item-18",
    question: "Can I download Instagram Reels with music?",
    answer:
      "You can download the Reel video which includes the audio as part of the MP4 file. Always respect music copyright when reusing audio."
  },
  {
    id: "item-19",
    question: "Can I download Reels from private Instagram accounts?",
    answer:
      "No. The downloader only works with public Reels. Private account content cannot be accessed or downloaded."
  },
  {
    id: "item-20",
    question: "What file formats are supported?",
    answer:
      "Downloads are provided as MP4 video files. If you need audio only (MP3), use a separate conversion tool after downloading the MP4."
  },
  {
    id: "item-21",
    question: "Can I download Instagram Reels on iPhone?",
    answer:
      "Yes. The Instagram Reels Downloader works in mobile Safari and other iOS browsers — the video will save to your Photos app if your browser allows it."
  },
  {
    id: "item-22",
    question: "Can I download multiple Reels at once?",
    answer:
      "Our web interface is optimized for single Reel downloads. For bulk workflows, contact Capsai support about automation or API options."
  },
  {
    id: "item-23",
    question: "Does Capsai store the videos I download?",
    answer:
      "No. Capsai fetches public Reels on demand and does not store user downloads long-term. Minimal logs may be retained for abuse prevention as per the privacy policy."
  },
  {
    id: "item-24",
    question: "Will downloaded videos have a watermark?",
    answer:
      "No — downloads from Capsai are delivered without added watermarks. The original creator’s overlays, if any, will remain as part of the video."
  },
  {
    id: "item-25",
    question: "Can I convert downloaded Reels to MP3?",
    answer:
      "Capsai focuses on video downloads (MP4). To extract audio (MP3), use a separate converter or audio extraction tool after downloading the MP4."
  },
  {
    id: "item-26",
    question: "Is there a size or length limit for downloads?",
    answer:
      "There is no hard limit on number of downloads. File size depends on the original Reel length and quality; very large files may be limited by browser or device storage."
  },
  {
    id: "item-27",
    question: "Why is my Reel not downloading (error: Reel not found)?",
    answer:
      "Possible causes include: the Reel was deleted, the URL is private, or the Reel is region-blocked. Double-check the URL and ensure the Reel is public and still available."
  },
  {
    id: "item-28",
    question: "Can I repost downloaded Reels on my profile?",
    answer:
      "Downloading for personal use is allowed, but reposting or monetizing content without the creator's permission may violate copyright and Instagram’s terms."
  },
  {
    id: "item-29",
    question: "Does the tool work with Instagram on desktop?",
    answer:
      "Yes. You can copy the Reel URL from Instagram on desktop and paste it into Capsai’s Instagram Reels Downloader to save the video to your computer."
  },
  {
    id: "item-30",
    question: "What should I do if I see a broken download link?",
    answer:
      "Try refreshing the page, re-copying the URL, or testing another Reel. If the issue persists, contact Capsai support with the Reel URL and error details."
  },
  {
    id: "item-31",
    question: "Are there regional restrictions for downloading Reels?",
    answer:
      "Capsai fetches public Reels globally, but some content may be region-restricted by Instagram or the creator; in such cases the Reel may not be downloadable."
  },
  {
    id: "item-32",
    question: "How long does it take to download a Reel?",
    answer:
      "Download time depends on file size and internet speed. Most Reels download within seconds on a stable connection."
  },
  {
    id: "item-33",
    question: "Can I use Capsai’s Reels downloader for commercial purposes?",
    answer:
      "Not without permission. If you plan to use downloaded Reels commercially, obtain rights from the content owner before publishing or monetizing."
  },
  {
    id: "item-34",
    question: "Does Capsai offer an API for Reels downloads?",
    answer:
      "Developer tools and integrations may be available for select partners. Contact Capsai to learn about API access for automated Reels downloads."
  },
  {
    id: "item-35",
    question: "How do I report copyright infringement or request a takedown?",
    answer:
      "If you're the content owner and want content removed, use the Contact page to submit a DMCA request with proof of ownership. Standard takedown procedures are followed."
  },
  {
    id: "item-36",
    question: "How do I contact support for issues with the Instagram Reels Downloader?",
    answer:
      "Use the Contact page to send the Reel URL and a brief description of the problem. The support team will respond as soon as possible."
  }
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
                  className={`w-5 h-5 transition-transform text-gray-400 ml-2 ${openItem === faq.id ? "rotate-180" : ""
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
