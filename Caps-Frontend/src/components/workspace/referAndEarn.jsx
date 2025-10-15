import Image from "next/image";
import Link from "next/link";
const ReferAnsEarn = ({}) => {
  return (
    <div className="md:mx-12 md:mt-12 mt-0 mx-0 md:p-14 p-2 bg-[#ffffff] rounded-[18px] flex flex-col md:space-y-14 space-y-3 ">
      <div className="flex md:flex-row flex-col justify-center items-center md:gap-20 gap-5">
        <Image
          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/Top AI Mobile Apps Popular Among Indian Users in 2025 🇮🇳🚀.png"
          alt="Image placeholder"
          width={384}
          height={254}
          className="order-1 md:order-2 w-full"
        />
        <div className="order-2 md:order-1 text-center md:text-left">
          <div
            className="md:text-left font-extrabold text-[22px] md:text-[38px]"
            style={{
              fontWeight: 900,
            }}
          >
            <span className="bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]">
              Get 100 Free Subtitle Minutes
            </span>{" "}
            Just by Sharing Your Experience!
          </div>
          <div className="text-[13px] md:text-[16px] mt-4">
            Love CapsAI? Follow us and share a quick review to get 100 free
            subtitle minutes - fast, easy, and help others discover us too.
          </div>
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="text-[24px] font-bold">How it works</div>
        <div className="flex flex-col md:flex-row justify-between w-full md:space-y-0 space-y-4">
          <Card
            title="Follow us on Instagram"
            width={200}
            subtitle="Head over to @capsai.co insta handle and hit that follow button."
            image="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/referEarn/image1234.png"
          />
          <Card
            title="Record a Short Review (30–60 sec)"
            width={200}
            subtitle="Tell us what you liked about CapsAI or how it helped your content. Can be faceless video also"
            image="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/referEarn/Group%201686554916%20(1).png"
          />
          <Card
            title="Post & Tag Us"
            width={150}
            subtitle="Post your review video on your  and tag @capsai.co Once we see the tag, your free minutes will be added!"
            image="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/referEarn/Group%201686554913%20(1).png"
          />
        </div>
      </div>

      <div className="p-4 bg-[#ECF2FC] flex flex-col md:flex-row justify-between items-center rounded-[20px] space-y-2">
        <div className="flex justify-center items-center space-x-2">
          <Image
            src={
              "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/referEarn.png"
            }
            alt="caps ai refer & earn"
            width={40}
            height={30}
          />
          <div className="font-bold text-[20px] text-center">
            Need examples or ideas?
          </div>
        </div>
        <a
          href="https://www.instagram.com/reel/DIYFMaxK6KB/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-[#000000] text-white font-bold rounded-full w-full md:w-fit text-center"
        >
          Check out recent reviews
        </a>
      </div>
    </div>
  );
};

export default ReferAnsEarn;

const Card = ({ title, subtitle, image ,width}) => {
  return (
    <div className="flex flex-col space-y-4 w-full md:w-[280px]">
      <div
        className="h-[160px]   w-full rounded-[20px] items-center flex justify-center"
        style={{
          background:
            "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
        }}
      >
        <Image src={image} width={width} height={100} className="h-full" />
      </div>
      <div>
        {" "}
        <div className="font-bold">{title}</div>
        <div className="text-[#6B6B6B]">{subtitle}</div>
      </div>
    </div>
  );
};
