import Marquee from "react-fast-marquee";
import Image from "next/image";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import blackStar from "../../assets/home/Group 1686552808.png";
import colorstar from "../../assets/home/Group 1171275365.png";
export default function LogoListOfCompanys() {
  const slides = [
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725902602/Frame_1686551937_3_lroztv.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551940_llhpgf.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551939_x8ppk8.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551938_gmh02q.png",
  ];

  return (
    <div className=" w-full bg-[#F9F9F9]">
      {/* <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-grey-200 to-transparent" /> */}
      {/* <div className="md:hidden mt-3">
        <Marquee>
          {slides.map((slide, index) => (
            <div key={index} className="relative w-[200px] h-[50px]">
              <Image
                src={slide}
                alt={`Logo ${index + 1}`}
                layout="fill"
                objectFit="contain"
                className="w-full h-full"
              />
            </div>
          ))}
        </Marquee>
      </div> */}
      <div className="hidden md:flex justify-between font-[#000000]  text-[20px] font-bold mx-20 my-4">
        <div className="px-4 py-3 rounded flex items-center gap-2 relative overflow-hidden">
          <span className="relative z-10 flex items-center justify-center gap-2">
            {" "}
            <Image src={blackStar} className="w-5 h-5" alt="blackStar" /> Language
            Support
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
        <div className="bg-[#F4F4F4] px-4 py-3 rounded flex items-center gap-2">
          <Image src={colorstar} className="w-5 h-5" alt="colorstar" /> Any
          Language to English
        </div>
        <div className="bg-[#F4F4F4] px-4 py-3 rounded flex items-center gap-2">
          <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> +{" "}
          <Image src={Usflag} className="w-5 h-5" alt="US flag" /> Hinglish
        </div>
        <div className="bg-[#F4F4F4] px-4 py-3 rounded flex items-center gap-2">
          <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> Hindi
        </div>
        <div className="bg-[#F4F4F4] px-4 py-3 rounded flex items-center gap-2">
          <Image src={Usflag} className="w-5 h-5" alt="US flag" /> English
        </div>
      </div>

      <div className="md:hidden flex flex-col items-center">
        <div
          className="text-[24px] font-bold anton-font text-center mb-4"
          style={{ fontFamily: "Anton, sans-serif" }}
        >
          ✨ Language Support
        </div>
        <div className="flex flex-wrap justify-center gap-2 text-[14px] font-[#000000] font-bold">
          <div className="bg-[#F4F4F4] px-3 py-2 rounded flex items-center gap-2">
            <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> +{" "}
            <Image src={Usflag} className="w-5 h-5" alt="US flag" /> Hinglish
          </div>
          <div className="bg-[#F4F4F4] px-3 py-2 rounded flex items-center gap-2">
            <Image src={Inflag} className="w-5 h-5" alt="Indian flag" /> Hindi
          </div>
          <div className="bg-[#F4F4F4] px-3 py-2 rounded flex items-center gap-2">
            <Image src={Usflag} className="w-5 h-5" alt="US flag" /> English
          </div>
        </div>
      </div>
    </div>
  );
}
