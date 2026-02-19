"use client";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from 'react';

const testimonials = [
    {
        id: 1,
        headline: '“Turned My Videos Into Perfect Captions”',
        text: "I use CapsAI's caption tool to auto-generate precise captions for every video. The caption timing is spot-on and the caption styling makes my clips look polished instantly.",
        author: "Shadow S",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 2,
        headline: '“Best Caption Generator for Creators”',
        text: "CapsAI's caption generator finds the right moments and creates clean captions every time. The captions are accurate, editable, and platform-ready - love it.",
        author: "Kirthi Jacob",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 3,
        headline: '“Caption Workflow Cut My Editing Time”',
        text: "One click and CapsAI auto-creates captions - then I tweak the caption text and export. Caption generation has become part of my daily routine.",
        author: "Ravi Singh",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-orange-500",
    },
    {
        id: 4,
        headline: '“Podcast Clips with Perfect Captions”',
        text: "I convert long podcasts into short clips with captions that match speaker voices. The caption quality makes repurposing effortless.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 5,
        headline: '“Accurate Captions, Zero Fuss”',
        text: "CapsAI’s caption engine handles accents and noisy audio - captions are clean and require only light edits. The caption editor is intuitive and fast.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 6,
        headline: '“More Views Thanks to Captions”',
        text: "Adding captions with CapsAI boosted my watch-time - captions catch viewers who watch without sound. Captioning is now non-negotiable for my channel.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 7,
        headline: '“Caption Templates Make Brands Look Pro”',
        text: "I save caption styles as presets and every new video gets on-brand captions automatically. The caption templates are a huge time-saver.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 8,
        headline: '“Reliable Captioning for Team Workflows”',
        text: "Our agency uses CapsAI to batch-generate captions for clients - accurate captions at scale and easy export to SRT/VTT. Keeps our delivery lightning fast.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 9,
        headline: '“Captions That Match the Tone”',
        text: "CapsAI nails punctuation and speaker pauses - the captions read naturally and improve accessibility. Caption editing is simple when needed.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
    {
        id: 10,
        headline: '“Auto Captioning That Actually Works”',
        text: "I paste the YouTube link and CapsAI creates captions that require almost no edits. The caption export options make publishing to all platforms easy.",
        author: "Manoj",
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
        rating: 5,
        quoteColor: "text-purple-600",
    },
];

export default function Testimonialautosubtitle() {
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
        <div className="relative flex flex-col items-center justify-center w-full py-16 pl-4 font-sans bg-white md:py-20">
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