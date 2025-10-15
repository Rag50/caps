import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const FreeUserTimeLimit = () => {
  return (
    <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
      <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
      <div className="w-80 p-5 border-2 border-gray-300 dark:border-[#29292B] rounded-2xl text-center shadow-lg bg-white dark:bg-[#1D1C20] z-50">
        <div className="flex justify-center mb-3">
          <Image
            src={
              "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/images/limit.png"
            }
            width={83}
            height={82}
            alt="fuelLimit"
            className="w-[83px] h-[82px]"
          />
        </div>
        <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
          File Too Long
        </h2>
        <p className="text-sm text-gray-500 dark:text-[#D0D0DA] mb-4">
          The maximum allowed video length is 3 minutes. Please upload a shorter video or upgrade to CapsAI Premium for longer uploads.
        </p>
        <Link
          className="bg-black dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] text-white py-2 px-4 w-full block rounded-full text-base hover:bg-gray-800 transition duration-300"
          href={"/pricing"}
        >
          Get CapsAI Premium
        </Link>
        <Link
          className="dark:bg-[#FFFFFF08] dark:mt-4 dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] text-black font-black dark:text-white py-2 px-4 w-full block rounded-full text-base transition duration-300"
          href={"/upload-video"}
        >
          Upload Another Video
        </Link>
      </div>
    </div>
  )
}

export default FreeUserTimeLimit