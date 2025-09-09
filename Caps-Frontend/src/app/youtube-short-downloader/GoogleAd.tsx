// components/ads/GoogleAd.tsx

"use client"; // AdSense scripts are interactive and should be in a client component

import { useEffect } from 'react';

// Define the props the component will accept
interface GoogleAdProps {
  adSlot: string;
  className?: string;
}

const GoogleAd = ({ adSlot, className = "" }: GoogleAdProps) => {
  useEffect(() => {
    try {
      // This push is what initializes the ad
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, []);

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-7039378945132607" // Your publisher ID
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export default GoogleAd;