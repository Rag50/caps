'use client'

import { useRef, useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';
import FAQ from './FAQ';
import HTDS from './HTDS';
import Header from './Header';
import POP from './POP';
import { HashLoader } from 'react-spinners';

const getYouTubeID = (inputUrl) => {
  try {
    const urlObj = new URL(inputUrl);
    const hostname = urlObj.hostname;

    if (hostname.includes('youtube.com')) {
      if (urlObj.pathname.startsWith('/watch')) {
        return urlObj.searchParams.get('v');
      } else if (urlObj.pathname.startsWith('/shorts/')) {
        return urlObj.pathname.split('/shorts/')[1].split('?')[0];
      }
    } else if (hostname === 'youtu.be') {
      return urlObj.pathname.slice(1);
    }
  } catch {
    return null;
  }
};


const validateYouTubeUrl = (url) => {
  const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
  return pattern.test(url);
};

const Thumbnail = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [isFetching, setIsFetching] = useState(false);
  const [videoData, setVideoData] = useState(null);
  const [hasMounted, setHasMounted] = useState(false);
  // --- NEW: State for loading percentage ---
  const [fetchPercentage, setFetchPercentage] = useState(0);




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
  
  

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  const handleGetVideo = async () => {
    setError('');
    setVideoData(null);
    setIsFetching(true);

    if (!url.trim() || !validateYouTubeUrl(url)) {
      setError('Please enter a valid YouTube Video or Shorts URL.');
      setIsFetching(false);
      return;
    }

    const videoId = getYouTubeID(url);
    if (!videoId) {
      setError('Invalid YouTube URL. Please check and try again.');
      setIsFetching(false);
      return;
    }

    const qualities = ['maxresdefault', 'hqdefault', 'sddefault', 'mqdefault'];
    let foundThumbnail = null;

    for (const quality of qualities) {
      const testUrl = `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
      try {
        const response = await fetch(testUrl, { method: 'HEAD' });
        if (response.ok) {
          foundThumbnail = testUrl;
          break;
        }
      } catch (_) {}
    }

    if (foundThumbnail) {
      setVideoData({
        title: `YouTube Thumbnail`,
        thumbnail: foundThumbnail,
        isShorts: url.includes('/shorts/'),
      });
    } else {
      setError('Thumbnail not found. Try another video.');
    }

    setIsFetching(false);
  };

  const handleClear = () => {
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
  };

  const handleDownload = async () => {
    if (!videoData?.thumbnail) return;
    try {
      const response = await fetch(videoData.thumbnail);
      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `${getYouTubeID(url) || 'thumbnail'}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(objectUrl);
      setShowPromo(true);
      setTimeout(() => {
        promoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (e) {
      console.error(e);
      setError("Couldn't download image. Try right-clicking and 'Save Image As...'.");
    }
  };

  const resetToInput = () => {
    setVideoData(null);
    setError('');
    setShowPromo(false);
  };

  return (
    <div className="min-h-scree bg-[#F5F5F5] dark:bg-black">
      <Header />
      <div className="max-w-3xl px-4 pb-16 mx-auto">
        <div className="p-5 bg-white shadow-lg rounded-3xl dark:bg-[#27272A]">
          {!videoData ? (
            <>
              <div className="flex flex-col gap-4 mb-2 md:flex-row">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-gray-50 dark:bg-black dark:border-gray-700">
                    <img src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/thumbnail.png" alt="Thumbnail" className="inline-block w-10 h-10 shrink-0" />
                    <input
                      type="text"
                      placeholder="Drop YouTube Video or Shorts URL"
                      value={url}
                      onChange={(e) => {
                        const input = e.target.value;
                        setUrl(input);
                        if (input.trim() === '') setError('');
                      }}
                      className="flex-1 min-w-0 text-lg text-black placeholder-gray-400 bg-transparent border-0 focus:ring-0 focus:outline-none dark:text-white dark:placeholder-gray-500"
                    />
                  </div>
                </div>
                {isFetching ? (
                  <div className='flex items-center justify-center gap-2 px-4 py-2 font-semibold text-white bg-black text-md hover:bg-gray-800 rounded-2xl'>
                    <HashLoader size={40} color="#ff0000" speedMultiplier={1.5} /> Fetching {fetchPercentage}%
                  </div>
                ) : (
                  <button onClick={handleGetVideo} className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-2xl dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]">
                    <Download /> Get Thumbnail
                  </button>
                )}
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
              <div className="flex flex-col gap-6 mb-6 md:flex-row">
                <div className="relative flex-1 min-w-0">
                  <div className="flex items-center gap-3 p-4 border rounded-2xl bg-gray-50 dark:bg-[#1A1A1A] dark:border-gray-700">
                    <img src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/thumbnail.png" alt="Reels" className="inline-block w-8 h-8 align-middle" />
                    <span className="overflow-hidden text-lg text-gray-500 truncate dark:text-gray-300 whitespace-nowrap">{url}</span>
                  </div>
                </div>
                <button disabled className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl">
                  <Download /> Get Thumbnail
                </button>
              </div>

              <div className="flex flex-col items-center gap-6 lg:flex-row">
                <div className="relative flex items-center justify-center w-full lg:w-[60%] h-full bg-gray-400 dark:bg-gray-900/40 rounded-xl">
                  {hasMounted ? (
                    <img
                      src={videoData.thumbnail}
                      alt="Video thumbnail"
                      className={`rounded-2xl ${videoData.isShorts ? 'w-[200px] h-[270px]' : 'w-full h-auto object-contain'}`}
                    />
                  ) : (
                    <div className="h-[270px] w-[200px] bg-gray-200 rounded-2xl" />
                  )}
                  <button onClick={resetToInput} className="absolute flex items-center justify-center h-9 w-9 rounded-xl top-2 right-2 bg-white/80 hover:bg-white dark:bg-white/20 dark:hover:bg-white/30">
                    <X size={18} />
                  </button>
                </div>

                <div ref={promoRef} className="relative flex flex-col flex-1 w-full gap-0 space-y-3 md:gap-8 lg:h-80">
                  <div className="mt-2 md:mt-[80px]">
                    <button onClick={handleDownload} className="flex items-center justify-center w-full py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-xl dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]">
                      <Download className="mr-2" size={20} /> Download Now
                    </button>
                    <button onClick={handleClear} className="w-full py-3 mt-3 text-lg font-semibold bg-gray-100 dark:bg-[#1A1A1A] dark:border-gray-700 border border-gray-200 rounded-xl">
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        {showPromo && <POP />}
      </div>
      <HTDS />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Thumbnail;
