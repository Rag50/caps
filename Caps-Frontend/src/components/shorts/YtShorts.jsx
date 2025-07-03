'use client'

import { useRef, useState, useEffect } from 'react'; // Import useEffect
import { Download, X, ChevronDown } from 'lucide-react';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';
import FAQ from './FAQ'
import HTDS from './HTDS'
import Header from './Header'
import POP from './POP'

const YtShorts = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  // const [isOpen, setIsOpen] = useState(false);
  // const formatOptions = ['mp4 (360p)', 'mp4 (720p)', 'mp4 (1080p)'];
  // const [format, setFormat] = useState(formatOptions[0]);
  const [isFetching, setIsFetching] = useState(false);
  // const [fetchStatus, setFetchStatus] = useState(''); // For more detailed loading text

  // --- NEW: Effect for cleaning up blob URL ---
  // This ensures that if the component unmounts or videoData changes,
  // we release the memory used by the blob URL.
  useEffect(() => {
    return () => {
      if (videoData?.localUrl) {
        URL.revokeObjectURL(videoData.localUrl);
      }
    };
  }, [videoData]);


  // const handleSelect = (option) => {  //Quality Format
  //   setFormat(option);
  //   setIsOpen(false);
  // };

  const validateYouTubeShorts = (url) => {
    const shortsPattern = /youtube\.com\/shorts\/[a-zA-Z0-9_-]+/;
    return shortsPattern.test(url);
  };
  
  // --- UPDATED: handleGetVideo function ---
  const handleGetVideo = async () => {
    setError('');
    setVideoData(null);
    setIsFetching(true);
    // setFetchStatus('Getting video info...');

    if (!url.trim() || !validateYouTubeShorts(url)) {
      setError('Please enter a valid YouTube Shorts URL.');
      setIsFetching(false);
      return;
    }

    try {
      // Step 1: Fetch metadata from your API
      const metaResponse = await fetch('http://localhost:3000/api/download-shorts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const metaData = await metaResponse.json();

      if (!metaResponse.ok || !metaData.success) {
        throw new Error(metaData.error || 'Failed to get video information.');
      }

      // setFetchStatus('Downloading to browser...'); // Update status for the user

      // Step 2: Fetch the actual video file using the temporary URL
      const videoResponse = await fetch(`http://localhost:3000${metaData.downloadUrl}`);
      if (!videoResponse.ok) {
          throw new Error('Failed to download video file.');
      }

      // Step 3: Convert the video response to a Blob
      const videoBlob = await videoResponse.blob();

      // Step 4: Create a local, stable URL from the Blob
      const localUrl = URL.createObjectURL(videoBlob);
      
      // Step 5: Store the new local URL and other data in state
      setVideoData({
        title: metaData.title,
        duration: `${metaData.duration}s`,
        localUrl: localUrl, // Use the local blob URL
      });

    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
      setVideoData(null); // Ensure no old data is shown on error
    } finally {
      setIsFetching(false);
      // setFetchStatus('');
    }
  };
  
  const revokeCurrentBlobUrl = () => {
    if (videoData?.localUrl) {
      URL.revokeObjectURL(videoData.localUrl);
    }
  };

  const handleClear = () => {
    revokeCurrentBlobUrl(); // Clean up memory
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
  };
  
  // --- UPDATED: handleDownload function ---
  const handleDownload = () => {
    setShowPromo(true);

    // No need to fetch again, we use the local URL
    if (!videoData?.localUrl) {
      setError('No video to download.');
      return;
    }

    // Create a link element to trigger the download
    const a = document.createElement('a');
    a.href = videoData.localUrl; // Use the stable blob URL
    a.download = `${videoData.title || 'video'}.mp4`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // No need to revoke here, as the user might want to play it still.
    // The URL will be revoked when they clear or get a new video.

    setTimeout(() => {
        promoRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        });
    }, 200);
  };

  const resetToInput = () => {
    revokeCurrentBlobUrl(); // Clean up memory
    setVideoData(null);
    setError('');
    setShowPromo(false);
  };

  return (
    <div className="min-h-screen">
      <Header/>
      
      <div className="max-w-3xl px-4 pb-16 mx-auto">
        <div className="p-5 bg-white shadow-lg rounded-3xl">
          {!videoData ? (
            <>
              {/* Input Section */}
              <div className="flex flex-col gap-4 mb-2 md:flex-row">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center w-full gap-3 p-4 border rounded-2xl">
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
                      className="flex-1 min-w-0 text-lg border-0 textbg-transparent focus:ring-0 focus:outline-none"
                    />
                  </div>
                </div>
                {/* Submit Button */}
                {isFetching ? (
                  <button
    disabled
    className="flex items-center justify-center gap-3 px-4 py-3 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl w-[170px]"
  >
    {/* Loader Container */}
    <div className="relative w-6 h-6 animate-gradient-spin">
      {/* The Gradient Circle */}
      {/* Adjust the `from` and `to` colors to match your brand! */}
      <div className="absolute w-full h-full rounded-full bg-gradient-to-tr from-violet-500 to-pink-500"></div>
      
      {/* The "Mask" that creates the ring shape */}
      {/* It's slightly smaller than the parent and matches the button's background */}
      <div className="absolute w-[calc(100%-8px)] h-[calc(100%-8px)] bg-black rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
    </div>
    <span className="text-white/80">Loading...</span>
  </button>
                ) : (
                  <button
                    onClick={handleGetVideo}
                    className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-2xl"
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
                <div className="flex flex-col gap-6 mb-6 md:flex-row">
                  <div className="relative flex-1 min-w-0">
                    <div className="flex items-center gap-3 p-4 border rounded-2xl bg-gray-50">
                      <img src="https://capsaistore.blob.core.windows.net/capsaiassets/icons/YTshorts.png" alt="YT shorts" className="inline-block w-6 h-6 align-middle"/>
                      <span className="overflow-hidden text-lg text-gray-500 truncate whitespace-nowrap">{url}</span>
                    </div>
                  </div>
                  <button disabled className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl">
                    <Download />
                    Get Video
                  </button>
                </div>

                {/* Video Preview Card */}
                <div className="flex flex-col items-center gap-6 lg:flex-row">
                  {/* Image Section */}
                  <div className="relative flex items-center justify-center w-full lg:w-[60%] h-full bg-gray-400 rounded-xl">
                    {/* --- UPDATED: Use the localUrl for the video source --- */}
                    <video 
                      src={videoData.localUrl}
                      controls
                      className="object-cover w-[200px] max-w-sm h-[270px] rounded-2xl"
                    />
                    <button
                      onClick={resetToInput}
                      className="absolute flex items-center justify-center h-9 w-9 rounded-xl top-2 right-2 bg-white/80 hover:bg-white"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Right Side - Form and Buttons */}
                  <div ref={promoRef} className="relative flex flex-col flex-1 w-full gap-0 space-y-3 md:gap-8 lg:h-80">
                    <div className="mt-2 md:mt-12">
                          <button 
                          onClick={handleDownload}
                          className="flex items-center justify-center w-full py-3 mt-0 mb-1 text-lg font-semibold text-white bg-black md:mb-3 sm:mt-8 hover:bg-gray-800 rounded-xl"
                        >
                          <Download className="mr-2" size={20} />
                          Download Now
                        </button>

                        <button 
                          onClick={handleClear}
                          className="w-full py-3 mt-1 text-lg font-semibold bg-gray-100 border border-gray-200 md:mt-3 rounded-xl"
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
      
      <HTDS/>
      <FAQ/>
      <Footer/>
    </div>
  )
}

export default YtShorts;