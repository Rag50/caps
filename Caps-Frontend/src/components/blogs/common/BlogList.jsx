import React from "react";
import Link from "next/link";

const BlogList = ({ blogs }) => {
  return (
    <ul>
      {blogs.map((blog) => (
        <li key={blog._id}>
          <Link href={`/blog/${blog.slug.current}`}>
            <h2>{blog.title}</h2>
            {blog.image && blog.image.asset && (
              <Image
                src={blog.image.asset.url}
                alt={blog.title}
                width={200}
                height={100}
              />
            )}
            <p>
              Published on: {new Date(blog.publishedAt).toLocaleDateString()}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default BlogList;
