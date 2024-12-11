"use client";
import React, { useEffect, useState } from "react";
import client from "../../../sanity";
import ReaderPage from "../../../components/auto-subtitle-generator/readerpage";
import Footer from "../../../components/home/Footer";


const readerpage = ({ params }) => {
  const [blog, setBlog] = useState(null);
  const { slug } = params;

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

  if (!blog)
    return (
      <div role="alert" className="loading-state">
        Loading...
      </div>
    );
  return (
    <div>
      <ReaderPage blog={blog} />
      <Footer />
    </div>
  );
};

export default readerpage;
