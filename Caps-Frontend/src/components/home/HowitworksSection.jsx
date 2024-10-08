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
      <div className="mt-10 text-center">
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
      <div className="md:max-w-full max-w-[320px] ">
        <div className="">
          <div
            className="flex overflow-x-auto space-x-6 pb-4 scroll-smooth snap-x snap-mandatory"
            ref={scrollContainerRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* card 1 */}
            <div
              className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 rounded-lg flex flex-col gap-0"
              style={{
                background:
                  "linear-gradient(128.03deg, #FFF5FF 10.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
              }}
            >
              <div className="flex gap-5">
                <h1 className="md:text-[70px]">1</h1>
                <div className="w-[194px] h-[70px] md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
                  <h1 className="">Upload your</h1>
                  <h1>video</h1>
                </div>
              </div>
              <img
                src={
                  "https://capsaistore.blob.core.windows.net/capsaiassets/Group%201686554467.png"
                }
                alt={`profile`}
                className="h-[232px] w-[335px] object-cover"
              />
            </div>

            {/* card 2 */}

            <div
              className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 rounded-lg flex flex-col gap-0  items-end"
              style={{
                background:
                  "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
              }}
            >
              <img
                src={
                  "https://capsaistore.blob.core.windows.net/capsaiassets/Container.png"
                }
                alt={`profile`}
                className="w-[150px] h-[140px] md:w-[265px] md:h-[245px] object-cover "
              />
              <div className="flex gap-5">
                <h1 className="md:text-[70px]">2</h1>
                <div className="w-[194px] h-[70px] md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
                  <h1 className="">Choose Subtitle </h1>
                  <h1>Language</h1>
                </div>
              </div>
            </div>

            {/* card 3 */}
            <div
              className=" md:w-[376px] md:h-[376px] w-[230px] h-[230px] p-5 rounded-lg flex flex-col gap-0"
              style={{
                background:
                  "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
              }}
            >
              <div className="flex gap-5">
                <h1 className="md:text-[70px]">3</h1>
                <div className="w-[194px] h-[70px] md:text-[30px] text-[18px] text-[#3B3E42] font-semibold">
                  <h1 className="">Subtitles Added</h1>
                  <h1>Successfully</h1>
                </div>
              </div>
              <img
                src={
                  "https://capsaistore.blob.core.windows.net/capsaiassets/Group%201686554438.png"
                }
                alt={`profile`}
                className="h-[232px] w-[335px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
