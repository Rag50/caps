// d:/caps/Caps-Frontend/src/app/blogs/[slug]/page.js
"use client";
import React, { useEffect, useState } from "react";
import client from '../../sanity';
import { useRouter } from "next/router";

const BlogContentPage = ({blog}) => {
  

  return (
    <div>
      <h1>{blog.title}</h1>
      {blog.image && blog.image.asset && (
        <img
          src={blog.image.asset.url}
          alt={blog.title}
          style={{ width: '100%', height: 'auto' }}
        />
      )}
      <p>Published on: {new Date(blog.publishedAt).toLocaleDateString()}</p>
      <div>{blog.body}</div>
    </div>
  );
};

export default BlogContentPage;
