'use client'

import { useRef, useState } from 'react';
import { Download, X,ChevronDown } from 'lucide-react';
import Link from 'next/link';
import "@fontsource/playfair-display/600-italic.css";
import Footer from '../home/Footer';


const Reels = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const formatOptions = ['mp4 (360p)', 'mp4 (720p)', 'mp4 (1080p)'];
  const [format, setFormat] = useState(formatOptions[0]);
  const steps = [
  {
    id: 1,
    text: "Copy the link of the Instagram Reel you want to save.",
    image: "https://capsaistore.blob.core.windows.net/capsaiassets/i1.png", // Replace with actual path
  },
  {
    id: 2,
    text: "Paste the link above",
    image: "https://capsaistore.blob.core.windows.net/capsaiassets/i2.png",
  },
  {
    id: 3,
    text: "Click ‘Get Reel' and save it in HD.",
    image: "https://capsaistore.blob.core.windows.net/capsaiassets/i3.png",
  },
];



  
  const handleSelect = (option) => {
    setFormat(option);
    setIsOpen(false);
  };


  const validateInstagramReel = (url) => {
    const reelPattern = /(?:www\.)?instagram\.com\/p\/[a-zA-Z0-9_-]+/;
    return reelPattern.test(url);
  };
  

  const handleGetVideo = () => {
    setError('');
    
    if (!url.trim()) {
      setError('Please enter a valid Instagram Reel URL.');
      return;
    }
    
    if (!validateInstagramReel(url)) {
      setError('Please enter a valid Instagram Reel URL.');
      return;
    }

    // Simulate getting video data (in real app, this would be an API call)
    setVideoData({
      title: 'Rocky Mountains',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
      duration: '0:15'
    });
  };
  
  
  const handleClear = () => {
    setUrl('');
    setError('');
    setVideoData(null);
    setShowPromo(false);
  };
  

  const handleDownload = () => {
    setShowPromo(true);
    // Smooth scroll to promo section
    setTimeout(() => {
      promoRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };
  

  const resetToInput = () => {
    setVideoData(null);
    setError('');
    setShowPromo(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-4 py-10 text-center">
        <h1
            className="mb-4 text-5xl md:text-6xl"
            style={{ fontFamily: 'Anton, sans-serif' }}
            >
            Free{" "}
            <span className="inline-flex items-center gap-2">
                <span
                className="inline-block text-transparent bg-clip-text"
                style={{
                    backgroundImage:
                    'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: 'Anton, sans-serif'
                }}
                >
                Instagram
                </span>
                <img
                src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png"
                alt="Reels"
                className="inline-block align-middle h-14 w-14"
                />
            </span>
            <span className="text-black" style={{ fontFamily: 'Anton, sans-serif' }}> Reels</span>
        </h1>

        <h2 className="mb-6 text-4xl text-black md:text-5xl" style={{ fontFamily: 'Anton, sans-serif' }}>
          Video Downloader
        </h2>
        <p className="max-w-xl mx-auto text-gray-500 text-md">
         Download Instagram Reels in high quality <br /> without watermark. 100% Free & Fast.
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-3xl px-4 pb-16 mx-auto">
        <div className="p-5 bg-white shadow-lg rounded-3xl">
          {!videoData ? (
            <>
              {/* Input Section */}
              <div className="flex flex-col gap-4 mb-6 md:flex-row">
                {/* Input Wrapper */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-gray-50">
                    {/* Icon */}
                    <img
                      src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png"
                      alt="YT shorts"
                      className="inline-block w-6 h-6 shrink-0"
                    />
                    
                    {/* Input Field */}
                    <input
                      type="text"
                      placeholder="Paste Instagram Reel URL here"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="flex-1 min-w-0 text-lg bg-transparent border-0 focus:ring-0 focus:outline-none"
                    />
                  </div>
                </div>
                {/* Submit Button */}
                <button
                  onClick={handleGetVideo}
                  className="flex items-center justify-center gap-2 px-4 py-1 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-2xl"
                >
                  <Download />
                  Get Reel
                </button>
              </div>

              {/* Error Message */}
              {error && (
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
                      <img src="https://capsaistore.blob.core.windows.net/capsaiassets/i4.png" alt="Reels" className="inline-block w-6 h-6 align-middle"/>
                      <span className="overflow-hidden text-lg text-gray-500 truncate whitespace-nowrap">{url}</span>
                    </div>
                  </div>
                  <button disabled className="flex items-center justify-center gap-2 px-4 py-1 text-lg font-semibold text-white bg-black cursor-not-allowed rounded-2xl">
                    <Download />
                    Get Reel
                  </button>
                </div>

                {/* Video Preview Card */}
                <div className="flex flex-col items-center gap-6 lg:flex-row">
                  {/* Image Section */}
                  <div className="relative flex items-center justify-center w-full lg:w-[60%] h-full bg-gray-400 rounded-xl">
                    <img 
                      src={videoData.thumbnail}
                      alt="Video thumbnail"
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
                  <div className="flex flex-col flex-1 w-full space-y-3 lg:h-80">
                    <div className="relative w-full mt-6">
                      <label className="block mb-1 font-medium text-gray-700 text-md">
                        Select format
                      </label>

                      {/* Trigger Box */}
                      <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center justify-between w-full h-12 px-4 pr-10 text-base font-extrabold bg-gray-100 border border-gray-300 cursor-pointer rounded-xl hover:bg-gray-50 focus:outline-none"
                      >
                        {format}
                        <ChevronDown className="text-gray-500 group-hover:text-black" />
                      </div>

                      {/* Dropdown Options */}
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
                      className="flex items-center justify-center w-full py-3 text-lg font-semibold text-white bg-black hover:bg-gray-800 rounded-xl"
                    >
                      <Download className="mr-2" size={20} />
                      Download Now
                    </button>

                    <button 
                      onClick={handleClear}
                      className="w-full py-3 text-lg font-semibold bg-gray-100 border border-gray-200 rounded-xl"
                    >
                      Clear
                    </button>
                  </div>
                </div>
          </>)}
        </div>

        {/* Ready to Make It Pop Section */}
        {showPromo && (
          <div ref={promoRef} className="mt-8">
            <div className="overflow-hidden text-white shadow-lg rounded-3xl">
              <Link href="/somerwhere">
                {/* Large screen image */}
                <img
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/i5.png"
                  alt="Text to subtitle"
                  className="hidden w-full mt-12 cursor-pointer sm:block"
                />

                {/* Small screen image */}
                <img
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/i6.png"
                  alt="Text to subtitle"
                  className="block w-full cursor-pointer sm:hidden"
                />
              </Link>
            </div>
          </div>
        )}
      </div>
      {/* How to Download Section */}
      <div className="py-5 bg-white">
        <div className="max-w-6xl px-4 mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-4xl" style={{ fontFamily: 'Anton, sans-serif' }}>
              How to Save <span style={{
                    backgroundImage:
                    'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: 'Anton, sans-serif'
                    }}>Instagram</span> Reels
            </h2>
            <p className="text-4xl font-semibold text-transparent bg-clip-text" style={{ fontFamily: 'Playfair Display, sans-serif', backgroundImage: 'linear-gradient(91.12deg, #D100D5 32.8%, #FF9820 54.02%, #FF371E 76.11%)', }}>
              in 3 steps
            </p>
          </div>
          <div
            className="px-4 py-12 lg:px-16"
          >
            <div className="flex flex-col items-stretch justify-between gap-8 lg:flex-row">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className="flex-1 p-6 shadow-xl rounded-3xl bg-opacity-60 backdrop-blur-xl" style={{
              background: 'linear-gradient(123.98deg, #FFF5FF 4.25%, #E8F4FF 49.4%, #FFE7E9 100.03%)',
            }}
                >
                  <h2 className="mb-4 text-3xl font-black text-black">{step.id}</h2>
                  <p className="mb-6 text-lg font-black text-black">{step.text}</p>
                  <img
                    src={step.image}
                    alt={`Step ${step.id}`}
                    className="w-full rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Reels