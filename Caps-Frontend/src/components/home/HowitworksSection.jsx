import { sidebarContext } from "@/app/layout";
import { useEffect, useState, useRef } from "react";
import { useTheme } from "next-themes";
import { isMobile } from "react-device-detect";

const parts = [
  {
    id: 1,
    title: "Upload your video",
    image: "",
  },
  {
    id: 2,
    title: "Choose Subtitle Language    ",
    image: "",
  },
  {
    id: 3,
    title: "Subtitles Added Successfully ",
    image: "",
  },
];
export default function HowitworksSection() {
  const { theme } = useTheme();
  const scrollContainerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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
    <div className="item-center ">
      <div className="md:mt-4 mt-2 text-center">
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
      <div className="md:max-w-full max-w-[320px] md:mt-8 mt-6 ">
        <div className="">
          <div
            className="flex overflow-x-auto space-x-9 pb-4 scroll-smooth snap-x snap-mandatory"
            ref={scrollContainerRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* card 1 */}
            <Card1
              bgimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/Group%201686554467.png"
              }
              numberimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/1%20(2).png"
              }
              title={"Upload your video"}
              height={""}
            />

            {/* card 2 */}
            <Card2
              bgimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/Group 1686554440.png"
              }
              numberimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/2%20(1).png"
              }
              title="Subtitles Added Successfully  "
            />
            {/* card 3 */}

            <Card3
              bgimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/Frame%201686554468%20(1)%201.png"
              }
              numberimage={
                "https://capsaistore.blob.core.windows.net/capsaiassets/3 (1).png"
              }
              title="Subtitles Added Successfully  "
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const Card1 = ({ bgimage, numberimage, title, height, width }) => {
  return (
    <div
      className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 md:rounded-[32px] rounded-[20px] flex flex-col  items-end justify-between "
      style={{
        background:
          "linear-gradient(128.03deg, #FFF5FF 10.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
      }}
    >
      <div className="flex gap-5 item-center w-full">
        <img
          src={numberimage}
          alt={`profile`}
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
          <h1 className="">Upload Your</h1>
          <h1 className="">video</h1>
        </div>
      </div>
      <div className="md:w-[335px]  w-[185px] mt-2 md:mt-0">
        <img src={bgimage} alt={`profile`} className="object-cover" />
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
      <div className="md:w-[260px] md:h-[245px] w-[153px] h-[142px]">
        <img src={bgimage} alt={`profile`} className="object-cover" />
      </div>
      <div className="flex gap-5 item-center w-full">
        <img
          src={numberimage}
          alt={`profile`}
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
          <h1 className="">{title}</h1>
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
      <div className="flex gap-5 item-center w-full">
        <img
          src={numberimage}
          alt={`profile`}
          className="w-[24px] h-[42px] md:w-[35px] md:h-[70px] mt-2"
        />
        <div className="w-[194px] md:w-full  md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
          <h1 className="">{title}</h1>
        </div>
      </div>
      <div className="md:w-[300px]  w-[185px] md:ml-4">
        <img src={bgimage} alt={`profile`} className="object-cover" />
      </div>
    </div>
  );
};
