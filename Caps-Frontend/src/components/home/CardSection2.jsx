import Image from "next/image";
import Card from "../common/Card";
import image2 from "../../assets/home/image2.png";

export default function CardSection2() {
  return (
    <section className="flex justify-center flex-wrap-reverse lg:flex-nowrap gap-10 lg:gap-20 px-5 lg:px-0">
      <div
        className="md:w-[574px] md:h-[563px]  w-[350px] h-[370px]  bg-[#F3F8E2] dark:bg-[#1D1C20] rounded-3xl text-green-800 dark:text-[#EDEDED]"
        // style={{height:"564px",width:"574px"}}
      >
        <Card
          title="Silent Impact"
          text1={
            <span className="text-green-800 dark:text-[#9898A8]">
              Captions in reels provide a silent, inclusive, and discreet
              viewing experience, more than 80% audience of your account views
              reels by turning of their sound
            </span>
          }
          text2={
            <span className="text-green-800 dark:text-[#9898A8]">
              Allowing all audiences to connect visually, especially those
            </span>
          }
          buttonName="Explore Now"
          buttonClass="bg-blue-600 text-white"
          buttonColor="bg-[#73902F] dark:bg-[#FFFFFF12] dark:shadow-[inset_-3px_6px_8px_0px_#FFFFFF29]"
        />
      </div>
      <div
        className="md:w-[574px] md:h-[563px]  w-[350px] h-[370px] bg-[#73902F] dark:bg-[#1D1C20] rounded-3xl"
        // style={{height:"564px",width:"574px"}}
      >
        <Card>
          <Image width={500} height={500} src={image2} alt="Image" />
        </Card>
      </div>
    </section>
  );
}
