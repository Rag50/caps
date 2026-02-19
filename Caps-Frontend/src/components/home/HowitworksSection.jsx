import { useEffect, useState, useRef } from "react";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";
const HowitworksSection = ({ bgimageget, isHome }) => {
  const { theme } = useTheme();
  const scrollContainerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [bgimage, setbgimage] = useState(
    bgimageget ||
      "https://cdn.capsai.co/Group%201686554440.png"
  );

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

  return (
    <div className="item-center ">
      {isHome ? (
        <div className="mt-2 text-center md:mt-2">
          <h1
            className="text-[20px] md:text-[42px]  text-slate-800 dark:text-[#EDEDED]"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            Create viral reel in{" "}
            <span
              className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]"
              style={{ fontFamily: "Anton, sans-serif" }}
            >
              3 steps
            </span>
          </h1>
        </div>
      ) : (
        <div className="text-center text-[15px]  md:mt-2 text-[#020617] mt-[10px] md:text-2xl font-semibold md:px-[282px]">
          From short Reels to lengthy courses, add Hindi subtitles to all your
          videos with 3 easy steps
        </div>
      )}

      <div className="md:max-w-full max-w-[335px] md:mt-8 mt-6 ">
        <div
          className="flex flex-row justify-between w-full gap-8 pb-4 space-x-6 overflow-x-auto md:space-x-0 scroll-smooth snap-x snap-mandatory"
          ref={scrollContainerRef}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* card 1 */}
          <Card1 />

          {/* card 2 */}
          <Card2 bgimage={bgimage} />
          {/* card 3 */}

          <Card3 />
        </div>
      </div>
    </div>
  );
};
export default HowitworksSection;
const Card1 = ({}) => {
  return (
    <div
      className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 md:rounded-[32px] rounded-[20px] flex flex-col  items-end justify-between "
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 10.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="flex w-full gap-5 item-center">
        <img loading="lazy" decoding="async"
          src={
            "https://cdn.capsai.co/1%20(2).png"
          }
          alt={"1"}
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div
          className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        >
          <h1 className="">Upload Your</h1>
          <h1 className="">video</h1>
        </div>
      </div>
      <div className="md:w-[335px]  w-[185px] mt-2 md:mt-0">
        <img loading="lazy" decoding="async"
          src={
            "https://cdn.capsai.co/Group%201686554467.png"
          }
          alt={"video subtitl generation step 1"}
          className="object-cover"
        />
      </div>
    </div>
  );
};

const Card2 = ({ bgimage, numberimage, title }) => {
  return (
    <div
      className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 md:rounded-[32px] rounded-[20px]  flex flex-col md:gap-3 gap-1 items-end"
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 10.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="md:w-[265px] md:h-[255px] w-[153px] h-[142px]">
        <img loading="lazy" decoding="async"
          src={bgimage}
          alt="video subtitl generation step 2"
          className="object-cover"
        />
      </div>
      <div className="flex w-full gap-5 item-center">
        <img loading="lazy" decoding="async"
          src={
            "https://cdn.capsai.co/2%20(1).png"
          }
          alt="1"
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div
          className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        >
          <h1 className="">Choose Subtitle Language</h1>
        </div>
      </div>
    </div>
  );
};
const Card3 = ({ bgimage, numberimage, title, height, width }) => {
  return (
    <div
      className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] px-5 pb-0 pt-5 md:rounded-[32px] rounded-[20px] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 10.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="flex w-full gap-5 item-center">
        <img loading="lazy" decoding="async"
          src={
            "https://cdn.capsai.co/3 (1).png"
          }
          alt={`profile`}
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div
          className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
        >
          <h1 className="">Subtitles Added Successfully</h1>
        </div>
      </div>
      <div className="md:w-[300px]  w-[185px] md:ml-4">
        <img loading="lazy" decoding="async"
          src={
            "https://cdn.capsai.co/Frame%201686554468%20(1)%201.png"
          }
          alt="video subtitl generation step 3"
          className="object-cover"
        />
      </div>
    </div>
  );
};
