import Marquee from "react-fast-marquee";
import Image from "next/image";
export default function LogoListOfCompanys() {
  const slides = [
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725902602/Frame_1686551937_3_lroztv.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551940_llhpgf.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551939_x8ppk8.png",
    "https://res.cloudinary.com/dykfhce2b/image/upload/v1725900655/Frame_1686551938_gmh02q.png",
  ];

  return (
    <div className=" w-full">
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
      <div className="hidden md:flex justify-center item-center">
        <Image
          src={
            "https://res.cloudinary.com/dykfhce2b/image/upload/v1725899188/Frame_1707480712_1_hxgzwv.png"
          }
          alt={""}
          width={1184}
          height={50}
        />
      </div>
    </div>
  );
}
