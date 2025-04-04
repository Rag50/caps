import Link from "next/link";
import Image from "next/image";

const PromotionalBannerBlog = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col w-full  bg-[#007BFF] h-min p-10 items-center justify-start text-white text-center rounded-[20px]">
        <h1 className="text-[32px]" style={{ fontFamily: "Anton, sans-serif" }}>
          Subtitle Your Videos in Just 10 Seconds
        </h1>
        <h2>Say goodbye to complex editing</h2>
        <Link
          href={"/upload-video"}
          className="bg-white px-6 py-2 text-black rounded-[10px] font-semibold mt-7 md:mt-[42px]"
        >
          Get started
        </Link>
        <Image
          src={
            "https://capsaistore.blob.core.windows.net/capsaiassets/blog/blogCTAImage.png"
          }
          alt="blog capsai"
          width={150}
          height={150}
          className="w-full h-full mt-7 md:mt-[42px]"
        />
      </div>
    </div>
  );
};

export default PromotionalBannerBlog;
