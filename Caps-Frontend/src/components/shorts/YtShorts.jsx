"use client";

import { useRef, useState, useEffect } from "react";
import { Download } from "lucide-react";
import Turnstile from "react-turnstile";
import "@fontsource/playfair-display/600-italic.css";
import Footer from "../home/Footer";
import FAQ from "./FAQ";
import HTDS from "./HTDS";
import Header from "./Header";
import POP from "./POP";
import { HashLoader } from "react-spinners";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY;
const BACKEND_BASE = "https://capsaiop.shop/"; // ← change this

export default function YtShorts() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [showPromo, setShowPromo] = useState(false);
  const promoRef = useRef(null);
  const [videoData, setVideoData] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchPercentage, setFetchPercentage] = useState(0);
  const [selectedQuality, setSelectedQuality] = useState("1080");
  const [showQualityDropdown, setShowQualityDropdown] = useState(false);
  const [showMobileQualityDropdown, setShowMobileQualityDropdown] = useState(false);
  const desktopDropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);
  const [sessionId, setSessionId] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false); // for button animation

  // --- Cleanup Blob URLs ---
  useEffect(() => {
    return () => {
      if (videoData?.localUrl) URL.revokeObjectURL(videoData.localUrl);
    };
  }, [videoData]);

  // --- Fake progress bar ---
  useEffect(() => {
    let intervalId;
    if (isFetching) {
      intervalId = setInterval(() => {
        setFetchPercentage((prev) => {
          if (prev >= 90) {
            clearInterval(intervalId);
            return 90;
          }
          return prev + 1;
        });
      }, 150);
    } else {
      setFetchPercentage(0);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isFetching]);

  // --- Close dropdowns on outside click ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target)) {
        setShowQualityDropdown(false);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target)) {
        setShowMobileQualityDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateYouTubeShorts = (value) => {
    const shortsPattern = /youtube\.com\/shorts\/[a-zA-Z0-9_-]+/;
    return shortsPattern.test(value);
  };

  // --------- STEP 1: Resolve video info + session id ---------
  const handleResolve = async () => {
    setError("");
    setVideoData(null);
    setSessionId(null);
    setIsFetching(true);

    if (!url.trim() || !validateYouTubeShorts(url)) {
      setError("Please enter a valid YouTube Shorts URL.");
      setIsFetching(false);
      return;
    }

    try {
      if (!turnstileToken) {
        setError("Verification failed. Please reload and try again.");
        setIsFetching(false);
        return;
      }

      const response = await fetch(`${BACKEND_BASE}/api/info`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "CF-Turnstile-Response": turnstileToken,
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Failed to resolve video.");
      }

      const data = await response.json();
      setSessionId(data.session_id);
      setVideoData({
        title: data.title || "Untitled Video",
        duration: data.duration || "Unknown",
        thumbnail: data.thumbnail,
      });
      setFetchPercentage(100);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Something went wrong.");
      setSessionId(null);
      setVideoData(null);
    } finally {
      setIsFetching(false);
    }
  };

  // --------- STEP 2: Download video via backend stream ---------
  const handleDownloadVideo = async () => {
    if (!sessionId) {
      setError("Session not found. Try again.");
      return;
    }

    setIsDownloading(true); // Start download animation

    try {
      if (!turnstileToken) {
        setError("Verification failed. Please refresh and try again.");
        setIsDownloading(false); // End download animation
        return;
      }

      const res = await fetch(
        `${BACKEND_BASE}/api/download/${sessionId}?quality=${selectedQuality}`,
        { headers: { "CF-Turnstile-Response": turnstileToken } }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Failed to get download link.");
      }

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${videoData.title || "video"}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);

      setShowPromo(true);
      setTimeout(() => {
        promoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to download video.");
    } finally {
      setIsDownloading(false); // End download animation
    }
  };

  const resetToInput = () => {
    setVideoData(null);
    setSessionId(null);
    setError("");
    setShowPromo(false);
    setShowQualityDropdown(false);
  };

  // ----------- UI ----------
  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-black">
      <div className="flex flex-col md:flex-row w-full max-w-[1280px] mx-auto">
        <div className="w-full md:w-[60%] mx-auto">
          <Header />
          <div className="max-w-3xl px-4 pb-16 mx-auto dark:bg-black">
            <div className="p-5 w-full sm:w-[340px] md:w-full bg-white shadow-lg rounded-3xl dark:bg-[#27272A] mx-auto">
              {!videoData ? (
                <>
                  <div className="flex flex-col gap-4 mb-2 md:flex-row">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-[#F5F5F5] dark:bg-black">
                        <img
                          src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/icons/YTshorts.png"
                          alt="YT shorts"
                          className="inline-block w-6 h-6 shrink-0"
                        />
                        <input
                          type="text"
                          placeholder="Drop YouTube Shorts link"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          className="flex-1 min-w-0 text-lg border-0 bg-transparent focus:ring-0 dark:bg-black"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleResolve}
                      disabled={isFetching}
                      className={`flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold rounded-2xl md:w-[170px] ${
                        isFetching
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700"
                          : "text-white bg-black hover:bg-gray-800 dark:bg-[#FFFFFF08]"
                      }`}
                    >
                      {isFetching ? (
                        <span className="flex items-center">
                          <HashLoader size={20} color="#ff0000" speedMultiplier={1.5} />
                          <span className="ml-2">{`${fetchPercentage}%`}</span>
                        </span>
                      ) : (
                        <>
                          <Download />
                          Get Video
                        </>
                      )}
                    </button>
                  </div>
                  {error && (
                    <div className="flex items-center gap-2 mb-2 text-red-500">
                      <div className="flex items-center justify-center w-6 h-6 border-2 border-red-500 rounded-full">
                        <span className="text-sm font-bold">!</span>
                      </div>
                      <span className="text-lg">{error}</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Video Info + Thumbnail */}
                  <div className="mt-6 p-4 bg-gray-50 dark:bg-black rounded-xl space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold mb-2 dark:text-white">{videoData.title}</h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Duration: {videoData.duration} seconds</p>
                    </div>

                    {/* Portrait Thumbnail */}
                    {videoData.thumbnail && (
                      <div className="mb-4 w-full h-[400px] bg-slate-500 rounded-xl overflow-hidden">
                        <img
                          src={videoData.thumbnail}
                          alt={videoData.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Quality Selector */}
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="quality" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Select Quality:
                      </label>
                      <div className="relative w-40">
                        <button
                          onClick={() => setShowQualityDropdown(!showQualityDropdown)}
                          className="w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white dark:bg-[#27272A] dark:text-white"
                        >
                          <span className="font-semibold">{selectedQuality}p</span>
                          <svg
                            className={`w-4 h-4 ml-2 transform transition-transform ${
                              showQualityDropdown ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        {showQualityDropdown && (
                          <div className="absolute z-10 w-full mt-2 bg-white dark:bg-[#27272A] border rounded-lg shadow-lg">
                            {["360", "480", "720", "1080"].map((quality) => (
                              <button
                                key={quality}
                                onClick={() => {
                                  setSelectedQuality(quality);
                                  setShowQualityDropdown(false);
                                }}
                                className={`block w-full text-left px-4 py-2 text-sm ${
                                  selectedQuality === quality
                                    ? "bg-gray-100 dark:bg-gray-700 font-semibold"
                                    : "hover:bg-gray-50 dark:hover:bg-gray-700"
                                }`}
                              >
                                {quality}p
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Clear and Download buttons */}
                    <div className="flex flex-row md:flex-col gap-3 md:gap-4 justify-center md:col-span-1 col-span-full max-w-[480px] w-full mx-auto md:max-w-full">
                      <button
                        onClick={resetToInput}
                        className="px-4 py-3 text-base font-semibold bg-gray-100 border rounded-lg dark:bg-black"
                      >
                        Clear
                      </button>
                      <button
                        onClick={handleDownloadVideo}
                        disabled={isDownloading}
                        className={`px-4 py-3 text-base font-semibold text-white bg-black hover:bg-gray-800 rounded-lg dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] ${
                          isDownloading ? "animate-pulse bg-gray-500 cursor-not-allowed" : ""
                        }`}
                      >
                        {isDownloading ? (
                          <span className="flex items-center">
                            <HashLoader size={20} color="#ff0000" speedMultiplier={1.5} />
                            <span className="ml-2">Downloading...</span>
                          </span>
                        ) : (
                          <>
                            <Download className="mr-2 inline-block" />
                            Download Now
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Centered Invisible CAPTCHA */}
      <div className="flex justify-center items-center mt-6">
        <Turnstile
          sitekey={TURNSTILE_SITE_KEY}
          options={{ size: "invisible" }}
          onVerify={(token) => setTurnstileToken(token)}
        />
      </div>

      <POP />
      <HTDS />
      <FAQ />
      <Footer />
    </div>
  );
}
