import React from 'react'

const Header = () => {
  return (
    <div className="px-4 py-10 text-center bg-[#F5F5F5] dark:bg-black">
        <h1
            className="mb-2 text-4xl md:text-6xl"
            style={{ fontFamily: 'Anton, sans-serif' }}
            >
            <span className="inline-flex items-center">
                <span
                className="ext-transparent bg-clip-text"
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
                src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/i4.png"
                alt="videos"
                className="h-14 w-14"
                />
            </span>
            <span className="text-black dark:text-white" style={{ fontFamily: 'Anton, sans-serif' }}>Video </span>
        </h1>

        <h2 className="mb-6 text-4xl text-black dark:text-white md:text-6xl" style={{ fontFamily: 'Anton, sans-serif' }}>
          Downloader
        </h2>
        <p className="max-w-xl mx-auto text-gray-500 text-md dark:text-white">
         Download Instagram Video in high quality <br /> without watermark. 100% Free & Fast.
        </p>
      </div>
  )
}

export default Header