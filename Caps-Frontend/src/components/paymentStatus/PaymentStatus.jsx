import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function PaymentStatus({ statusText }) {
  
  const redirect = () => {
    window.location.reload();
    router.push("/projects");
  };

  return (
    <div>
      {statusText==="success" ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative p-6 text-center bg-[#22C55E] shadow-lg rounded-xl w-96 border-8 m-4 border-white/40">
            {/* Icon Image */}
            <div className="flex justify-center">
              <img
                src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/p1.png"
                className="w-80 h-fit z-60"
              />
            </div>
            {/* Title */}
            <h1
              className="mt-1 text-2xl font-semibold text-white"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Minutes Successfully Added!
            </h1>

            {/* Description */}
            <p className="mt-2 text-white text-md">
              You're all set! Dive into a seamless Capsai
            </p>
            <p className="text-white text-md ">
              experience and watch your content shine
            </p>
            <p className="text-white text-md">
              brighter than ever. Happy subtitling!
            </p>

            {/* Button */}
            <button 
            //onClick={redirect} 
            className="w-full px-6 py-3 mt-6 text-white bg-black rounded-full hover:bg-gray-800 focus:outline-none">
              Let's Go!
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative p-6 m-4 text-center bg-white border-8 shadow-lg rounded-xl w-96 border-black/15">
            {/* Icon Image */}
            <DotLottieReact
                src="https://lottie.host/0ccd5c44-3c99-4a60-b830-6815252eeeed/X855lnN667.lottie"
                loop
                autoplay
            />
            {/* Title */}
            <h1
              className="mt-1 text-2xl font-semibold text-black"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Something Went{' '}
              <span className="text-[#FC5B2E]" style={{ fontFamily: 'Anton, sans-serif' }}>
                Wrong!
              </span>
            </h1>

            {/* Description */}
            <p className="mt-2 text-black/50 text-md">
              We couldn’t add your minutes at the
            </p>
            <p className="text-black/50 text-md ">
              moment. Please try again or contact
            </p>
            <p className="text-black/50 text-md">
              support if the issue persists.
            </p>

            {/* Button */}
            <button
             // onClick={redirect} 
             className="w-full px-6 py-3 mt-6 text-white bg-black rounded-full hover:bg-gray-800 focus:outline-none">
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
