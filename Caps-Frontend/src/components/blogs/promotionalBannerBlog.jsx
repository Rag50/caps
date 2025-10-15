import Link from "next/link";
import Image from "next/image";

const PromotionalBannerBlog = () => {
  return (
    <div className="w-full max-w-md mx-auto rounded-[20px] overflow-hidden">
      <Link href="/upload-video" className="block w-full">
        
        {/* Image for small screens (shown below `sm`) */}
        <Image
          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/blogLarge1.png"
          alt="Add Viral Subtitles - Mobile"
          width={355}
          height={429}
          className="w-[355px] h-[429px] sm:hidden cursor-pointer"
        />

        {/* Image for medium and larger screens (sm and up) */}
        <Image
          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/blogSmall1.png"
          alt="Add Viral Subtitles - Desktop"
          width={355}
          height={793}
          className="hidden sm:block w-[355px] sm:h-[693px] cursor-pointer"
        />

      </Link>
    </div>


  );
};

export default PromotionalBannerBlog;