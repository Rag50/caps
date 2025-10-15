"use client";
import { useTheme } from "../../context/ThemeContext";

import React, { useState, useRef } from "react";
// Using inline SVGs for icons to remove dependency on @mui/icons-material
// This makes the component more self-contained.

// SVG for ChevronLeft
const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);

// SVG for ChevronRight
const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);

const lightModeTestimonials = [
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial1.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial2.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial3.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial4.png",
];

const darkModeTestimonials = [
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial1d.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial2d.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial3d.png",
  "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/testimonial4d.png",
];

export default function TestimonialCarousel() {
  const { theme } = useTheme();
  // Create a ref for the scrollable container
  const scrollContainerRef = useRef(null);

  // Select the appropriate testimonial images based on theme
  const imageTestimonials = theme === 'dark' ? darkModeTestimonials : lightModeTestimonials;

  // Function to scroll to the left
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  // Function to scroll to the right
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center w-full py-8 pl-4 font-sans bg-white dark:bg-black md:py-24"
    >
      {/* Main container for the carousel */}
      <div className="relative w-[88%] mx-auto">
        {/* Carousel viewport with overflow hidden */}
        <div className="relative overflow-hidden">
            {/* Inner container that is now scrollable */}
            <div
                ref={scrollContainerRef}
                className="flex items-center space-x-8 overflow-x-auto scroll-smooth scrollbar-hide"
            >
                {/* Mapping through the images to create slides */}
                {imageTestimonials.map((src, index) => (
                    <div key={index} className="flex-shrink-0">
                         <img
                            src={src}
                            alt={`Testimonial card ${index + 1}`}
                            className="object-contain w-auto h-auto max-w-[80vw] md:max-w-sm rounded-lg"
                        />
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Heart Emoji - positioned relative to the main container */}
      <div className="absolute top-[8%] right-[5%] md:top-[15%] md:right-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
        <img
          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/heart.png"
          alt="Heart Emoji"
          className="object-contain w-full h-full"
        />
      </div>

      {/* Thumb Emoji - positioned relative to the main container */}
      <div className="absolute bottom-[10%] left-[15%] md:bottom-[15%] md:left-[15%] float-emoji w-[70px] md:w-[130px] h-[70px] md:h-[130px] pointer-events-none">
        <img
          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/thumb.png"
          alt="Thumbs Up Emoji"
          className="object-contain w-full h-full"
        />
      </div>

      {/* Styles for the floating animation and scrollbar hiding */}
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
        
        /* For Chrome, Safari and Opera */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* For IE, Edge and Firefox */
        .scrollbar-hide {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </div>
  );
}
