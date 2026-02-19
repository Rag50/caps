"use client";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from 'react';

const testimonials = [
    {
        id: 1,
        headline: '“Best subtitle generator I’ve used!”',
        text: "Capsai makes adding subtitles effortless. I upload once and my subtitles are ready in seconds. The subtitle timing is accurate, and editing subtitles takes barely any time. This subtitle tool saves me hours every week.",
        author: "Shadow S",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 2,
        headline: '“My subtitles look professional now!”',
        text: "Before Capsai, my subtitles were messy and out of sync. Now the subtitles are clean, styled perfectly, and export in SRT or burned-in format. The subtitle accuracy is honestly impressive.",
        author: "Kirthi Jacob",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 3,
        headline: '“Subtitles boosted my reach instantly.”',
        text: "Adding subtitles to my Shorts completely changed my engagement. The subtitles keep viewers watching even on mute. This subtitle generator helped my videos rank better and perform better.",
        author: "Ravi Singh",

        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 4,
        headline: '“Accurate subtitles even with noise!”',
        text: "I record outdoors a lot, and most subtitle tools fail. Capsai still generates clear subtitles even with background noise. The subtitle correction feature makes fixing words super easy.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 5,
        headline: '“Hindi subtitles work perfectly.”',
        text: "I needed Hindi subtitles and Hinglish subtitles for my audience. Capsai generates subtitles in both formats without issues. The subtitle translation feature is a game changer for Indian creators.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 6,
        headline: '“Subtitles in seconds - literally!”',
        text: "I upload my video and the subtitles appear almost instantly. Editing subtitles, styling subtitles, and exporting subtitle files takes just a few clicks. This subtitle workflow is incredibly smooth.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 7,
        headline: '“The subtitle export options are amazing.”',
        text: "I can export subtitles as SRT, VTT, or burned-in MP4. The subtitle files are always properly synced. I’ve never had subtitle timing issues since switching to Capsai.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 8,
        headline: '“Subtitles improved my SEO.”',
        text: "After adding subtitles and publishing transcripts, my videos started ranking better. The subtitle text helps search engines understand my content. This subtitle generator truly supports video SEO.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 9,
        headline: '“Batch subtitles saved my team hours.”',
        text: "We process multiple videos daily, and Capsai’s batch subtitle generation is incredibly fast. Managing subtitle templates and subtitle styling across projects keeps our branding consistent.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 10,
        headline: '“The easiest subtitle editor online.”',
        text: "I’ve tried many subtitle tools, but this subtitle editor is the simplest. Adjusting subtitle timing, fixing subtitle text, and customizing subtitle design feels effortless.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 11,
        headline: '“Finally, subtitles that are actually accurate.”',
        text: "I’ve tried multiple subtitle tools, but Capsai delivers the most accurate subtitles every time. The subtitle timing is perfect, and correcting subtitles takes seconds. This subtitle generator truly stands out.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 12,
        headline: '“Subtitles made my videos look premium.”',
        text: "Adding styled subtitles instantly upgraded my content. The subtitle animations and subtitle design options give my videos a professional feel. I can’t post without subtitles anymore.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 13,
        headline: '“The fastest auto subtitle generator online.”',
        text: "Capsai generates subtitles almost instantly. I upload once, review the subtitles, and export my subtitle file in SRT or MP4 format. The subtitle workflow is smooth and reliable.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 14,
        headline: '“Subtitles helped my YouTube growth.”',
        text: "After consistently adding subtitles to my YouTube videos, I saw better engagement and longer watch time. The subtitles make my content accessible and SEO-friendly at the same time.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 15,
        headline: '“Editing subtitles is unbelievably easy.”',
        text: "The subtitle editor is intuitive and clean. Adjusting subtitle timing, fixing subtitle text, and exporting subtitle formats is effortless. This is the easiest subtitle tool I’ve used.",
        author: "Manoj",

        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
];

export default function TestimonialSubtitle() {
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