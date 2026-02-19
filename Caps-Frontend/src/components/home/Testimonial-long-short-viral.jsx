"use client";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from 'react';

const testimonials = [
    {
        id: 1,
        headline: 'Best Long Video to Short Video AI Free Tool I’ve Used',
        text: "CapsAI is hands down the best long video to short video AI free tool I’ve tried. I upload a 45-minute webinar and within minutes, the AI video clipping tool generates multiple high-quality clips AI ready for Instagram and YouTube Shorts. If you want to create AI clips without spending hours editing, this is the clip AI platform to use.",
        author: "Shadow S",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 2,
        headline: 'Perfect AI Video Clipping Tool for Content Creators',
        text: "As a YouTube creator, I needed a reliable AI video clipping tool that could convert long video to short video automatically. CapsAI makes it effortless to create AI clips with captions, auto-formatting, and zero watermark. This long video to short video converter saves me at least 10 hours every week.",
        author: "Kirthi Jacob",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 3,
        headline: 'Clip AI That Actually Finds Viral Moments',
        text: "Most clip AI tools just randomly cut videos, but CapsAI’s AI clips maker actually finds engaging moments. I tested multiple long video to short video AI free tools, and this one delivers the best results. If you want to create AI clips optimized for Shorts and Reels, CapsAI is the real deal.",
        author: "Ravi Singh",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 4,
        headline: 'Best Long Video to Short Video Converter for Indian Creators',
        text: "I was searching for a long video to short video AI free solution that works well for Indian audiences. CapsAI not only helps create AI clips but also supports captions in regional languages. This AI video clipping tool is perfect for creators targeting Tier 2 and Tier 3 markets.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 5,
        headline: 'Create AI Clips in Minutes - No Editing Skills Needed',
        text: "I’m not a professional editor, but CapsAI makes it easy to create AI clips from any long video. The AI video clipping tool automatically trims silence, adds captions, and formats vertically. If you need a clip AI solution that converts long video to short video fast, this is it.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 6,
        headline: 'The Only Long Video to Short Video AI Free Tool I Recommend',
        text: "After testing multiple AI clips maker platforms, CapsAI stands out as the best long video to short video AI free software. It generates multiple clips AI style in seconds and allows customization. This AI video clipping tool helps me repurpose podcasts into viral shorts effortlessly.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 7,
        headline: 'Clip AI That Boosted My Engagement by 3X',
        text: "After testing multiple AI clips maker platforms, CapsAI stands out as the best long video to short video AI free software. It generates multiple clips AI style in seconds and allows customization. This AI video clipping tool helps me repurpose podcasts into viral shorts effortlessly.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 8,
        headline: 'Best AI Clips Maker for Agencies',
        text: "As a marketing agency, we needed a scalable AI video clipping tool to create AI clips for clients. CapsAI allows us to turn one long video into 10+ short videos instantly. If you're looking for a professional long video to short video AI free platform, this is the best clip AI option available.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 9,
        headline: 'Easy Way to Create AI Clips for Shorts and Reels',
        text: "CapsAI is the easiest way to create AI clips from webinars, interviews, and tutorials. The long video to short video AI free workflow is seamless - upload, generate, export. This AI video clipping tool is perfect for YouTube Shorts, Instagram Reels, and TikTok.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 10,
        headline: 'Game-Changing AI Video Clipping Tool',
        text: "If you want to create AI clips without manual editing, CapsAI is the ultimate long video to short video converter. It’s the best clip AI software for repurposing content at scale. I’ve used many AI clips maker tools, but none match the speed and accuracy of this AI video clipping tool.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
];

export default function Testimonaillongshortviral() {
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
                                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-6">
                                        {item.headline}
                                    </h3>
                                    <p className="text-gray-500 text-sm md:text-[15px] mb-8">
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