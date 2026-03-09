"use client";
import React, { useRef, useEffect, useState } from "react";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    headline: "CapsAI's subtitle generation is incredible!",
    text: "It accurately captures my videos' dialogues and nuances, saving me so much time. My audience loves the clarity it provides!",
    author: "Shadow S",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100",
    rating: 5,
    quoteColor: "text-orange-500",
  },
  {
    id: 2,
    headline: '"CapsAI just gets my voice!"',
    text: "Even with background noise and multiple speakers, the transcription is super accurate. I've tried other tools, but nothing matches the precision and speed of CapsAI.",
    author: "Kirthi Jacob",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100",
    rating: 5,
    quoteColor: "text-orange-500",
  },
  {
    id: 3,
    headline: '"Boosted my engagement overnight!"',
    text: "After adding accurate subtitles to my Instagram Reels and YouTube Shorts, watch time and comments skyrocketed. CapsAI made that easy with just one upload.",
    author: "Ravi Singh",

    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100",
    rating: 5,
    quoteColor: "text-orange-500",
  },
  {
    id: 4,
    headline: '"Perfect subtitles in seconds!"',
    text: "I create tons of content every week, and CapsAI saves me hours. The subtitles are spot-on and require almost no edits. It's become a crucial part of my editing workflow.",
    author: "Manoj",

    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100",
    rating: 5,
    quoteColor: "text-purple-600",
  },
];

export default function TestimonialCarousel() {

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-8 pl-4 font-sans bg-white md:py-9">
      <div className="relative w-[95%] max-w-[1400px] mx-auto">
        <div className="relative overflow-hidden">
          <div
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
                          <Star key={i} className="size-4 text-[#FF9D00] fill-[#FF9D00]"/>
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
      </div>

      {/* Floating Emojis */}
      <div className="absolute top-[8%] right-[5%] md:top-[15%] md:right-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
        <img
          src="https://cdn.capsai.co/heart.png"
          alt="Heart Emoji"
          className="object-contain w-full h-full"
        />
      </div>

      <div className="absolute bottom-[10%] left-[15%] md:bottom-[15%] md:left-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
        <img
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