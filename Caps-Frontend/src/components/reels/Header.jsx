import React from 'react'

const Header = () => {
  return (
    <div className="px-4 py-10 text-center bg-[#F5F5F5]">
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
  )
}

export default Header