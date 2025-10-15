import React from 'react'
import { useTheme } from '../../context/ThemeContext';

const HTDS = () => {
    const { theme } = useTheme();
    const steps = [
        {
            id: 1,
            text: "Copy the link of the Instagram Video you want to save.",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/i1.png", // Replace with actual path
        },
        {
            id: 2,
            text: "Paste the link above",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/i2.png",
        },
        {
            id: 3,
            text: "Click ‘Get Video' and save it in HD.",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/i3.png",
        },
    ];


  return (
    <div className="py-5 bg-[#F5F5F5] dark:bg-black">
        <div className="max-w-6xl px-4 mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-4xl" style={{ fontFamily: 'Anton, sans-serif' }}>
              How to Save <span style={{
                    backgroundImage:
                    'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: 'Anton, sans-serif'
                    }}>Instagram</span> Videos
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
              background: theme==='dark' ? '#262729' :  'linear-gradient(123.98deg, #FFF5FF 4.25%, #E8F4FF 49.4%, #FFE7E9 100.03%)',
            }}
                >
                  <h2 className="mb-4 text-3xl font-black text-black dark:text-white">{step.id}</h2>
                  <p className="mb-6 text-lg font-black text-black dark:text-white">{step.text}</p>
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
  )
}

export default HTDS