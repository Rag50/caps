'use client'

import { useRef, useState } from 'react';
import { Download, X, ChevronDown, Loader2 } from 'lucide-react';
import Link from 'next/link';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';
import Header from './Header';
import POP from './POP';
import HTDS from './HTDS';
import FAQ from './FAQ';


const Reels = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const formatOptions = ['mp4 (360p)', 'mp4 (720p)', 'mp4 (1080p)'];
  const [format, setFormat] = useState(formatOptions[1]); // Default to 720p
    
  const handleSelect = (option) => {
    setFormat(option);
    setIsOpen(false);
  };

  const validateInstagramReel = (url) => {
    const pattern = /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:reel|p|tv)\/[a-zA-Z0-9_-]+/;
    return pattern.test(url);
  };

  const handleGetVideo = async () => {
    setError('');
    
    if (!url.trim() || !validateInstagramReel(url)) {
      setError('Please enter a valid Instagram Reel URL.');
      return;
    }

    setLoading(true);
    setVideoData(null);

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
      setError('An error occurred. Please check the server and try again.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };
   
  const handleClear = () => {
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
  };
  
  const handleDownload = async () => {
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
    <div className="min-h-scree bg-[#F5F5F5]">
      {/* Header */}
      <Header/>
      
      {/* Main Container */}
      <div className="max-w-3xl px-4 pb-16 mx-auto">
        <div className="p-5 bg-white shadow-lg rounded-3xl">
          {!videoData ? (
            <>
              {/* Input Section */}
              <div className="flex flex-col gap-4 mb-2 md:flex-row">
                {/* Input Wrapper */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-gray-50">
                    <img
                      src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png"
                      alt="YT shorts"
                      className="inline-block w-6 h-6 shrink-0"
                    />
                    <input
                      type="text"
                      placeholder="Paste Instagram Reel URL here"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="flex-1 min-w-0 text-lg bg-transparent border-0 focus:ring-0 focus:outline-none"
                      disabled={loading}
                    />
                  </div>
                </div>
                {/* Submit Button */}
                <button
                  onClick={handleGetVideo}
                  className="flex items-center justify-center gap-2 px-4 py-1 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-2xl disabled:bg-gray-500"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Download />
                  )}
                  {loading ? 'Getting Reel...' : 'Get Reel'}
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
                    <div className="flex items-center gap-3 p-4 border rounded-2xl bg-gray-50">
                      <img src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png" alt="Reels" className="inline-block w-6 h-6 align-middle"/>
                      <span className="overflow-hidden text-lg text-gray-500 truncate whitespace-nowrap">{url}</span>
                    </div>
                  </div>
                  <button disabled className="flex items-center justify-center gap-2 px-4 py-1 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl">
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
                        poster="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png"
                      >
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      <div className="flex flex-col items-center justify-center w-[200px] h-[270px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl">
                        <img 
                          src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png" 
                          alt="Instagram Reel"
                          className="w-16 h-16 mb-2"
                        />
                        <p className="text-white text-sm font-semibold text-center">Instagram Reel</p>
                        <p className="text-white text-xs text-center mt-1">Ready to Download</p>
                      </div>
                    )}
                    <button
                      onClick={resetToInput}
                      className="absolute flex items-center justify-center h-9 w-9 rounded-xl top-2 right-2 bg-white/80 hover:bg-white"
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
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="flex items-center justify-center w-full py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-xl disabled:bg-gray-500"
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
      <FAQ/>
      <Footer/>
    </div>
  )
}

export default Reels;