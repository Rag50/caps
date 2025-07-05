import Link from "next/link";
import Image from "next/image";

const PromotionalBannerBlog = () => {
  return (
    <div className="w-full max-w-md mx-auto rounded-[20px] overflow-hidden shadow-md bg-[#007bff] sm:h-[70vh]">
  {/* Upper Half - Coded */}
  <div className="bg-[#007bff] text-white px-4 sm:px-6 pt-4 sm:pt-8 pb-4 sm:pb-6 text-center my-1 sm:my-2">
    <h1
      className="my-2 text-2xl font-bold leading-tight sm:text-2xl md:text-3xl sm:my-2"
      style={{ fontFamily: 'Anton, sans-serif' }}
    >
      Subtitle Your Videos in <br />
      Just
      <span
        className="ml-1 text-yellow-300"
        style={{ fontFamily: 'Anton, sans-serif'}}
      >
        10 Seconds
      </span>
    </h1>
    <p
      className="mt-1 text-xs sm:text-sm text-white/80 sm:mt-2"
      style={{ fontFamily: 'Gilroy, sans-serif' }}
    >
      Say goodbye to complex editing
    </p>
    <div className="flex justify-center mt-2 sm:mt-8">
      <Link href="/upload-video">
        <div
          className="flex justify-center items-center gap-1 px-4 py-3 sm:px-5 sm:py-4 font-black text-xs sm:text-[16px] text-black bg-white rounded-full cursor-pointer hover:shadow w-[180px] sm:w-[216px]"
          style={{ fontFamily: 'Gilroy, sans-serif' }}
        >
          <img
            src="https://capsaistore.blob.core.windows.net/capsaiassets/Drawing_icon.png"
            alt=""
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
          Add Viral Subtitles
        </div>
      </Link>
    </div>
  </div>

  {/* Lower Half - From Image */}
  <div className="w-full bg-[#007bff]">
    <Link href="/upload-video" className="block w-full">
      <Image
        src="https://capsaistore.blob.core.windows.net/capsaiassets/PromotionalBannerBlog.png"
        alt="Add Viral Subtitles"
        width={800}
        height={400}
        className="w-[380px] h-[260px]  sm:h-[320px] cursor-pointer"
      />
    </Link>
  </div>
</div>

  );
};

export default PromotionalBannerBlog;