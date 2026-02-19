"use client";
import React, { useRef, useEffect, useState } from "react";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
    {
        id: 1,
        headline: "“Best AI Clip Cutter for YouTube Creators”",
        text: "As a full-time YouTuber, I struggled turning long videos into Shorts consistently. CapsAI’s AI clip cutter automatically finds the best moments and formats them perfectly for vertical platforms. I now create 10+ clips from one video in minutes. It easily saves me 8–12 hours every week.",
        author: "Shadow S",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 2,
        headline: '“Turned My Podcasts Into Viral Shorts”',
        text: "I use CapsAI’s clip cutter to repurpose my 1-hour podcast episodes into bite-sized clips. The AI detects high-engagement moments better than I could manually. The captions and auto-formatting make it ready for Instagram and TikTok instantly.",
        author: "Kirthi Jacob",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 3,
        headline: '“From Long Videos to Shorts in Seconds”',
        text: "CapsAI is the most reliable AI video clipping tool I’ve used. I just paste my YouTube link, and the clip cutter suggests ready-to-post clips. No watermark and super clean output. Game changer for creators.",
        author: "Ravi Singh",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 4,
        headline: '“Perfect for Coaches & Educators”',
        text: "As an online educator, I use CapsAI’s clip cutter to break down long lectures into short educational snippets. It helps me stay active on social media without spending hours editing.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 5,
        headline: '“Increased My Reels Reach by 3X”',
        text: "I started using CapsAI’s clip cutter to consistently post short clips from my YouTube content. Within weeks, my Instagram Reels reach tripled. The AI highlights are surprisingly accurate.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 6,
        headline: '“No Editing Skills Needed”',
        text: "I’m not a professional editor, but CapsAI’s AI clip cutter makes me feel like one. Everything is automated — clipping, captions, formatting. I just review and post.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 7,
        headline: '“Saved My Agency So Much Time”',
        text: "We manage multiple clients, and CapsAI’s clip cutter helps us produce bulk short-form content effortlessly. The batch clip feature alone is worth it.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 8,
        headline: 'Best Long Video to Short Video Converter',
        text: "CapsAI converts long videos to short clips automatically without losing quality. The clip cutter keeps HD clarity and exports platform-ready formats instantly.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 9,
        headline: '“Finally, an AI Clip Cutter That Works”',
        text: "I’ve tried multiple tools, but CapsAI’s clip cutter actually understands context and engagement. The suggested cuts feel intentional, not random.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 10,
        headline: '“Content Repurposing Made Effortless”',
        text: "CapsAI’s AI clip cutter is now part of my weekly workflow. One long video gives me 8–12 Shorts. It’s the easiest way to stay consistent across platforms.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
];

export default function Testimonialclipscutter() {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScrollPosition = () => {
        const el = scrollRef.current;
        if (!el) return;

        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        checkScrollPosition();
        el.addEventListener("scroll", checkScrollPosition);

        return () => el.removeEventListener("scroll", checkScrollPosition);
    }, []);

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
        }
    };

    return (
        <div className="relative flex flex-col items-center justify-center w-full py-8 pl-4 font-sans bg-white md:py-9">
            <h2
                className="text-4xl md:text-5xl text-gray-900 mb-6"
                style={{ fontFamily: "Anton, sans-serif" }}
            >
                Trusted by 10,000 + Creators Across Globe
            </h2>
            <div className="relative w-[95%] max-w-[1400px] mx-auto">
                <div className="relative overflow-hidden">
                    <div
                        ref={scrollRef}
                        className="flex items-stretch space-x-8 overflow-x-auto pb-8 pt-4 scroll-smooth scrollbar-hide px-2"
                    >
                        {testimonials.map((item, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                className="flex-shrink-0 w-[85vw] md:w-[320px] bg-gray-100 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between relative"
                            >
                                {/* Content Section */}
                                <div>
                                    <h3 className="text-xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                                        {item.headline}
                                    </h3>
                                    <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed mb-8">
                                        {item.text}
                                    </p>
                                </div>

                                {/* Bottom Section: User Info & Quote */}
                                <div className="flex items-end justify-between mt-2">
                                    <div className="flex items-center gap-3">

                                        {/* Avatar Image Section */}
                                        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative">
                                            <Image
                                                src={item.avatar}
                                                alt={item.author}
                                                fill
                                                className="object-cover"
                                                sizes="40px"
                                            />
                                        </div>

                                        <div className="flex flex-col items-start">
                                            {/* Star Ratings */}
                                            <div className="flex mb-1 space-x-0.5">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <Star key={i} className="size-4 text-[#FF9D00] fill-[#FF9D00]" />
                                                ))}
                                            </div>
                                            <span className="text-sm font-bold text-gray-900">
                                                {item.author}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Quote Icon */}
                                    <div className="-translate-y-12">
                                        <FormatQuoteIcon style={{ fontSize: '70px', color: '#FF9D00' }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Desktop Scroll Buttons */}
                <button
                    onClick={scrollLeft}
                    disabled={!canScrollLeft}
                    className={`hidden md:flex absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 rounded-full p-3 transition
    ${canScrollLeft ? "bg-white shadow-lg hover:scale-105" : "bg-gray-200 cursor-not-allowed opacity-50"}
  `}
                >
                    <ChevronLeft className="w-5 h-5 text-black" />
                </button>


                <button
                    onClick={scrollRight}
                    disabled={!canScrollRight}
                    className={`hidden md:flex absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 rounded-full p-3 transition
    ${canScrollRight ? "bg-white shadow-lg hover:scale-105" : "bg-gray-200 cursor-not-allowed opacity-50"}
  `}
                >
                    <ChevronRight className="w-5 h-5 text-black" />
                </button>
            </div>

            {/* Floating Emojis */}
            <div className="absolute top-[8%] right-[5%] md:top-[15%] md:right-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
                <img loading="lazy" decoding="async"
                    src="https://cdn.capsai.co/heart.png"
                    alt="Heart Emoji"
                    className="object-contain w-full h-full"
                />
            </div>

            <div className="absolute bottom-[10%] left-[15%] md:bottom-[15%] md:left-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
                <img loading="lazy" decoding="async"
                    src="https://cdn.capsai.co/thumb.png"
                    alt="Thumbs Up Emoji"
                    className="object-contain w-full h-full"
                />
            </div>

            {/* Styles */}
            <style jsx global>{`
        .float-emoji {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-25px);
          }
        }

        /* Hide Scrollbar */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </div>
    );
}