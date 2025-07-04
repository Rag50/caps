import YtShorts from "@/components/shorts/YtShorts"
import Head from 'next/head';

const page = () => {
  return (
    <>
    <Head>
      <title>YouTube Shorts Downloader - Fast & Free | CapsAI</title>
      <meta name="description" content="Download YouTube Shorts videos instantly with our fast and free downloader. No watermark, no signup required." />

      {/* ✅ Keywords meta tag */}
      <meta
        name="keywords"
        content="YouTube Shorts downloader, download Shorts videos, Shorts download without watermark, free Shorts download, download YouTube Shorts online"
      />

      <meta name="author" content="CapsAI" />
      <meta property="og:title" content="YouTube Shorts Downloader" />
      <meta property="og:description" content="Fast and free YouTube Shorts downloader. Download videos without watermark in high quality." />
      <meta property="og:image" content="https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png" />
      <meta property="og:url" content="https://capsai.co/youtube-short-downloader" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
    <YtShorts/>
    </>
  )
}

export default page