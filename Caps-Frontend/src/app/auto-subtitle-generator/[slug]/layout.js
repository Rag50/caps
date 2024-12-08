export async function generateMetadata({ params }) {
  const { slug } = params;
  return {
    title: `${slug} Video Subtitle Generator | Capsai`,
    description: `Generate accurate ${slug} subtitles for your videos automatically using AI. Fast and easy subtitle generation tool.`,
    keywords: `${slug} subtitles, video subtitles, ${slug} language, subtitle generator`,
    openGraph: {
      title: `${slug} Video Subtitle Generator | Capsai`,
      description: `Generate accurate ${slug} subtitles for your videos`,
      type: "article",
    },
  };
}

export default function Layout({ children }) {
  return children;
}
