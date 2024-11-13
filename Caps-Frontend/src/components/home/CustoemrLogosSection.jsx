import Image from "next/image";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import blackStar from "../../assets/home/Group 1686552808.png";
import colorstar from "../../assets/home/Group 1171275365.png";
import { useTheme } from "next-themes";
import Marquee from "react-fast-marquee";

const LanguageOption = ({ icon, text }) => (
  <div className="bg-[#F4F4F4] dark:bg-[#29292B] px-4 py-3 rounded-[12px] flex items-center gap-2">
    <Image src={icon} width={20} height={20} alt={`${text} flag`} />
    {text}
  </div>
);

export default function CustomerLogosSection() {
  const { theme } = useTheme();
  return (
    <div className="w-full">
      <div className="overflow-hidden whitespace-nowrap bg-gradient-to-r bg-transparent from-[#FFF5FF] via-[#E8F4FF] to-[#FFE7E9] py-[10px]">
        <div className="relative overflow-hidden w-full">
          <Marquee gradientWidth={50}>
            {languagesWithLogos.map((language) => (
              <div
                key={language.name}
                className="flex flex-row items-center gap-2 md:text-[20px] text-[12px] font-bold bg-white px-5 md:py-[10px] py-2 md:mx-4 mx-2 rounded-lg md:rounded-[12px]"
              >
                {language.isMultipleImages ? (
                  <div className="flex flex-row gap-1">
                    {language.logo.map((imgSrc, index) => (
                      <div key={index} className="flex items-center">
                        <Image src={imgSrc} width={24} height={24} alt="flag" />
                        {index < language.logo.length - 1 && <span>+</span>}
                      </div>
                    ))}
                  </div>
                ) : language.isImage ? (
                  <Image
                    src={language.logo}
                    alt={language.name}
                    width={24}
                    height={24}
                  />
                ) : (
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
