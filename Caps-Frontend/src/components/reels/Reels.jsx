'use client'

import { useRef } from 'react';
import React, { useState, useCallback, useMemo,useEffect } from 'react';
import { Download, X, ChevronDown, Loader2 } from 'lucide-react';
import Link from 'next/link';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';
import Header from './Header';
import POP from './POP';
import HTDS from './HTDS';
import FAQ from './FAQ';
import Whyuse from './Whyuse';
import Downloader from './Downloader';


const Reels = () => {
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const formatOptions = ['mp4 (360p)', 'mp4 (720p)', 'mp4 (1080p)'];
  const [format, setFormat] = useState(formatOptions[1]); // Default to 720p
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  // --- NEW: State for loading percentage ---
    const [fetchPercentage, setFetchPercentage] = useState(0);

    
// Utility Functions
const generateFilename = (prefix = "instagram", extension = "mp4") => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${prefix}-${timestamp}.${extension}`;
};


// --- NEW: Effect for percentage loading animation ---
  useEffect(() => {
    let intervalId;

    if (isLoading) {
      // Start an interval to increment the percentage
      intervalId = setInterval(() => {
        setFetchPercentage(prev => {
          // Stop incrementing once it reaches 90%
          if (prev >= 90) {
            clearInterval(intervalId);
            return 90;
          }
          // Increment the percentage
          return prev + 1;
        });
      }, 130); // Adjust the interval time (in ms) to control speed
    } else {
      // If not fetching, ensure percentage is reset to 0
      setFetchPercentage(0);
    }

    // Cleanup function: clear the interval when the component unmounts
    // or when isFetching becomes false.
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isLoading]);

const validateInstagramURL = (postUrl) => {
  if (!postUrl) {
    return "Instagram URL was not provided";
  }

  if (!postUrl.includes("instagram.com/")) {
    return "Invalid URL does not contain Instagram domain";
  }

  if (!postUrl.startsWith("https://")) {
    return 'Invalid URL it should start with "https://www.instagram.com..."';
  }

  const postRegex = /^https:\/\/(?:www\.)?instagram\.com\/p\/([a-zA-Z0-9_-]+)\/?/;
  const reelRegex = /^https:\/\/(?:www\.)?instagram\.com\/reels?\/([a-zA-Z0-9_-]+)\/?/;
  const shareRegex = /^https:\/\/(?:www\.)?instagram\.com\/share\/([a-zA-Z0-9_-]+)\/?/;

  if (!postRegex.test(postUrl) && !reelRegex.test(postUrl) && !shareRegex.test(postUrl)) {
    return "URL does not match Instagram post, reel, or share format";
  }

  return "";
};

const getPostIdFromUrl = async (postUrl) => {
  const shareRegex = /^https:\/\/(?:www\.)?instagram\.com\/share\/([a-zA-Z0-9_-]+)\/?/;
  const postRegex = /^https:\/\/(?:www\.)?instagram\.com\/p\/([a-zA-Z0-9_-]+)\/?/;
  const reelRegex = /^https:\/\/(?:www\.)?instagram\.com\/reels?\/([a-zA-Z0-9_-]+)\/?/;

  if (shareRegex.test(postUrl)) {
    try {
      const reelId = await fetchReelIdFromShareURL(postUrl);
      return reelId;
    } catch (error) {
      throw new Error('Error resolving share URL');
    }
  }

  const postMatch = postUrl.match(postRegex);
  if (postMatch?.[1]) {
    return postMatch[1];
  }

  const reelMatch = postUrl.match(reelRegex);
  if (reelMatch?.[1]) {
    return reelMatch[1];
  }

  throw new Error('Unable to extract post ID from URL');
};

const fetchReelIdFromShareURL = async (shareUrl) => {
  try {
    const response = await fetch(shareUrl, { method: 'GET', redirect: 'follow' });

    if (!response.ok) {
      throw new Error("Failed to fetch share URL");
    }

    const match = response.url.match(/reel\/([a-zA-Z0-9_-]+)/);
    if (!match || !match[1]) {
      throw new Error("Reel ID not found in the final URL after redirect");
    }

    return match[1];
  } catch (error) {
    // Re-throwing the original error or a new one
    throw new Error("Error fetching or parsing share URL");
  }
};

const downloadFile = async (videoUrl, filename) => {
  try {
    const response = await fetch(videoUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch the video for download.");
    }

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(blobUrl); // Cleanup
  } catch (error) {
    console.error("Download error:", error);
    throw new Error("Error during file download");
  }
};

// Core downloader logic
class InstagramDownloaderCore {
  config;

  constructor(config = {}) {
    this.config = {
      enableWebpage: true,
      enableGraphQL: true,
      customHeaders: {},
      onDownloadStart: () => {},
      onDownloadComplete: () => {},
      onDownloadError: () => {},
      ...config
    };
  }

  async getVideoInfo(postUrl) {
    const validationError = validateInstagramURL(postUrl);
    if (validationError) {
      throw new Error(validationError);
    }

    const postId = await getPostIdFromUrl(postUrl);
    let videoInfo = null;

    if (this.config.enableWebpage) {
      try {
        videoInfo = await this.getVideoFromHTML(postId);
        if (videoInfo) return videoInfo;
      } catch (error) {
        console.warn('HTML method failed:', error);
      }
    }

    if (this.config.enableGraphQL) {
      try {
        videoInfo = await this.getVideoFromGraphQL(postId);
        if (videoInfo) return videoInfo;
      } catch (error) {
        console.warn('GraphQL method failed:', error);
      }
    }

    throw new Error('Unable to fetch video information. The post may be private or not a video.');
  }

   async getVideoFromHTML(postId) {
    const url = `https://www.instagram.com/p/${postId}/`;
    
    const headers = {
      accept: "*/*",
      host: "www.instagram.com",
      referer: "https://www.instagram.com/",
      DNT: "1",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "same-origin",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/117.0",
      ...this.config.customHeaders,
    };

    const response = await fetch(url, { headers });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch post HTML: ${response.status}`);
    }

    const htmlData = await response.text();
    
    // Simple regex to extract video URL from meta tags
    const videoMatch = htmlData.match(/<meta property="og:video" content="([^"]+)"/);
    const widthMatch = htmlData.match(/<meta property="og:video:width" content="([^"]+)"/);
    const heightMatch = htmlData.match(/<meta property="og:video:height" content="([^"]+)"/);

    if (!videoMatch) {
      return null;
    }

    return {
      filename: generateFilename("instagram-video"),
      width: widthMatch?.[1] || "",
      height: heightMatch?.[1] || "",
      videoUrl: videoMatch[1],
    };
  }

    async getVideoFromGraphQL(postId) {
    const requestData = {
      av: "0",
      __d: "www",
      __user: "0",
      __a: "1",
      __req: "3",
      __hs: "19624.HYP:instagram_web_pkg.2.1..0.0",
      dpr: "3",
      __ccg: "UNKNOWN",
      __rev: "1008824440",
      __s: "xf44ne:zhh75g:xr51e7",
      __hsi: "7282217488877343271",
      __dyn: "7xeUmwlEnwn8K2WnFw9-2i5U4e0yoW3q32360CEbo1nEhw2nVE4W0om78b87C0yE5ufz81s8hwGwQwoEcE7O2l0Fwqo31w9a9x-0z8-U2zxe2GewGwso88cobEaU2eUlwhEe87q7-0iK2S3qazo7u1xwIw8O321LwTwKG1pg661pwr86C1mwraCg",
      __csr: "gZ3yFmJkillQvV6ybimnG8AmhqujGbLADgjyEOWz49z9XDlAXBJpC7Wy-vQTSvUGWGh5u8KibG44dBiigrgjDxGjU0150Q0848azk48N09C02IR0go4SaR70r8owyg9pU0V23hwiA0LQczA48S0f-x-27o05NG0fkw",
      __comet_req: "7",
      lsd: "AVqbxe3J_YA",
      jazoest: "2957",
      __spin_r: "1008824440",
      __spin_b: "trunk",
      __spin_t: "1695523385",
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: "PolarisPostActionLoadPostQueryQuery",
      variables: JSON.stringify({
        shortcode: postId,
        fetch_comment_count: "null",
        fetch_related_profile_media_count: "null",
        parent_comment_count: "null",
        child_comment_count: "null",
        fetch_like_count: "null",
        fetch_tagged_user_count: "null",
        fetch_preview_comment_count: "null",
        has_threaded_comments: "false",
        hoisted_comment_id: "null",
        hoisted_reply_id: "null",
      }),
      server_timestamps: "true",
      doc_id: "10015901848480474",
    };

    const encodedData = new URLSearchParams(requestData).toString();
    const url = "https://www.instagram.com/api/graphql";

    const headers = {
      Accept: "*/*",
      "Accept-Language": "en-US,en;q=0.5",
      "Content-Type": "application/x-www-form-urlencoded",
      "X-FB-Friendly-Name": "PolarisPostActionLoadPostQueryQuery",
      "X-CSRFToken": "RVDUooU5MYsBbS1CNN3CzVAuEP8oHB52",
      "X-IG-App-ID": "1217981644879628",
      "X-FB-LSD": "AVqbxe3J_YA",
      "X-ASBD-ID": "129477",
      "Sec-Fetch-Dest": "empty",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Site": "same-origin",
      "User-Agent": "Mozilla/5.0 (Linux; Android 11; SAMSUNG SM-G973U) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/14.2 Chrome/87.0.4280.141 Mobile Safari/537.36",
      ...this.config.customHeaders,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: encodedData,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch GraphQL data: ${response.status}`);
    }

    const data = await response.json();
    const mediaData = data.data?.xdt_shortcode_media;

    if (!mediaData) {
      return null;
    }

    if (!mediaData.is_video) {
      throw new Error("This post is not a video");
    }

    return {
      filename: generateFilename("instagram-video"),
      width: mediaData.dimensions.width.toString(),
      height: mediaData.dimensions.height.toString(),
      videoUrl: mediaData.video_url,
    };
  }

  async downloadVideo(postUrl) {
    try {
      this.config.onDownloadStart(postUrl);

      const videoInfo = await this.getVideoInfo(postUrl);
      
      if (typeof window !== 'undefined') {
        await downloadFile(videoInfo.videoUrl, videoInfo.filename);
      }

      const result = {
        success: true,
        videoInfo
      };

      this.config.onDownloadComplete(result);
      return result;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      const result = {
        success: false,
        error: errorMessage
      };

      this.config.onDownloadError(errorMessage);
      return result;
    }
  }
}


  // const downloader = useMemo(() => new InstagramDownloaderCore(config), [config]);
  const downloader = useMemo(() => new InstagramDownloaderCore({}), []);

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return url.includes('instagram.com');
    } catch {
      return false;
    }
  };

    const handleDownload = useCallback(async () => {
    if (!url.trim()) {
      setError('Please enter a valid Instagram URL');
      return;
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid Instagram URL');
      return;
    }

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      // Use the external API endpoint
      const apiUrl = `https://reeldowloader-cloned.vercel.app/api/video?postUrl=${encodeURIComponent(url)}`;
      const response = await fetch(apiUrl);

      const result = await response.json();
      console.log('API Response:', result); // Debug log

      if (result.status === 'success' && result.data) {
        // Try to create a video preview using the video URL
        const videoPreviewUrl = result.data.videoUrl;
        
        // Transform the response to match our expected format
        setVideoData({
          thumbnailUrl: videoPreviewUrl, // Use video URL as thumbnail for preview
          caption: 'Instagram Reel - Ready to Download',
          videoUrl: result.data.videoUrl,
          filename: result.data.filename,
          width: result.data.width,
          height: result.data.height
        });
      } else {
        setError('Failed to fetch video information. Please try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [url, downloader]);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleDownload();
  };
  
    
  const handleSelect = (option) => {
    setFormat(option);
    setIsOpen(false);
  };

   
  const handleClear = () => {
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
  };
  

  const handleVideoDownload = async () => {
    if (!videoData || !videoData.videoUrl) {
        setError('Video data is missing. Please try getting the reel again.');
        return;
    }
    setIsDownloading(true);
    setError('');

    try {
        // Fetch the video as a blob
        const response = await fetch(videoData.videoUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch video');
        }
        
        const blob = await response.blob();
        
        // Create a blob URL and trigger download
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = videoData.filename || 'instagram-video.mp4';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the blob URL
        window.URL.revokeObjectURL(blobUrl);

        // Show promo section after download is initiated
        setShowPromo(true);
        setTimeout(() => {
            promoRef.current?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);
    } catch (err) {
        setError('An error occurred during download. Please try again.');
        console.error('Download error:', err);
    } finally {
        setIsDownloading(false);
    }
  };


  const resetToInput = () => {
    setVideoData(null);
    setError('');
    setShowPromo(false);
  };

  return (
    <div className="min-h-scree bg-[#F5F5F5] dark:bg-black">
      {/* Header */}
      <Header/>
      
      {/* Main Container */}
      <div className="max-w-3xl px-4 pb-16 mx-auto">
        <div className="p-5 bg-white shadow-lg rounded-3xl dark:bg-[#27272A]">
          {!videoData ? (
            <>
              {/* Input Section */}
              <div className="flex flex-col gap-4 mb-2 md:flex-row">
                {/* Input Wrapper */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center w-full gap-3 p-4 border bg-gray-50 rounded-2xl dark:bg-black">
                    <img
                      src="https://cdn.capsai.co/i4.png"
                      alt="YT shorts"
                      className="inline-block w-6 h-6 shrink-0"
                    />
                    <input
                      type="text"
                      placeholder="Paste Instagram Reel URL here"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="flex-1 min-w-0 text-lg bg-transparent border-0 focus:ring-0 focus:outline-none"
                      disabled={isLoading}
                    />
                  </div>
                </div>
                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="flex items-center justify-center gap-2 px-4 py-3 md:py-1 font-semibold text-white bg-black text-md rounded-2xl hover:bg-gray-800 disabled:bg-gray-500 dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Download />
                  )}
                  {isLoading ? `Fetching ${fetchPercentage}%` : 'Get Reel'}
                </button>
              </div>
              {error && (
                <div className="flex items-center gap-2 mb-2 text-red-500">
                  <div className="flex items-center justify-center w-6 h-6 border-2 border-red-500 rounded-full">
                    <span className="text-sm font-bold">!</span>
                  </div>
                  <span className="text-lg">{error}</span>
                </div>
              )}
            </>
          ) : (
            <>
                {/* Video Preview Section */}
                <div className="flex flex-col gap-6 mb-6 md:flex-row">
                  <div className="relative flex-1 min-w-0">
                    <div className="flex items-center gap-3 p-4 border bg-gray-50 rounded-2xl dark:bg-black">
                      <img src="https://cdn.capsai.co/i4.png" alt="Reels" className="inline-block w-6 h-6 align-middle"/>
                      <span className="overflow-hidden text-lg text-gray-500 truncate whitespace-nowrap">{url}</span>
                    </div>
                  </div>
                  <button disabled className="flex items-center justify-center gap-2 px-4 py-1 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]">
                    <Download />
                    Get Reel
                  </button>
                </div>

                {/* Video Info Card */}
                <div className="flex flex-col items-center gap-6 lg:flex-row">
                  <div className="relative flex items-center justify-center w-full lg:w-[60%] h-full bg-gray-400 rounded-xl overflow-hidden">
                    {videoData.thumbnailUrl && videoData.thumbnailUrl.includes('.mp4') ? (
                      <video 
                        src={videoData.thumbnailUrl}
                        controls
                        className="object-cover w-[200px] max-w-sm h-[270px] rounded-2xl"
                        poster="https://cdn.capsai.co/i4.png"
                      >
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      <div className="flex flex-col items-center justify-center w-[200px] h-[270px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl">
                        <img 
                          src="https://cdn.capsai.co/i4.png" 
                          alt="Instagram Reel"
                          className="w-16 h-16 mb-2"
                        />
                        <p className="text-white text-sm font-semibold text-center">Instagram Reel</p>
                        <p className="text-white text-xs text-center mt-1">Ready to Download</p>
                      </div>
                    )}
                    <button
                      onClick={resetToInput}
                      className="absolute flex items-center justify-center top-2 right-2 w-9 h-9 rounded-xl bg-white/80 hover:bg-white dark:bg-gray-700"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex flex-col flex-1 w-full space-y-3 lg:h-80">
                    {/* Caption/Title */}
                    <p className="font-semibold text-gray-800 line-clamp-2" title={videoData.caption}>
                      {videoData.caption || "No caption available"}
                    </p>
                    
                    {/* Format Selector */}
                    <div className="relative w-full mt-6">
                      <label className="block mb-1 font-medium text-gray-700 text-md">
                        Select format
                      </label>
                      <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center justify-between w-full h-12 px-4 pr-10 text-base font-extrabold bg-gray-100 border border-gray-300 cursor-pointer rounded-xl hover:bg-gray-50 focus:outline-none"
                      >
                        {format}
                        <ChevronDown className="text-gray-500 group-hover:text-black" />
                      </div>
                      {isOpen && (
                        <div className="absolute left-0 z-10 w-full bg-gray-100 border border-gray-200 shadow-lg top-full rounded-xl">
                          {formatOptions.map((option) => (
                            <div
                              key={option}
                              onClick={() => handleSelect(option)}
                              className={`px-4 py-2 cursor-pointer hover:bg-white ${
                                format === option ? 'font-bold text-black' : 'text-gray-700'
                              }`}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button 
                      onClick={handleVideoDownload}
                      disabled={isDownloading}
                      className="flex items-center justify-center w-full py-3 text-lg font-semibold text-white bg-black rounded-xl hover:bg-gray-800 disabled:bg-gray-500 dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                    >
                      {isDownloading ? (
                        <Loader2 className="mr-2 animate-spin" size={20} />
                      ) : (
                        <Download className="mr-2" size={20} />
                      )}
                      {isDownloading ? 'Downloading...' : 'Download Now'}
                    </button>
                    <button 
                      onClick={handleClear}
                      className="w-full py-3 text-lg font-semibold bg-gray-100 border border-gray-200 rounded-xl"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                {error && (
                    <div className="mt-4 text-center text-red-500">{error}</div>
                )}
            </>
          )}
        </div>

        {showPromo && <POP promoRef={promoRef} /> }
      </div>
      
      <HTDS/>
      <Whyuse/>
      <Downloader/>
      <FAQ/>
      <Footer/>
    </div>
  )
}

export default Reels;