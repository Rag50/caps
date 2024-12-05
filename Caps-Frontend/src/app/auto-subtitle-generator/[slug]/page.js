"use client";
import React, { useEffect, useState } from "react";
import client from "../../../sanity";
import ReaderPage from "../../../components/auto-subtitle-generator/readerpage";
const readerpage = ({ params }) => {
  const [blog, setBlog] = useState(null);
  const { slug } = params; // Access the slug from params

  useEffect(() => {
    if (slug) {
    
      const fetchBlog = async () => {
        const query = `*[_type == "Fetures" &&  Language == $slug][0]{_id, Language,  titleImage,ctaImage,stepImages}`;
        try {
          const result = await client.fetch(query, { slug });
        
          setBlog(result);
        } catch (error) {
          console.error("Error fetching blog:", error);
        }
      };

      fetchBlog();
    }
  }, [slug]);

  if (!blog) return <div>Loading...</div>;
  return <ReaderPage blog={blog}/>;
};

export default readerpage;
