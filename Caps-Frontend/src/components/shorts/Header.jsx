import React from 'react'

const Header = () => {
  return (
    <div className="px-4 py-10 text-center ">
        <h1 className="mb-4 text-4xl md:text-6xl" style={{ fontFamily: 'Anton, sans-serif' }}>
           <span className="inline-flex items-center gap-2 text-red-500" style={{ fontFamily: 'Anton, sans-serif' }}>
            YouTube
            <img
              src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/YTshorts.png"
              alt="YT shorts"
              className="inline-block align-middle h-14 w-14"
            />
          </span>
          <span className="text-black dark:text-white" style={{ fontFamily: 'Anton, sans-serif' }}> Shorts</span>
        </h1>
        <h2 className="mb-6 text-4xl text-black dark:text-white md:text-6xl" style={{ fontFamily: 'Anton, sans-serif' }}>
          Downloader
        </h2>
        <h3 className="max-w-xl mx-auto text-gray-500 text-md dark:text-white">
          Download any YouTube Shorts video in HD format - no <span className='hidden sm:block'></span> watermark, no signup. Fast, <span className='sm:hidden'><br /></span> free & mobile-optimized.
        </h3>

    </div>
  )
}

export default Header