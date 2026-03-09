import Image from 'next/image';
import React from 'react';

export default function Whyuse() {
    const features = [
        {
            icon: "/assets/instadownloader-image/01.avif",
            title: "100% Free & Unlimited:",
            description: "Use our Instagram Reels Downloader without limits."
        },
        {
            icon: "/assets/instadownloader-image/02.avif",
            title: "HD Quality:",
            description: "Download Instagram Reels in original HD resolution."
        },
        {
            icon: "/assets/instadownloader-image/03.avif",
            title: "No Watermark:",
            description: "Clean Instagram Reels downloads with no watermark added."
        },
        {
            icon: "/assets/instadownloader-image/04.avif",
            title: "No Login Required:",
            description: "No Instagram account or password needed."
        },
        {
            icon: "/assets/instadownloader-image/05.avif",
            title: "Fast & Secure:",
            description: "Safe Instagram Reels video downloader with instant processing."
        },
        {
            icon: "/assets/instadownloader-image/06.avif",
            title: "Cross-Device Support:",
            description: "Works on Android, iPhone, Windows, Mac."
        }
    ];

    return (
        <section className="py-24 px-4 md:px-8 w-full bg-white">
            <h2 style={{ fontFamily: 'Anton, sans-serif' }} className="text-3xl md:text-4xl lg:text-5xl font-extralight text-center mb-16 text-gray-900">
                Why Use Our Instagram Reels Downloader?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 px-4 sm:px-6 max-w-5xl mx-auto">
                {features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-start">
                        <div className="mb-4">
                            <Image
                                src={feature.icon}
                                alt={feature.title}
                                width={35}
                                height={35}
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-xl font-bold mb-3 text-gray-900">
                            {feature.title}
                        </h3>

                        <p className="text-gray-500 text-sm">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}