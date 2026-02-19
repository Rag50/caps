import React from "react";
import Link from "next/link";

const CTAFooterSmart = ({ }) => {
    return (
        <div
            className="relative mx-2 bg-center bg-no-repeat bg-cover rounded-[24px] bg-[url('https://cdn.capsai.co/bgmobile11.webp')] md:bg-[url('https://cdn.capsai.co/bg1.webp')]"
        >
            <div className="flex flex-col items-center justify-center mx-auto py-[10px] md:px-0 md:py-0">
                <div
                    className="text-center text-[28px] md:text-[70px] mt-[147px] md:mt-36 text-white py-[10px] md:px-[0px] px-[9px] leading-[1.1] uppercase"
                    style={{ fontFamily: "Anton, sans-serif" }}
                >
                    Ready to create engaging shorts  <br /> from your long videos?
                </div>
                <div className="text-center text-[14px] md:text-[18px] text-white max-w-[270px] md:max-w-xl mx-auto py-[10px]">
                    Start with 100 free minutes now and see how our AI converts hours of footage into viral-ready clips – no credit card required
                </div>
                <div className="p-1 rounded-[1000px] border border-white/60 inline-block mb-44 md:mb-36 mt-4 md:mt-7">
                    <Link
                        href={"/smart-clips"}
                        className="ml-15 font-black bg-white gap-2 flex justify-center items-center text-black px-[50px] md:px-[80px] py-[15px] md:py-6 text-[14px] md:text-lg rounded-[1000px]"
                    >
                        Start Creating Viral Clips
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CTAFooterSmart;
