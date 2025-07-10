import React from "react";
import BlogListPage from "../../components/blogs/BlogListPage";
import Footer from "../../components/home/Footer";
import client from "../../sanity";
import Head from 'next/head';
export const metadata = {
  title: "Caps AI Blog",
  description: "Blog Page",
  alternates: {
    canonical: "https://capsai.co/blog",
  },
  keywords:
    " Auto caption generator, AI auto caption generator, best auto caption generator, Bangla auto caption generator, free auto caption generator without watermark, Instagram auto caption generator, Hindi auto caption generator free, free auto caption generator app, Urdu auto caption generator, Marathi auto caption generator, auto caption generator CapCut, auto caption generator AI, auto caption generator app, auto caption generator APK, auto caption generator app free, auto caption generator AI in Hindi, auto caption generator Adobe, auto caption generator Arabic, auto caption generator app mod APK, auto caption generator Android, automatic caption generator app, AI auto caption generator for Instagram, Adobe auto caption generator, AI auto caption generator for Instagram video, AI auto caption generator mod APK, Arabic auto caption generator, audio auto caption generator, auto caption generator mod APK, auto caption generator Bangla, auto caption generator Blink, best auto caption generator free, best auto caption generator app, Bangla auto caption generator app, best auto caption generator Reddit, best AI auto caption generator, best free auto caption generator Reddit, best free auto caption generator app, best free auto caption generator, best Hindi auto caption generator, auto caption generator Canva, auto subtitle generator Chrome extension, auto subtitle generator CapCut, auto subtitle generator Canva, auto subtitle generator Clipchamp, auto subtitle generator Chinese, automatic subtitle generator Canva, automatic subtitle generator CapCut, automatic subtitle generator Chrome, Canva auto caption generator, CapCut auto caption generator, closed caption auto generator, what does auto generated captions mean, what are auto generated captions, cartoon caption examples, caption auto generated meaning, auto generate captions Instagram, auto caption generator DaVinci Resolve, auto caption generator download, auto subtitle generator download, auto subtitle generator DaVinci Resolve free, auto subtitle generator DaVinci, automatic subtitle generator DaVinci, closed caption creator download, auto caption generator free download, auto caption generator APK download, free automatic subtitle generator download, auto caption generator for video free download, how to auto generate captions, what are auto captions, how to auto generate captions on Instagram, auto caption generator free, auto caption generator extension, auto caption generator English India, auto caption generator English Hindi, auto caption generator English, automatic subtitle generator extension, auto caption generator with emoji, auto subtitle generator Firefox extension, closed caption generator Chrome extension, auto subtitle generator After Effects, YouTube auto subtitle generator extension, English India auto caption generator, auto caption generator Hindi to English, how to auto generate captions on YouTube, how to turn on auto generated captions on YouTube, what is auto caption in Word, auto caption generator for video free without watermark, auto caption generator free Reddit, auto caption generator for photo, auto caption generator for video Hindi, auto caption generator for Instagram post, auto caption generator free AI, auto caption generator free app, auto caption generator for video free in Urdu, auto caption generator free in Hindi, free auto caption generator, free AI auto caption generator, free Hindi auto caption generator, free auto caption generator Reddit, free auto caption generator APK, free auto caption generator app for Android, free auto caption generator apps, free Urdu auto caption generator, free auto caption generator for Android, auto caption generator Gujarati, auto caption generator GitHub, auto subtitle generator Google, auto subtitle generator Google extension, AI caption generator free, IG caption generator free, auto quote generator, Gujarati auto caption generator.",
};

export async function generateStaticParams() {
  const query = `*[_type == "post"]{_id, title, slug, publishedAt, titleImage}`;
  const post = await client.fetch(query);

  return post.map((post) => ({
    params: {
      slug: post.slug.current,
    },
  }));
}

export default function BlogList() {
  return (
    <>
      <BlogListPage />
      <footer>
        <Footer />
      </footer>
    </>
  );
}
