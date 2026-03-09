import Image from 'next/image';
import React from 'react';

export default function Downloader() {
    return (
        <section className="py-16 md:py-24 px-8 w-full">
            <div className="max-w-6xl mx-auto flex flex-col gap-16 md:gap-24">
                {/* Section 1: Image Left, Text Right */}
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-20">
                    <div className="w-full md:w-1/2 flex justify-center">
                        <Image
                            src="/assets/instadownloader-image/WhyCapsai’sInstagramReelsDownloaderisBetter.avif"
                            alt="Why Capsai's Instagram Reels Downloader is Better"
                            width={600}
                            height={600}
                            className="rounded-3xl object-cover w-full h-auto max-w-md md:max-w-full shadow-sm"
                        />
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col">
                        <h2 style={{ fontFamily: 'Anton, sans-serif' }} className="text-3xl md:text-4xl font-extralight text-gray-900 mb-6 leading-tight">
                            Why Capsai’s Instagram Reels Downloader is Better
                        </h2>
                        <p className="text-gray-500 text-sm text-left">
                            Capsai’s Instagram Reels Downloader is better because the Capsai Instagram Reels Downloader delivers faster, cleaner, and higher-quality results than other Reels downloaders. Our Instagram Reels Downloader preserves original HD quality so you can download Instagram Reels in full resolution. The Capsai Instagram Reels Downloader is a no-login Reels downloader that provides watermark-free downloads - choose Capsai to download Instagram Reels without hassles. Use the Instagram Reels Downloader from Capsai to download Instagram Reels quickly and securely on any device. This Instagram Reels Downloader is free, unlimited, and built for speed - download Instagram Reels instantly. The Capsai Instagram Reels Downloader outperforms other Reels downloaders on speed: fast Instagram Reels downloads, reliable Instagram Reels downloads, and consistent Instagram Reels downloads every time. Whether you want to download Instagram Reels to save a tutorial, archive a post, or collect inspiration, Capsai’s Instagram Reels Downloader makes it simple to download Reels videos. Capsai’s Instagram Reels Downloader is optimized for mobile and desktop so you can download Instagram Reels on Android, iPhone, tablet, or desktop. If you need a dependable Reels downloader to download Instagram Reels for personal use, the Capsai Instagram Reels Downloader gives you HD, no-watermark, no-login downloads that other Instagram Reels Downloader tools don't match. Try Capsai’s Instagram Reels Downloader to download Instagram Reels now - the easiest way to download Instagram Reels with a trusted Reels downloader.
                        </p>
                    </div>
                </div>

                {/* Section 2: Text Left, Image Right */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-20">
                    <div className="w-full md:w-1/2 flex justify-center">
                        <Image
                            src="/assets/instadownloader-image/MorereasonsCapsai’sInstagramReelsDownloaderisBetter.avif"
                            alt="More reasons Capsai's Instagram Reels Downloader is Better"
                            width={600}
                            height={600}
                            className="rounded-3xl object-cover w-full h-auto max-w-md md:max-w-full shadow-sm"
                        />
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col">
                        <h2 style={{ fontFamily: 'Anton, sans-serif' }} className="text-3xl md:text-4xl font-extralight text-gray-900 mb-6 leading-tight">
                            More reasons Capsai’s Instagram Reels Downloader is Better
                        </h2>
                        <p className="text-gray-500 text-sm text-left">
                            Beyond speed and quality, Capsai’s Instagram Reels Downloader stands out as a superior Reels downloader because the Capsai Instagram Reels Downloader protects user privacy while making it effortless to download Instagram Reels. Our Instagram Reels Downloader does not request Instagram credentials - the Capsai Instagram Reels Downloader only accesses public Reels so you can safely download Instagram Reels without sharing personal data. The Capsai Instagram Reels Downloader also integrates a clean interface and minimal ads so you can download Instagram Reels without distractions. For creators and casual users alike, this Instagram Reels Downloader supports bulk-style workflows - quickly download Instagram Reels you own or have permission to save. The Capsai Instagram Reels Downloader provides device-optimized downloads so you can download Instagram Reels on mobile or desktop with the same HD output. If you're comparing Reels downloader tools, choose the Capsai Instagram Reels Downloader for privacy-first, reliable, and fast Instagram Reels downloads. Download Instagram Reels with Capsai and enjoy a Reels downloader that is free, fast, and focused on quality and privacy.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}