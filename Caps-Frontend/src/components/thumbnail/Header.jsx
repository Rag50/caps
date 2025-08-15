import React from 'react'

const Header = () => {
  return (
    <div className="px-4 py-10 text-center bg-[#F5F5F5] dark:bg-[#0D0D0D]">
      <h1
        className="mb-4 text-4xl md:text-6xl"
        style={{ fontFamily: 'Anton, sans-serif' }}
      >
        <span className="inline-flex items-center">
          <span
            className="inline-block text-[#FD3B3B] bg-clip-text dark:text-red-700"
            style={{ fontFamily: 'Anton, sans-serif' }}
          >
            Youtube
          </span>
          <img
            src="https://capsaistore.blob.core.windows.net/capsaiassets/thumbnail.png"
            alt="Thumbnail"
            className="inline-block align-middle"
            style={{ height: '1em', width: '1em' }}
          />
        </span>
        <span
          className="text-black dark:text-gray-300"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Thumbnail
        </span>
      </h1>

      <h2
        className="mb-6 text-4xl text-black md:text-6xl dark:text-gray-300"
        style={{ fontFamily: 'Anton, sans-serif' }}
      >
        Downloader
      </h2>

      <h3 className="max-w-xl mx-auto text-center text-gray-500 text-md dark:text-gray-700">
        Paste any YouTube video URL
        <span className="sm:hidden"><br /></span>
        <span className="hidden sm:inline"> below </span>
        <span className="inline sm:hidden"> to download its thumbnail in </span>
        <span className="hidden sm:inline">to download its thumbnail in</span> HD, SD, or 4K.
        <span className="sm:hidden"><br /></span> 100% free and instant!
      </h3>
    </div>
  )
}

export default Header
