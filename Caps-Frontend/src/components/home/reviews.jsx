import React from "react";
import { useState, useEffect, useRef } from "react";
const reviews = [
  {
    id: 1,
    name: "Shadow S ",
    review:
      "“Capsai's subtitle generation is incredible! It accurately captures my videos' dialogues and nuances, saving me so much time. My audience loves the clarity it provides!”",
    rating: 5,
    image:
      "https://res.cloudinary.com/dykfhce2b/image/upload/v1727440370/d4eee635ff5155c7136c8869f5a0425ed7563a16_etgk9i.png",
  },
  {
    id: 2,
    name: "Manoj",
    review:
      "“I’ve tried several subtitle tools, but capsai.co stands out with its ease of use and accuracy. The auto-sync feature is a lifesaver, making my content more accessible!",
    rating: 4,
    image:
      "https://res.cloudinary.com/dykfhce2b/image/upload/v1727440386/c8ac03b2e5f64fada09e80f3826028d7a4688cec_h7c6h4.png",
  },
  {
    id: 3,
    name: "Kirthi D ",
    review:
      "“The subtitle generation feature on capsai.co has completely transformed my video editing process. It’s quick, precise, and makes my videos so much more engaging!”",
    rating: 4,
    image:
      "https://res.cloudinary.com/dykfhce2b/image/upload/v1727440412/5f1daf457cef4c39ed2ab201dfca0b16782139a4_uzxuvn.png",
  },
  {
    id: 4,
    name: "Ravi T",
    review:
      "“Capsai's subtitle tool works well, but I wish it offered more customization options for fonts and styles. Overall, it's a solid choice for generating subtitles!”",
    rating: 5,
    image:
      "https://res.cloudinary.com/dykfhce2b/image/upload/v1727440421/023744a5f4ac4ee972cf3ce3a825c46ca4ddaafd_ditdb3.png",
  },
];

export default function Review() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const checkScrollButtons = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640); // Adjust this breakpoint as needed
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    checkScrollButtons();
    scrollContainerRef.current.addEventListener("scroll", checkScrollButtons);

    return () => {
      window.removeEventListener("resize", checkMobile);
      scrollContainerRef.current?.removeEventListener(
        "scroll",
        checkScrollButtons
      );
    };
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    const scrollAmount = isMobile
      ? container.offsetWidth
      : container.offsetWidth * 0.8;
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="md:max-w-6xl max-w-[350px] ">
      <div className="">
        <div
          className="flex overflow-x-auto space-x-6 pb-4 scroll-smooth snap-x snap-mandatory"
          
          ref={scrollContainerRef}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex-shrink-0 w-[270px] md:w-[315px] bg-[#F4F4F4] dark:bg-[#1D1C20] rounded-lg shadow-md py-4 px-2 transition-all duration-300 hover:shadow-lg flex flex-col justify-between snap-center"
            >
              <div className="flex flex-col gap-2">
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            <p className="text-[#646464] dark:text-[#9898A8] md:text-[14px] text-[12px]">
                {review.review}
              </p>
              <div className="flex items-center mt-2">
                <img
                  src={review.image}
                  alt={`${review.name}'s profile`}
                  className="w-6 h-6 md:w-10 md:h-10 rounded-full mr-3 object-cover"
                />
                <h3 className="text-[12px] md:text-[16px] font-semibold">
                  {review.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
        <div className="">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`bg-white dark:bg-black rounded-full p-2 shadow-md  ${
              !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`bg-white dark:bg-black rounded-full p-2 shadow-md ${
              !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
