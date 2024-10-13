import Image from "next/image";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import blackStar from "../../assets/home/Group 1686552808.png";
import colorstar from "../../assets/home/Group 1171275365.png";
import { useTheme } from "next-themes";
import Marquee from "react-fast-marquee";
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
      {/* <div className="hidden md:flex justify-center font-[#000000] text-[20px] font-bold  my-4">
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
      //FOR MOBILE 
      <div className="md:hidden flex flex-col items-center py-4  gap-3 bg-[#ffffff] dark:bg-[#121214]">
        <h2
          className="text-[24px] text-center mb-4"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          Language Support
        </h2>
        <div className="px-4 py-3 rounded-[12px] flex items-center gap-2 relative overflow-hidden">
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
        </div>
        <div className="flex flex-wrap justify-center gap-2 text-[14px] font-[#000000] font-bold">
          <div className="bg-[#F4F4F4] dark:bg-[#29292B] px-3 py-2 rounded-[12px] flex items-center gap-2">
            <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> +{" "}
            <Image src={Usflag} className="w-5 h-5" alt="US flag" /> Hinglish
          </div>
          <LanguageOption icon={Inflag} text="Hindi" />
          <LanguageOption icon={Usflag} text="English" />
        </div>
      </div> */}

      <div className="overflow-hidden whitespace-nowrap bg-gradient-to-r bg-transparent from-[#FFF5FF] via-[#E8F4FF] to-[#FFE7E9] py-[10px]">
        <div className="relative overflow-hidden w-full">
          <Marquee gradientWidth={50}>
            {languagesWithLogos.map((language) => (
              <div
                key={language.name}
                className="flex flex-row items-center gap-2 md:text-[20px] text-[12px] font-bold bg-white px-5 md:py-[10px] py-2 md:mx-4 mx-2 rounded-lg md:rounded-[12px]"
              >
                {language.isMultipleImages ? (
                  // For Hinglish, display multiple images
                  <div className="flex flex-row gap-1">
                    {language.logo.map((imgSrc, index) => (
                      <div key={index} className="flex items-center">
                        <Image src={imgSrc} className="w-6 h-6" />
                        {index < language.logo.length - 1 && <span>+</span>}
                      </div>
                    ))}
                  </div>
                ) : language.isImage ? (
                  // For single-image languages (English, Hindi)
                  <Image
                    src={language.logo}
                    alt={language.name}
                    className="w-6 h-6"
                  />
                ) : (
                  // For languages with emoji logos
                  <span>{language.logo}</span>
                )}
                <span>{language.name}</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}

const languagesWithLogos = [
  {
    name: "Hinglish",
    logo: [Usflag, Inflag],
    isMultipleImages: true,
  },
  {
    name: "English",
    logo: Usflag,
    isImage: true,
  },
  {
    name: "Hindi",
    logo: Inflag,
    isImage: true,
  },
  {
    name: "Bengali",
    logo: "🐅",
  },
  {
    name: "Telugu",
    logo: "🛕",
  },
  {
    name: "Marathi",
    logo: "🚩",
  },
  {
    name: "Tamil",
    logo: "🌴",
  },
  {
    name: "Urdu",
    logo: "🕌",
  },
  {
    name: "Gujarati",
    logo: "🦁",
  },
  {
    name: "Kannada",
    logo: "🐘",
  },
  {
    name: "Punjabi",
    logo: "🌻",
  },
];
