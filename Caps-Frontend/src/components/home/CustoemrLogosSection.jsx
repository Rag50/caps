// import UploadVideoButton from "../components/UploadVideoButton";
import image1 from "../../assets/logos/image 1.png";
import image2 from "../../assets/logos/image 2.png";
import image3 from "../../assets/logos/image 3.png";
import image4 from "../../assets/logos/image 11.png";
import image5 from "../../assets/logos/image 17.png";
import image6 from "../../assets/logos/image 6.png";
import image7 from "../../assets/logos/image 13.png";
import image8 from "../../assets/logos/image 8.png";
import image9 from "../../assets/logos/image 9.png";
import image10 from "../../assets/logos/image 10.png";

import Marquee from "react-fast-marquee";
import Image from "next/image";
export default function LogoListOfCompanys() {
  const slides = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
  ];

  return (
    <div className="relative flex justify-center gap-2 sm:gap-5 max-w-[99vw] sm:w-[100%] md:w-[130%] lg:w-[80%] px-2 md:px-0">
      {/* <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-grey-200 to-transparent" /> */}
      <Marquee className="">
        {slides.map((slide, index) => (
          <div key={index} style={{ margin: "0 15px" }}>
            <Image
              src={slide}
              alt={`Logo ${index + 1}`}
              width={100}
              height={50}
            />
          </div>
        ))}
      </Marquee>
      {/* <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-gray-200 to-transparent" /> */}
    </div>
  );
}
