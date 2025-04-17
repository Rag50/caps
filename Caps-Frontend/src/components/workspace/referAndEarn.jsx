import Image from "next/image";

const ReferAnsEarn = ({}) => {
  return (
    <div className="md:m-12 m-0 md:p-14 p-2 bg-[#ffffff] rounded-[18px] flex flex-col md:space-y-24 space-y-3">
      <div className="flex md:flex-row flex-col justify-center items-center md:gap-20 gap-5">
        <img
          src="https://placehold.co/350x216"
          alt="Image placeholder"
          className="order-1 md:order-2 w-full"
        />
        <div className="order-2 md:order-1 text-center md:text-left">
          <div className="md:text-left text-[22px] md:text-[38px] font-bold font-[900]" >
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
            subtitle="Head over to @capsai.co insta handle and hit that follow button."
          />
          <Card
            title="Record a Short Review (30–60 sec)"
            subtitle="Tell us what you liked about CapsAI or how it helped your content. Can be faceless video also"
          />
          <Card
            title="Post & Tag Us"
            subtitle="Post your review video on your  and tag @capsai.co Once we see the tag, your free minutes will be added!"
          />
        </div>
      </div>

      <div className="p-4 bg-[#ECF2FC] flex flex-col md:flex-row justify-between items-center rounded-[20px] space-y-2">
        <div className="flex justify-center items-center space-x-2">
          <Image
            src={
              "https://capsaistore.blob.core.windows.net/capsaiassets/images/referEarn.png"
            }
            alt="caps ai refer & earn"
            width={40}
            height={30}
          />
          <div className="font-bold text-[20px] text-center">
            Need examples or ideas?
          </div>
        </div>
        <div className="p-2 bg-[#000000] text-white font-bold rounded-full w-full md:w-fit text-center">
          Check out recent reviews
        </div>
      </div>
    </div>
  );
};

export default ReferAnsEarn;

const Card = ({ title, subtitle }) => {
  return (
    <div className="flex flex-col space-y-1 w-full md:w-[280px]">
      <div
        className="h-[160px]  w-full rounded-[20px]"
        style={{
          background:
            "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
        }}
      ></div>
      <div className="font-bold">{title}</div>
      <div>{subtitle}</div>
    </div>
  );
};
