import Link from "next/link";
import Image from "next/image";

const PromotionalBannerBlog = () => {
  return (
    <div className="w-full">
      <Link href="/upload-video" className="block w-full">
        <Image
          src="/assets/c1.png"
          alt="Add Viral Subtitles"
          width={800}
          height={400}
          className="w-full h-auto cursor-pointer rounded-[20px]"
        />
      </Link>
    </div>
  );
};

export default PromotionalBannerBlog;
