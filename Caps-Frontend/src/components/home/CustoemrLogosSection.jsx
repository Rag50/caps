import Image from "next/image";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import blackStar from "../../assets/home/Group 1686552808.png";
import colorstar from "../../assets/home/Group 1171275365.png";
import { useTheme } from "next-themes";
const LanguageOption = ({ icon, text }) => (
  <div className="bg-[#F4F4F4] dark:bg-[#29292B] px-4 py-3 rounded-[12px] flex items-center gap-2">
    <Image src={icon} className="w-5 h-5" alt={`${text} flag`} />
    {text}
  </div>
);

export default function CustomerLogosSection() {
  const { theme } = useTheme();
  return (
    <div className="w-full ">
{/* 
    FOR DESKTOP */}
      <div className="hidden md:flex justify-center font-[#000000] text-[20px] font-bold  my-4">
        <div className=" bg-[#ffffff] dark:bg-[#1D1C20] p-5 rounded-[12px] flex items-center gap-2">
          <div className="flex gap-1 p-2 bg-[#ffffff] dark:bg-[#363439] rounded-[12px] ">
            <div
              className="px-4 py-3 font-[#000000FF] rounded-[12px] flex items-center gap-2"
              style={{
                background:
                  "linear-gradient(92.11deg, #3AFFE5 4.52%, #B1F4F5 30.05%, #FEC7FF 53.17%, #F8FD6C 96.95%)",
                opacity: 0.8,
              }}
            >
              <span className="flex text-black items-center justify-center gap-2">
                <Image src={blackStar} className="w-5 h-5" alt="blackStar" />{" "}
                Language Support
              </span>
            </div>

            <LanguageOption icon={colorstar} text="Any Language to English" />
            <div className="bg-[#F4F4F4] dark:bg-[#29292B] px-4 py-3 rounded-[12px] flex items-center gap-2">
              <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> +{" "}
              <Image src={Usflag} className="w-5 h-5" alt="US flag" /> Hinglish
            </div>
            <LanguageOption icon={Inflag} text="Hindi" />
            <LanguageOption icon={Usflag} text="English" />
          </div>
        </div>
      </div>
      {/* FOR MOBILE */}
      <div className="md:hidden flex flex-col items-center py-4  gap-3 bg-[#ffffff] dark:bg-[#121214]">
        <h2
          className="text-[24px] text-center mb-4"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
         Language Support
        </h2>
        {/* <div className="px-4 py-3 rounded-[12px] flex items-center gap-2 relative overflow-hidden">
          <span className="relative z-10 text-[16px] flex font-[#000000] font-bold items-center justify-center gap-2">
            <Image src={blackStar} className="w-5 h-5" alt="blackStar" />{" "}
            Language Support
          </span>
          <div
            className="absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(92.11deg, #3AFFE5 4.52%, #B1F4F5 30.05%, #FEC7FF 53.17%, #F8FD6C 96.95%)",
              opacity: 0.8,
            }}
          ></div>
        </div> */}
        <div className="flex flex-wrap justify-center gap-2 text-[14px] font-[#000000] font-bold">
          <div className="bg-[#F4F4F4] dark:bg-[#29292B] px-3 py-2 rounded-[12px] flex items-center gap-2">
            <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> +{" "}
            <Image src={Usflag} className="w-5 h-5" alt="US flag" /> Hinglish
          </div>
          <LanguageOption icon={Inflag} text="Hindi" />
          <LanguageOption icon={Usflag} text="English" />
        </div>
      </div>
    </div>
  );
}
