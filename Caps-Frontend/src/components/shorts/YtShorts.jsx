'use client'

import { useRef, useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';
import FAQ from './FAQ'
import HTDS from './HTDS'
import Header from './Header'
import POP from './POP'
import { HashLoader } from 'react-spinners';
import GoogleAd from "../../app/youtube-short-downloader/GoogleAd";


const YtShorts = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  // --- NEW: State for loading percentage ---
  const [fetchPercentage, setFetchPercentage] = useState(0);
  // --- NEW: State for quality selection ---
  const [selectedQuality, setSelectedQuality] = useState('720p');
  const [showQualityDropdown, setShowQualityDropdown] = useState(false);
  const qualityDropdownRef = useRef(null);

  // Effect for cleaning up blob URL
  useEffect(() => {
    return () => {
      if (videoData?.localUrl) {
        URL.revokeObjectURL(videoData.localUrl);
      }
    };
  }, [videoData]);

  // --- NEW: Effect for percentage loading animation ---
  useEffect(() => {
    let intervalId;

    if (isFetching) {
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
  }, [isFetching]);

  // --- NEW: Effect for handling clicks outside quality dropdown ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (qualityDropdownRef.current && !qualityDropdownRef.current.contains(event.target)) {
        setShowQualityDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const validateYouTubeShorts = (url) => {
    const shortsPattern = /youtube\.com\/shorts\/[a-zA-Z0-9_-]+/;
    return shortsPattern.test(url);
  };
  
  const handleGetVideo = async () => {
    setError('');
    setVideoData(null);
    setIsFetching(true); // This will trigger the percentage animation

    if (!url.trim() || !validateYouTubeShorts(url)) {
      setError('Please enter a valid YouTube Shorts URL.');
      setIsFetching(false);
      return;
    }

    try {
      const metaResponse = await fetch('https://capsaiop.shop/api/download-shorts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, quality: selectedQuality }),
      });

      const metaData = await metaResponse.json();

      if (!metaResponse.ok || !metaData.success) {
        throw new Error(metaData.error || 'Failed to get video information.');
      }
      
      // Once metadata is fetched, the loading continues until the blob is ready.
      // The percentage will keep increasing towards 90.

      const videoResponse = await fetch(`https://capsaiop.shop${metaData.downloadUrl}`);
      if (!videoResponse.ok) {
          throw new Error('Failed to download video file.');
      }

      const videoBlob = await videoResponse.blob();
      const localUrl = URL.createObjectURL(videoBlob);
      
      // When data is ready, we set it, and the normal flow continues.
      setVideoData({
        title: metaData.title,
        duration: `${metaData.duration}s`,
        localUrl: localUrl,
      });

    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
      setVideoData(null);
    } finally {
      setIsFetching(false); // This will stop the animation and reset the percentage
    }
  };
  
  const revokeCurrentBlobUrl = () => {
    if (videoData?.localUrl) {
      URL.revokeObjectURL(videoData.localUrl);
    }
  };

  const handleClear = () => {
    revokeCurrentBlobUrl();
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
    setShowQualityDropdown(false);
  };
  
  const handleDownload = () => {
    setShowPromo(true);

    if (!videoData?.localUrl) {
      setError('No video to download.');
      return;
    }

    const a = document.createElement('a');
    a.href = videoData.localUrl;
    a.download = `${videoData.title || 'video'}.mp4`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => {
        promoRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        });
    }, 200);
  };

  const resetToInput = () => {
    revokeCurrentBlobUrl();
    setVideoData(null);
    setError('');
    setShowPromo(false);
    setShowQualityDropdown(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-black">
      <div className='flex w-full'>
        <GoogleAd adSlot="2176586988" className='hidden md:w-[20%] sm:block'/>

        <div className='md:w-[60%]'>
          <Header/>
          <div className="max-w-3xl px-4 pb-16 mx-auto dark:bg-black">
            <div className="p-5 bg-white shadow-lg rounded-3xl dark:bg-[#27272A]">
              {!videoData ? ( //videoData
                <>
                  {/* Input Section */}
                  <div className="flex flex-col gap-4 mb-2 md:flex-row">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-[#F5F5F5] dark:bg-black">
                        <img
                          src="https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png"
                          alt="YT shorts"
                          className="inline-block w-6 h-6 shrink-0"
                        />
                        <input
                          type="text"
                          placeholder="Drop YouTube Shorts link"
                          value={url}
                          onChange={(e) => {
                            const input = e.target.value;
                            setUrl(input);
                            if (input.trim() === '') {
                              setError('');
                            }
                          }}
                          className="flex-1 min-w-0 text-lg border-0 textbg-transparent focus:ring-0 focus:outline-none bg-[#F5F5F5] dark:bg-black"
                        />
                      </div>
                    </div>
                    
                    {/* Quality Dropdown */}
                    <div className="relative" ref={qualityDropdownRef}>
                      <button
                        onClick={() => setShowQualityDropdown(!showQualityDropdown)}
                        className="flex items-center justify-between gap-2 px-4 py-3 text-lg font-semibold bg-gray-100 border border-gray-200 rounded-2xl md:w-[120px] dark:bg-[#27272A] dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700"
                      >
                        <span>{selectedQuality}</span>
                        <svg
                          className={`w-4 h-4 transition-transform ${showQualityDropdown ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {showQualityDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg z-10 dark:bg-[#27272A] dark:border-gray-600">
                          {['360p', '420p', '720p', '1080p'].map((quality) => (
                            <button
                              key={quality}
                              onClick={() => {
                                setSelectedQuality(quality);
                                setShowQualityDropdown(false);
                              }}
                              className={`w-full px-4 py-3 text-left text-lg hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-2xl last:rounded-b-2xl ${
                                selectedQuality === quality ? 'bg-gray-100 dark:bg-gray-700 font-semibold' : ''
                              }`}
                            >
                              {quality}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* --- UPDATED: Submit Button with Percentage Loader --- */}
                    {isFetching ? (
                      <div className='flex items-center justify-center gap-2 px-4 py-3 text-md font-semibold text-white bg-black rounded-2xl md:w-[170px] dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]'>
                        <HashLoader
                          size={28}
                          color="#ff0000"
                          speedMultiplier={1.5}
                        />
                        Fetching {fetchPercentage}%
                      </div>
                    ) : (
                      <button
                        onClick={handleGetVideo}
                        className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-2xl md:w-[170px] dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                      >
                        <Download />
                        Get Video
                      </button>
                    )}
                  </div>

                  {error &&  (
                    <div className="flex items-center gap-2 mb-2 text-red-500">
                      <div className="flex items-center justify-center w-6 h-6 border-2 border-red-500 rounded-full">
                        <span className="text-sm font-bold">!</span>
                      </div>
                      <span className="text-lg">{error}</span>
                    </div>
                  )}
                </>
              ):(<>
                    {/* Video Preview Section */}
                    <div className="flex flex-col gap-6 mb-6 md:flex-row w-[360px] sm:w-full">
                      <div className="relative flex-1 min-w-0">
                        <div className="flex items-center gap-3 p-4 border rounded-2xl bg-gray-50 dark:bg-black">
                          <img src="https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png" alt="YT shorts" className="inline-block w-6 h-6 align-middle"/>
                          <span className="overflow-hidden text-lg text-gray-500 truncate whitespace-nowrap">{url}</span>
                        </div>
                      </div>
                      <button disabled className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl md:w-[170px] dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]">
                        <Download />
                        Get Video
                      </button>
                    </div>

                    {/* Video Preview Card */}
                    <div className="flex flex-col items-center gap-6 lg:flex-row">
                      <div className="relative flex items-center justify-center w-[200px] lg:w-[60%] h-full bg-gray-400 rounded-xl">
                        <video 
                          src={videoData.localUrl}
                          // src='http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
                          controls
                          className="object-cover w-[200px] max-w-sm h-[270px] rounded-2xl"
                        />
                        <button
                          onClick={resetToInput}
                          className="absolute flex items-center justify-center h-9 w-9 rounded-xl top-2 right-2 bg-white/80 hover:bg-white dark:bg-gray-700"
                        >
                          <X size={18} />
                        </button>
                      </div>

                      <div ref={promoRef} className="relative flex flex-col flex-1 w-full gap-0 space-y-3 md:gap-8 lg:h-80">
                        <div className="mt-2 md:mt-12">
                              <button 
                              onClick={handleDownload}
                              className="flex items-center justify-center w-full py-3 mt-0 mb-1 text-lg font-semibold text-white bg-black md:mb-3 sm:mt-8 hover:bg-gray-800 rounded-xl dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                            >
                              <Download className="mr-2" size={20} />
                              Download Now
                            </button>

                            <button 
                              onClick={handleClear}
                              className="w-full py-3 mt-1 text-lg font-semibold bg-gray-100 border border-gray-200 md:mt-3 rounded-xl dark:bg-black"
                            >
                              Clear
                            </button>
                          
                        </div>
                      </div>
                    </div>
              </>)}
            </div>

            {showPromo && (<POP/>)}
          </div>
        </div>

        <GoogleAd adSlot="9634622219" className='hidden sm:block md:w-[20%]'/>
      </div>
      
      
      <HTDS/>
      
      <FAQ/>
      <Footer/>
    </div>
  )
}

export default YtShorts;