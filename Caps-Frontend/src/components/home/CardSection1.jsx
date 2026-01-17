import Image from "next/image";
import Card from "../common/Card";
import image1 from "../../assets/home/image1.png";
import image1dark from "../../assets/home/image1dark.svg";
import { useTheme } from "next-themes";

export default function CardSection1() {
  const { theme } = useTheme();
  return (
    <section className="flex justify-center flex-wrap lg:flex-nowrap gap-10 lg:gap-20 px-5 lg:px-0 ">
      <div className="md:w-[574px] md:h-[563px] w-[350px] h-[370px] bg-[#2E6BDA] dark:bg-[#1D1C20] rounded-3xl ">
        <Card>
          <Image width={380} height={380} src={(theme === "dark") ? image1dark : image1} alt="Image" />
        </Card>
      </div>

      <div className="md:w-[574px] md:h-[563px] w-[350px] h-[370px] bg-[#F5F9FF] dark:bg-[#1D1C20] rounded-3xl text-blue-600 dark:text-[#EDEDED]">
        <Card
          title="Unlock Visibility and Boost Engagement"
          text1={
            <span className="text-blue-600 dark:text-[#9898A8]">
              Boost business growth on Instagram and other shorts platform by
              enhancing videos with searchable captions.
            </span>
          }
          text2={
            <span className="text-blue-600 dark:text-[#9898A8]">
              Expanding visibility, attracting customers, and driving sales
              through increased profile discoverability.
            </span>
          }
          buttonName="Explore Now"
          buttonColor="bg-blue-500 dark:bg-[#FFFFFF12] dark:shadow-[inset_-3px_6px_8px_0px_#FFFFFF29]"
          buttonClass="bg-blue-600 text-white"
        />
      </div>
    </section>
  );
}
