import Image from "next/image";
import Card from "../common/Card";
import image1 from "../../assets/home/image1.png";

export default function CardSection1() {
  return (
    <section className="flex justify-center flex-wrap lg:flex-nowrap gap-10 lg:gap-20 px-5 lg:px-0">
      <div className="lg:w-1/2">
        <Card>
          <Image width={380} height={380} src={image1} alt="Image" />
        </Card>
      </div>
      <div className="lg:w-1/2">
        <Card
          title="Unlock Visibility and Boost Engagement"
          text1="Boost business growth on Instagram and other shorts platform by enhancing videos with searchable captions."
          text2="Expanding visibility, attracting customers, and driving sales through increased profile discoverability."
          buttonName="Explore Now"
        />
      </div>
    </section>
  );
}
