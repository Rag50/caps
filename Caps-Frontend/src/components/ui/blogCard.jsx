import Link from "next/link";
import Image from "next/Image";
import { urlFor } from "../../imageUrlBuilder";
const BlogCard = ({ blog }) => {
  console.log(blog)
  return (
    <>
      <Link href={`/auto-subtitle-generator/${blog.Language}`} className="">
        <Image
         src={urlFor(blog.titleImage).url()} 
          alt={blog.title}
          className="w-full h-[200px]"
          width={350}
          height={200}
        />

        <div className="text-[#B0B0B0] text-[14px] mt-[10px]">
          {new Date(blog.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </div>

        <div className="md:text-2xl text-xl font-bold pr-12 mt-[10px]">
          {blog.title}
        </div>
      </Link>
    </>
  );
};
export default BlogCard;
