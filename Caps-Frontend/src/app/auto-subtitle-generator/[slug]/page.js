import React from "react";
import client from "../../../sanity";
import dynamic from "next/dynamic";
const Footer = dynamic(() => import("../../../components/home/Footer"), {
  ssr: false,
});
const ReaderPage = dynamic(
  () => import("../../../components/auto-subtitle-generator/readerpage"),
  { ssr: false }
);
// import ReaderPage from "../../../components/auto-subtitle-generator/readerpage";
// import Footer from "../../../components/home/Footer";
import { isMobile } from "react-device-detect";
import ButtonUI from "../../../components/ui/uploadButton";
import Image from "next/image";
import { urlFor } from "../../../imageUrlBuilder";

export async function generateMetadata({ params }) {
  const { slug } = params;
  const query = `*[_type == "Fetures" &&  slug.current == $slug][0]{_id, Language,  titleImage,ctaImage,stepImages}`;
  const blog = await client.fetch(query, { slug });

  return {
    title: blog.title,
    description: blog.title,
    openGraph: {
      // images: [
      //   {
      //     url: urlFor(blog.titleImage).width(800).height(600).url(), // ✅ .url() at the end!
      //     width: 800,
      //     height: 600,
      //     alt: blog.title,
      //   },
      // ],
    },
  };
}
export default async function readerpage({ params }) {
  // const [blog, setBlog] = useState(null);

  const { slug } = params;
  const query = `*[_type == "Fetures" &&  slug.current == $slug][0]{_id, Language,title,  titleImage,ctaImage,stepImages}`;
  const blog = await client.fetch(query, { slug });
  return (
    <article>
      <div className="md:mt-10 mt-[100px] mb-20">
        <div className="flex flex-col item-center justify-center md:gap-[100px] gap-[50px] md:px-[120px] px-4">
          <div className="flex flex-col justify-between gap-12 md:flex-row">
            <div className="flex flex-col justify-between w-full md:w-1/2">
              <div className="flex flex-col items-center justify-center bg-white md:items-start">
                <div
                  className={`bg-gradient-to-r bg-transparent from-[rgba(247,226,247,0.8)] via-[rgba(255,230,195,0.3)] to-[rgba(246,211,207,0.4)] py-1 w-[256px] md:w-[193px] px-6 rounded-l-full rounded-r-full overflow-hidden relative`}
                >
                  <div className="flex items-center justify-center">
                    <h1
                      className={`bg-gradient-to-r bg-clip-text text-transparent from-[#D100D5] via-[#FF9820] to-[#FF371E]   text-[14px] `}
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: "italic",
                      }}
                    >
                      Free Subtitle Tool
                    </h1>
                  </div>
                </div>
                <h2
                  className="md:text-[42px] text-[29px] text-center md:text-start font-normal mt-[18px]"
                  style={{ fontFamily: "Anton, sans-serif" }}
                >
                  Easily add {blog.Language} subtitles
                  <br /> to any video
                </h2>
                <h2 className="md:text-[16px] text-center md:text-start text-[14px] text-[#5F6062] mt-[18px]">
                  Capsai offers fast and accurate AI-powered <br />
                  subtitle generation for your videos.
                </h2>
                <div className="mt-8">
                  <ButtonUI
                    buttonname={`Generate ${blog.Language} Subtitles`}
                  />
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="flex py-4 md:py-0 rounded-3xl justify-center items-center bg-[linear-gradient(282.98deg,_rgba(231,_255,_238,_0.6)_2.46%,_rgba(229,_234,_255,_0.6)_51.52%,_rgba(251,_230,_243,_0.6)_95.11%)]">
                {blog.ctaImage && (
                  <Image
                    src={urlFor(blog.ctaImage).url()} // Use the URL builder here
                    alt={blog.title}
                    width={isMobile ? 240 : 386}
                    height={isMobile ? 222 : 400}
                    className="w-[240px] h-full md:w-[386px] md:h-full"
                  />
                )}
              </div>
            </div>
          </div>
          <ReaderPage blog={blog} />
        </div>
      </div>
      <Footer />{" "}
    </article>
  );
}

