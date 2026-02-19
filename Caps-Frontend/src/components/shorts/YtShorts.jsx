"use client"

import { useRef, useState, useEffect } from "react"
import { Download } from "lucide-react"
import { HashLoader } from "react-spinners"
import "@fontsource/playfair-display/600-italic.css"
import Image from "next/image"
import Footer from "../home/Footer"
import FAQ from "./FAQ"
import HTDS from "./HTDS"
import Header from "./Header"
import POP from "./POP"

export default function YtShorts() {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")
  const [showPromo, setShowPromo] = useState(false)
  const promoRef = useRef(null)
  const [videoData, setVideoData] = useState(null)
  const [isFetching, setIsFetching] = useState(false)
  const [fetchPercentage, setFetchPercentage] = useState(0)
  const [selectedQuality, setSelectedQuality] = useState("1080")
  const [showQualityDropdown, setShowQualityDropdown] = useState(false)
  const [showMobileQualityDropdown, setShowMobileQualityDropdown] = useState(false)
  const desktopDropdownRef = useRef(null)
  const mobileDropdownRef = useRef(null)

  const [turnstileToken, setTurnstileToken] = useState(null)
  const [turnstileIssuedAt, setTurnstileIssuedAt] = useState(null)
  const turnstileRef = useRef(null)
  const turnstileWidgetIdRef = useRef(null)
  const downloadFrameRef = useRef(null)

  // Cleanup blob URLs
  useEffect(() => {
    return () => {
      if (videoData?.localUrl) URL.revokeObjectURL(videoData.localUrl)
    }
  }, [videoData])

  const renderTurnstile = () => {
    if (typeof window === "undefined" || !window.turnstile) return
    const container = document.getElementById("turnstile-container")
    if (!container) return

    while (container.firstChild) container.removeChild(container.firstChild)

    try {
      const widgetId = window.turnstile.render(container, {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAB-X1xMCZq4zqXFr",
        theme: "light",
        callback: onTurnstileSuccess,
        "error-callback": onTurnstileError,
      })
      turnstileWidgetIdRef.current = widgetId
    } catch (e) {
      console.error("Turnstile render failed", e)
    }
  }

  const refreshTurnstile = () => {
    setTurnstileToken(null)
    setTurnstileIssuedAt(null)
    if (typeof window === "undefined" || !window.turnstile) return

    try {
      if (turnstileWidgetIdRef.current !== null && turnstileWidgetIdRef.current !== undefined) {
        window.turnstile.reset(turnstileWidgetIdRef.current)
        return
      }
    } catch (e) {
      console.error("Turnstile reset failed", e)
    }

    renderTurnstile()
  }

  // Initialize Turnstile (script may load after mount)
  useEffect(() => {
    let cancelled = false

    const tryInit = () => {
      if (cancelled) return
      if (typeof window !== "undefined" && window.turnstile) {
        renderTurnstile()
        return
      }
      setTimeout(tryInit, 250)
    }

    tryInit()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onTurnstileSuccess = (token) => {
    console.log("Turnstile verification successful:", token)
    setTurnstileToken(token)
    setTurnstileIssuedAt(Date.now()) // track when token was issued
    setError("")
  }

  const onTurnstileError = () => {
    console.error("Turnstile verification failed")
    setError("Please verify you're human")
    setTurnstileToken(null)
    setTurnstileIssuedAt(null)
  }

  // Fake progress bar animation
  useEffect(() => {
    let intervalId
    if (isFetching) {
      intervalId = setInterval(() => {
        setFetchPercentage((prev) => {
          if (prev >= 90) {
            clearInterval(intervalId)
            return 90
          }
          return prev + 1
        })
      }, 150)
    } else {
      setFetchPercentage(0)
    }

    return () => intervalId && clearInterval(intervalId)
  }, [isFetching])

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target)) {
        setShowQualityDropdown(false)
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target)) {
        setShowMobileQualityDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const validateYouTubeShorts = (value) => {
    const pattern = /youtube\.com\/shorts\/[a-zA-Z0-9_-]+/
    return pattern.test(value)
  }

  const API_BASE = process.env.NEXT_PUBLIC_SHORTS_API_BASE || "https://capsaiop.shop"

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

  const pollJobUntilReady = async (jobId, { timeoutMs = 120000, intervalMs = 800 } = {}) => {
    const startedAt = Date.now()
    // eslint-disable-next-line no-constant-condition
    while (true) {
      if (Date.now() - startedAt > timeoutMs) {
        return { state: "error", error_code: "TIMEOUT", message: "Timed out preparing the download" }
      }

      const res = await fetch(`${API_BASE}/download/status/${jobId}`, { cache: "no-store" })
      const data = await res.json().catch(() => null)
      const job = data?.job
      const state = job?.state

      if (state === "ready") return { state: "ready" }
      if (state === "error") return { state: "error", error_code: job?.error_code, message: job?.message }

      await sleep(intervalMs)
    }
  }

  // 🔥 UPDATED DOWNLOAD LOGIC WITH AUTO TURNSTILE REFRESHING
  const handleDownload = async () => {
    setError("")
    setVideoData(null)
    setIsFetching(true)

    // Turnstile token expired?
    const TURNSTILE_TTL = 4 * 60 * 1000 // 4 minutes safe window

    if (turnstileIssuedAt && Date.now() - turnstileIssuedAt > TURNSTILE_TTL) {
      setError("Verification expired. Please verify again.")
      refreshTurnstile()
      setIsFetching(false)
      return
    }

    // Token not present
    if (!turnstileToken) {
      setError("Please complete the Turnstile verification.")
      setIsFetching(false)
      return
    }

    if (!url.trim() || !validateYouTubeShorts(url)) {
      setError("Please enter a valid YouTube Shorts URL.")
      setIsFetching(false)
      return
    }

    try {
      // 1) Tell backend to start preparing the file (this is the slow part)
      const startRes = await fetch(`${API_BASE}/download/start`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url,
          quality: selectedQuality,
          turnstile_token: turnstileToken,
        }),
      })

      const startData = await startRes.json().catch(() => null)
      if (!startRes.ok || !startData) {
        setError("Failed to start download. Please try again.")
        refreshTurnstile()
        return
      }

      if (startData.status === "error") {
        setError(startData.message || "Verification failed")
        refreshTurnstile()
        return
      }

      const jobId = startData.job_id
      if (!jobId) {
        setError("Failed to start download (missing job id)")
        refreshTurnstile()
        return
      }

      // 2) Poll until backend has the file ready
      const result = await pollJobUntilReady(jobId)
      if (result.state !== "ready") {
        setError(result.message || "Failed to prepare download")
        refreshTurnstile()
        return
      }

      // 3) Trigger browser-native download without leaving the page
      const fileUrl = `${API_BASE}/download/file/${jobId}`
      if (downloadFrameRef.current) {
        downloadFrameRef.current.src = fileUrl
      } else {
        const a = document.createElement("a")
        a.href = fileUrl
        a.rel = "noreferrer"
        a.click()
      }

      // Download has started (browser takes over)
      setIsFetching(false)

      // Show promo
      setShowPromo(true)
      setTimeout(() => {
        promoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
        setTimeout(() => window.scrollBy({ top: 400, behavior: "smooth" }), 300)
      }, 200)

      // Reset verification for the next download cycle
      refreshTurnstile()
      setUrl("")

    } catch (err) {
      console.error("Download error:", err)

      if (!error) setError("Something went wrong. Please try again.")
      refreshTurnstile()
    } finally {
      setIsFetching(false)
    }
  }

  const revokeCurrentBlobUrl = () => {
    if (videoData?.localUrl) URL.revokeObjectURL(videoData.localUrl)
  }

  const handleClear = () => {
    revokeCurrentBlobUrl()
    setUrl("")
    setError("")
    setVideoData(null)
    setShowPromo(false)
    setShowQualityDropdown(false)
    setShowMobileQualityDropdown(false)

    refreshTurnstile()
  }

  const handleDownloadVideo = () => {
    if (!videoData?.localUrl) {
      setError("No video to download.")
      return
    }

    const a = document.createElement("a")
    a.href = videoData.localUrl
    a.download = `${videoData.title || "video"}.mp4`
    a.click()

    setShowPromo(true)
    setTimeout(() => {
      promoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      setTimeout(() => window.scrollBy({ top: 100, behavior: "smooth" }), 300)
    }, 200)
  }

  const resetToInput = () => {
    revokeCurrentBlobUrl()
    setVideoData(null)
    setError("")
    setShowPromo(false)
  }

  const testScroll = () => {
    setShowPromo(true)
    setTimeout(() => {
      promoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      setTimeout(() => window.scrollBy({ top: 400, behavior: "smooth" }), 300)
    }, 200)
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-black">
      <div className="flex flex-col md:flex-row w-full max-w-[1280px] mx-auto">

        {/* Main Content */}
        <div className="w-full md:w-[60%] mx-auto">
          <Header />
          <div className="max-w-3xl px-4 pb-16 mx-auto dark:bg-black">
            <div className="p-5 w-full sm:w-[340px] md:w-full bg-white shadow-lg rounded-3xl dark:bg-[#27272A] mx-auto">
              {!videoData ? (
                <>
                  {/* URL Input Section */}
                  <div className="flex flex-col gap-4 mb-2 md:flex-row">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center w-full gap-3 p-4 border rounded-2xl bg-[#F5F5F5] dark:bg-black">
                        <Image
                          src="https://cdn.capsai.co/icons/YTshorts.png"
                          alt="YT shorts icon"
                          width={24}
                          height={24}
                          className="inline-block w-6 h-6 shrink-0"
                        />
                        <input
                          type="text"
                          placeholder="Drop YouTube Shorts link"
                          value={url}
                          onChange={(e) => {
                            setUrl(e.target.value)
                            if (e.target.value.trim() === "") setError("")
                          }}
                          className="flex-1 min-w-0 text-lg border-0 bg-[#F5F5F5] dark:bg-black focus:ring-0 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Download Button */}
                    <button
                      onClick={handleDownload}
                      disabled={isFetching || !turnstileToken}
                      className={`flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold rounded-2xl md:w-[170px] ${
                        isFetching || !turnstileToken
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400"
                          : "text-white bg-black hover:bg-gray-800 dark:bg-[#FFFFFF08]"
                      }`}
                    >
                      {isFetching ? (
                        <span className="flex items-center">
                          <HashLoader size={20} color="#ff0000" speedMultiplier={1.5} />
                          <span className="ml-2">{fetchPercentage}%</span>
                        </span>
                      ) : (
                        <>
                          <Download />
                          Get Video
                        </>
                      )}
                    </button>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="flex items-center gap-2 mb-2 text-red-500">
                      <div className="flex items-center justify-center w-6 h-6 border-2 border-red-500 rounded-full">
                        <span className="text-sm font-bold">!</span>
                      </div>
                      <span className="text-lg">{error}</span>
                    </div>
                  )}

                  {/* Turnstile Widget */}
                  <div className="flex justify-center my-4" ref={turnstileRef}>
                    <div id="turnstile-container"></div>
                  </div>


                  {/* Hidden iframe to trigger browser-native downloads without navigation */}
                  <iframe
                    ref={downloadFrameRef}
                    title="download"
                    style={{ display: "none" }}
                  />
                </>
              ) : (
                <>
                  {/* Video Data Section */}
                </>
              )}
            </div>

            {showPromo && <POP />}
          </div>
        </div>

      </div>

      <HTDS />
      <FAQ />
      <Footer />
    </div>
  )
}
