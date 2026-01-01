import React, { useState } from "react";

const faqData = [
  {
    id: "item-1",
    question: "What is an Instagram video downloader?",
    answer:
      "An Instagram video downloader is a free online tool that lets you save Instagram videos videos to your device for offline viewing. Simply enter the video’s link into the tool and it fetches the video file (in MP4 format) so you can watch or reuse it later. This helps casual users, marketers, and influencers archive or repurpose engaging videos content on any device.",
  },
  {
    id: "item-2",
    question: "How do I download an Instagram video?",
    answer:
      "t’s easy: copy the video’s share URL, paste it into the downloader, and hit Download. For example, open the Instagram video, tap the three-dot menu, choose “Copy Link,” then paste that link into our tool’s input box Finally, click the Download button – the video will be saved in HD quality to your device. (On most browsers this goes to your default Downloads folder.)",
  },
  {
    id: "item-3",
    question: "Where do the downloaded videos go?",
    answer:
      "Once downloaded, the videos file is saved directly to your device’s default download folder. On smartphones this is usually your “Downloads” directory, and on PCs it’s your browser’s Download folder. You can then move or rename the file as you like.",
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
      "Yes – our downloader works on any platform or browser. You can use it from a desktop PC, laptop, tablet, or smartphone. It’s fully mobile-friendly: simply open your phone’s browser, paste the link, and download. This cross-platform support ensures you can save videos whenever and wherever you want.",
  },
  {
    id: "item-7",
    question: "Are there any download limits?",
    answer:
      "No fixed limits. You can download as many videos as you like. Our service is intended to be unlimited, just like other tools that advertise “unlimited Instagram video downloads”. We only ask users to use it fairly. In practice, you should be able to download videos one after another without being blocked.",
  },
  {
    id: "item-8",
    question: "What about video quality and format?",
    answer:
      "Our downloader preserves the video’s original quality. The video is saved as an MP4 file in the highest available resolution. For example, if the video was uploaded in HD (1080p), you’ll get an HD download. If the original was lower quality, the download will match that. We do not compress or downscale the video. (Some tools even let you extract MP3 audio – we focus on full video MP4 downloads.)",
  },
  {
    id: "item-9",
    question: "Will the downloaded video have a watermark?",
    answer:
      "No. Like our reference tool Vidfly, we provide watermark-free downloads. The saved video is exactly the same content without any extra logos, captions, or Instagram branding. This means you can watch or edit the video without any overlay.",
  },
  {
    id: "item-10",
    question: "Are there any ads or pop-ups?",
    answer:
      "None at all. We intentionally keep our interface clean and ad-free. You won’t be forced to watch ads or deal with pop-up windows. This contrasts with many free tools that litter the page with ads. Our priority is a smooth user experience, so you can focus on downloading your videos without distractions.",
  },
  {
    id: "item-11",
    question: "Is it legal to download Instagram videos?",
    answer:
      "Generally, yes for personal use. Instagram’s terms forbid reposting or selling content without permission, but downloading for your own offline use (for example, inspiration or archiving) is typically allowed. In short: you can save videos you enjoy, but be careful not to violate copyrights. Do not redistribute or publicly share anyone’s content without their consent. Always respect the original creator’s rights and Instagram’s rules.",
  },
  {
    id: "item-12",
    question: "Why should I use this downloader instead of others?",
    answer:
      "Our tool stands out by being free, ad-free, and feature-rich. Unlike many competitors, we don’t show ads or require logins, and our downloads never have watermarks. We also add extra value with our subtitle service, allowing instant captioning of videos. In short, you get high-quality HD videos without hassle – perfect for social media managers, creators, or anyone who wants a smooth, professional download experience.",
  },
  {
    id: "item-13",
    question: "Can I use this tool to download Reels?",
    answer:
      "Yes, the downloader supports Instagram Reels as well as regular videos.",
  },
  {
    id: "item-14",
    question: "Do I need to log in to Instagram?",
    answer:
      "No. You only need the public link of the post. No account or password is required.",
  },
  {
    id: "item-15",
    question: "Can I download videos from private Instagram accounts?",
    answer:
      "No. Videos from private accounts cannot be downloaded through public tools.",
  },
  {
    id: "item-16",
    question: "Can I download Instagram Stories or Highlights?",
    answer:
      "You can download public Story Highlights. Live videos after streaming generally cannot be downloaded.",
  },
  {
    id: "item-17",
    question: "Does the downloader store my videos or data?",
    answer:
      "No. We do not collect user data or store download history.",
  },
  {
    id: "item-18",
    question: "Can I download on iPhone or Android?",
    answer:
      "Yes. Use any browser such as Safari or Chrome, paste the link, and download directly to your device.",
  },
  {
    id: "item-19",
    question: "Why is the video not downloading?",
    answer:
      "Check if the post is public, the link is correct, the video still exists, or try another browser or device.",
  },
  {
    id: "item-20",
    question: "How do I copy an Instagram video link?",
    answer:
      "Tap the three dots on the post and choose Copy Link on mobile or copy the URL from the address bar on desktop.",
  },
  {
    id: "item-21",
    question: "Can I download IGTV videos?",
    answer:
      "Yes, IGTV videos are supported just like normal video posts and Reels.",
  },
  {
    id: "item-22",
    question: "Does this work on PC and Mac?",
    answer:
      "Yes, it works in any web browser on Windows, macOS, and Linux without software installation.",
  },
  {
    id: "item-23",
    question: "Will the audio be included with the video?",
    answer:
      "Yes. Videos are downloaded with original sound included.",
  },
  {
    id: "item-24",
    question: "Can I download multiple videos at once?",
    answer:
      "Currently downloads are processed one link at a time.",
  },
  {
    id: "item-25",
    question: "Can I reupload a downloaded video?",
    answer:
      "Only with the creator’s permission. Otherwise, it may violate copyright laws and Instagram policies.",
  },
  {
    id: "item-26",
    question: "Does it work if I use VPN?",
    answer:
      "Yes. It works normally with VPN as long as your connection is stable.",
  },
  {
    id: "item-27",
    question: "Do downloaded videos expire?",
    answer:
      "No, once downloaded the file stays on your device until you delete it.",
  },
  {
    id: "item-28",
    question: "Can I download Instagram carousel posts?",
    answer:
      "Yes, you can download videos or photos from carousel posts using their link.",
  },
  {
    id: "item-29",
    question: "What should I do if the video plays instead of downloading?",
    answer:
      "Right-click or long-press the video and choose Save video as to force download.",
  },
  {
    id: "item-30",
    question: "Is any software installation required?",
    answer:
      "No installation or extension is required. Everything works online in your browser.",
  },
  {
    id: "item-31",
    question: "In what format are Instagram videos downloaded?",
    answer:
      "All videos are downloaded in MP4 format, compatible with all devices.",
  },
  {
    id: "item-32",
    question: "Can businesses use this tool?",
    answer:
      "Yes, marketers and social media managers use it for research and archiving. Always respect creator rights.",
  },
  {
    id: "item-33",
    question: "Can I download full-HD Reels?",
    answer:
      "Yes, Reels are saved in the highest quality available, typically 720p or 1080p.",
  },
  {
    id: "item-34",
    question: "Can I download only audio from Instagram videos?",
    answer:
      "The tool currently focuses on MP4 video downloads. Audio-only extraction is not supported.",
  },
  {
    id: "item-35",
    question: "Is my privacy protected?",
    answer:
      "Yes. You remain anonymous and no personal information is required.",
  },
  {
    id: "item-36",
    question: "What content can be downloaded?",
    answer:
      "Any public Instagram video post, Reel, IGTV, or carousel containing video.",
  },
  {
    id: "item-37",
    question: "Can I save Instagram profile pictures?",
    answer:
      "Some tools support profile photo download. Our main tool focuses on video downloads.",
  },
  {
    id: "item-38",
    question: "Does it support older Instagram app versions or Instagram Lite?",
    answer:
      "Yes. As long as you can copy the post link, the downloader will work.",
  },
  {
    id: "item-39",
    question: "Will downloaded videos keep captions or comments?",
    answer:
      "No. Only the video file is downloaded. Captions and comments are not included.",
  },
  {
    id: "item-40",
    question: "Does it work for Reels with music?",
    answer:
      "Yes. Reels with music download with audio included in the MP4 file.",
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
