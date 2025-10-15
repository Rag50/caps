import React from 'react'
import { useTheme } from '../../context/ThemeContext';

const HTDS = () => {
    const { theme } = useTheme();
    const steps = [
        {
            id: 1,
            text: "Copy the URL of any YouTube Shorts video.",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g1.png",
        },
        {
            id: 2,
            text: "Paste it in the input field above.",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g2.png",
        },
        {
            id: 3,
            text: "Click Get Video and get the MP4 file instantly.",
            image: "https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/g3.png",
        },
    ];

    return (
        <div className="py-5 bg-[#F5F5F5] dark:bg-black">
            <div className="max-w-6xl px-4 mx-auto">
                <div className="mb-12 text-center">
                    <h2
                        className="mb-2 text-4xl text-black dark:text-gray-300"
                        style={{ fontFamily: 'Anton, sans-serif' }}
                    >
                        How to Download{' '}
                        <span
                            className="text-red-500 dark:text-red-700"
                            style={{ fontFamily: 'Anton, sans-serif' }}
                        >
                            YouTube
                        </span>{' '}
                        Thumbnail
                    </h2>
                    <h3
                        className="text-4xl font-semibold text-transparent bg-clip-text"
                        style={{
                            fontFamily: 'Playfair Display, sans-serif',
                            backgroundImage:
                                'linear-gradient(91.12deg, #D100D5 32.8%, #FF9820 54.02%, #FF371E 76.11%)',
                        }}
                    >
                        in 3 steps
                    </h3>
                </div>

                <div className="px-4 py-12 lg:px-16">
                    <div className="flex flex-col items-stretch justify-between gap-8 lg:flex-row">
                        {steps.map((step) => (
                            <div
                                key={step.id}
                                className="flex-1 p-6 shadow-xl rounded-3xl bg-opacity-60 backdrop-blur-xl dark:shadow-none"
                                style={{
                                    background: theme==='dark' ? '#262729' :  'linear-gradient(123.98deg, #FFF5FF 4.25%, #E8F4FF 49.4%, #FFE7E9 100.03%)',
                                }}
                            >
                                <h2 className="mb-4 text-3xl font-black text-black dark:text-white">
                                    {step.id}
                                </h2>
                                <h3 className="mb-6 text-lg font-black text-black dark:text-white">
                                    {step.text}
                                </h3>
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
    );
};

export default HTDS;
