import React from "react";

const BlogContent = ({ slug }) => {
  return (
    <div>
      <h1>Blog Content for {slug}</h1>
      <p>This is the content of the blog with slug: {slug}</p>
    </div>
  );
};

export default BlogContent;
