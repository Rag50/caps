import Link from "next/link";
import Image from "next/image";

const PromotionalBannerBlog = () => {
  return (
    <div className="w-full max-w-md mx-auto rounded-[20px] overflow-hidden shadow-md bg-[#007bff] sm:h-[70vh]">
      <Link href="/upload-video" className="block w-full">
        
        {/* Image for small screens (shown below `sm`) */}
        <Image
          src="https://capsaistore.blob.core.windows.net/capsaiassets/blogSmall.png"
          alt="Add Viral Subtitles - Mobile"
          width={800}
          height={800}
          className="w-[350px] h-[429px] sm:hidden cursor-pointer"
        />

        {/* Image for medium and larger screens (sm and up) */}
        <Image
          src="https://capsaistore.blob.core.windows.net/capsaiassets/blogLarge.png"
          alt="Add Viral Subtitles - Desktop"
          width={800}
          height={400}
          className="hidden sm:block w-[380px] sm:h-[622px] cursor-pointer"
        />

      </Link>
    </div>


  );
};

export default PromotionalBannerBlog;