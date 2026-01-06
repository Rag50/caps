"use client"
import React, { useEffect, useRef, useState } from "react";
import Image from 'next/image';


// function LazyVideo({ src }) {
//   const videoRef = useRef();
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsVisible(entry.isIntersecting);
//       },
//       { threshold: 0.5 }
//     );

//     if (videoRef.current) {
//       observer.observe(videoRef.current);
//     }

//     return () => {
//       if (videoRef.current) {
//         observer.unobserve(videoRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (isVisible) {
//       videoRef.current.play();
//     } else {
//       videoRef.current.pause();
//     }
//   }, [isVisible]);

//   return (
//     <video
//       ref={videoRef}
//       className="md:w-[170px] md:h-[303px] w-[105px] h-[186px] object-cover rounded-lg"
//       loop
//       muted
//       playsInline
//       preload="none"
//     >
//       <source src={src} type="video/mp4" />
//       Your browser does not support the video tag.
//     </video>
//   );
// }

export default function ImageList() {
  return (
    <div className="flex justify-center w-full  overflow-hidden">
      <div className="w-full sm:max-w-[70%] md:max-w-[80%] lg:max-w-[98%] mt-5 md:mt-20 " >
        <div className="relative w-full overflow-hidden bg-white rounded-2xl">
          {/* <video
            // src="https://cdn.capsai.co/landingpagevideomrbeast.mp4"
            src="/landingmrbeast.mp4"
            className="w-full h-auto max-h-[90vh] md:h-[500px] object-contain rounded-2xl"
            autoPlay
            muted
            loop
            playsInline
          /> */}
          <Image
            src="https://cdn.capsai.co/landing_image.webp"
            alt="Capsai Image List"
            width={1920}
            height={1080}
            className="w-full h-auto max-h-[90vh] md:h-[500px] object-contain rounded-2xl"
            quality={90}
          />
        </div>
      </div>
    </div>

  );
}
