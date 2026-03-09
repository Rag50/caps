"use client";
import Link from "next/link";
import React, { useContext, useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
import foldericon from "../../assets/icon/folderImage.png";
import SimpleTimeline from "./SimpleTimeline";
import iIcon from "../../assets/icon/iIcon.png";
import { useTheme } from "../../context/ThemeContext";
import RemotionPreview from "./RemotionPreview";
import BottomSheet from "./common/BottomSheet";
import CaptionContent from "./captionContent";
import TopOptionsBar from "./topptionBar";
import axios from "axios";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import planData from "../../data/planData";
import Plan from "../pricing/PricingPlan";
import useUserData from "@/hooks/useUserData";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import useAppStore from "@/store";
import { SketchPicker } from "react-color";
import { STYLE_PRESETS } from "../../remotion/stylePresets";
import freeuserPopupImg from "../../assets/Isolation_Mode.png";
import AIEmojiLoader from "./AIEmojiLoader";
import toast from "react-hot-toast";
import CustomToast from "./common/toast";
import { IoClose } from "react-icons/io5";
import { Download, Palette } from "lucide-react";
import { app } from "../../utils/firebaseConfig";
import {
  getAdditionalUserInfo,
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { getFirestore, doc, setDoc, updateDoc } from "firebase/firestore";
import { useVideoState } from "../../hooks/useVideoState";
import { secondsToPixels } from "../../utils/time";

import logoDark from "../../assets/logo-dark.svg";
import logo from "../../assets/logo.svg";
import srtParser2 from "srt-parser-2";
import { getFonts } from "./videoStyle";
import MobileStyleSelector from "./MobileStyleSelector";
import StyleSliders from "./StyleSliders";
import VideoCaptionComponents from "./VideoCaptionComponents";
import Timeline from "./timeline";
import { FrameProvider } from "./FrameContext";
import { useResolvedStyles } from "../../hooks/useResolvedStyles";

// Helper to convert SRT time (HH:MM:SS,ms) to seconds (float)
const parseSrtTimeToSeconds = (time) => {
  if (!time || typeof time !== "string") return 0;
  try {
    const parts = time.split(":");
    if (parts.length !== 3) return 0;
    const [hh, mm, ssMs] = parts;
    const [ss, ms] = ssMs.split(",");
    const hours = parseInt(hh || 0, 10);
    const minutes = parseInt(mm || 0, 10);
    const seconds = parseInt(ss || 0, 10);
    const millis = parseInt(ms || 0, 10);
    return hours * 3600 + minutes * 60 + seconds + millis / 1000;
  } catch (e) {
    console.error("Error parsing SRT time:", time, e);
    return 0;
  }
};

const downloadVideo = async (signedUrl) => {
  try {
    // Use axios instead of fetch to handle the download
    const response = await axios({
      url: signedUrl,
      method: "GET",
      responseType: "blob",
      withCredentials: false, // Disable sending credentials to avoid CORS preflight
    });

    // Create blob from response
    const blob = new Blob([response.data], { type: "video/mp4" });

    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `capsAI-video-${Date.now()}.mp4`);

    // Append to document, click, and cleanup
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);

    toast.success("Video download started!");
  } catch (error) {
    console.error("Error downloading video:", error);
    toast.error("Failed to download video. Please try again.");
  }
};

// Normalize an array of subtitle-like objects (from srt-parser-2 or from raw transcriptions)
const normalizeCaptionsArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((item, idx) => {
    // srt-parser-2 typically returns { id, startTime, endTime, text }
    const startTime =
      item.startTime ?? item.start ?? item.timeStart ?? item.start_time ?? "";
    const endTime =
      item.endTime ?? item.end ?? item.timeEnd ?? item.end_time ?? "";
    const text = (item.text ?? item.value ?? item.caption ?? item.content ?? "")
      .toString()
      .trim();
    const startSeconds =
      typeof item.start === "number"
        ? item.start
        : parseSrtTimeToSeconds(startTime);
    const endSeconds =
      typeof item.end === "number" ? item.end : parseSrtTimeToSeconds(endTime);
    return {
      // keep original properties for debugging if needed
      ...item,
      id: item.id ?? idx,
      startTime,
      endTime,
      text,
      value: text,
      startSeconds: isNaN(startSeconds) ? 0 : startSeconds,
      endSeconds: isNaN(endSeconds) ? 0 : endSeconds,
    };
  });
};

// Function to generate confirm pop up for emoji

const AIeditorPopUp = ({
  position,
  onClose,
  AIEmojiHadler,
  Aiemoji,
  toggleEmojis,
  hasEmojis,
}) => {
  const { theme } = useTheme();
  // Using imported hook from editor.jsx imports is safe
  const isMobile = useIsMobile();

  const popupStyle = {
    position: "fixed",
    bottom: isMobile ? "55px" : "auto",
    top: isMobile ? "auto" : `${position.top}px`,
    right: "4%",
    zIndex: 9999,
    backgroundColor: "#272629",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    padding: "12px",
    borderRadius: "10px",
    width: "auto",
    minWidth: "310px",
  };

  const options = [
    {
      key: "emoji",
      title: hasEmojis ? "Remove Auto Emojis" : "Add Auto Emojis",
      description: hasEmojis ? "Remove emojis from text" : "Add playful emojis",
      iconSrc: "https://cdn.capsai.co/emoji.png",
      comingSoon: false,
    },
  ];

  return ReactDOM.createPortal(
    <div style={popupStyle}>
      <div className="flex flex-col gap-3 bg-[#272629]">
        {options.map((item) => {
          const isEmoji = item.key === "emoji";
          const disabled = item.comingSoon || (isEmoji && Aiemoji);
          const ctaLabel = item.comingSoon
            ? "Coming soon"
            : Aiemoji && isEmoji
              ? "Loading..."
              : hasEmojis
                ? "Remove"
                : "Apply";

          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={item.iconSrc}
                  className="w-[38px] h-[38px]"
                  width={36}
                  height={30}
                  alt="Union Icon"
                />
                <div className="flex flex-col">
                  <div className="font-bold text-[15px] text-white">
                    {item.title}
                  </div>
                  <div className="font-normal text-[14px] overflow-hidden text-[#6C6C6D]">
                    {item.description}
                  </div>
                </div>
              </div>

              <button
                disabled={disabled}
                className={`p-1 text-[16px] border border-black text-blue-500 rounded-md font-semibold text-center items-center justify-center w-[80px] h-[40px]
                  ${item.comingSoon
                    ? "bg-[#F0F0F0] text-[#B0B0B0] border-[#F0F0F0] cursor-not-allowed"
                    : hasEmojis
                      ? "text-red-500 border-[#FB4027] bg-white"
                      : "bg-[#ffffff] text-black border-[#F0F0F0] dark:border-none hover:bg-[#F5F5F5]"
                  }
                  ${Aiemoji && isEmoji ? "opacity-70 cursor-default" : ""}
                `}
                onClick={
                  item.comingSoon
                    ? undefined
                    : () => {
                      if (!Aiemoji) {
                        if (hasEmojis && toggleEmojis) {
                          toggleEmojis();
                        } else if (AIEmojiHadler) {
                          AIEmojiHadler();
                        }
                        onClose && onClose();
                      }
                    }
                }
              >
                {ctaLabel}
              </button>
            </div>
          );
        })}
      </div>
    </div>,
    document.body
  );
};

const Editor = ({
  transcriptions,
  inputVideo,
  srt,
  raw,
  keyS3,
  isOneword,
  videourl,
  textPosition,
}) => {
  // Debug: Log all props to see what we're receiving
  // console.log("Editor props:", {
  //   transcriptions,
  //   inputVideo,
  //   srt,
  //   raw,  // captions come over here .
  //   keyS3,
  //   isOneword,
  //   videourl,
  //   textPosition
  // });

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  // console.log("Base URL is : ", baseUrl);

  const [captions, setCaptions] = useState(raw || []);
  const [rawCaptions, setRawCaptions] = useState(null); // Store original captions without emojis
  const [hasEmojis, setHasEmojis] = useState(false); // Track if emojis are currently applied
  const [captionVersion, setCaptionVersion] = useState(0); // Force re-render on caption toggle
  const [currentCaption, setCurrentCaption] = useState(0);
  const containerRef = useRef(null);
  const router = useRouter();
  const {
    currentTime,
    setCurrentTime,
    isPlaying,
    setIsPlaying,
    seek,
    duration,
    setDuration,
    volume,
    setVolume,
    updateTime,
    isInternalUpdate,
  } = useVideoState();

  let { user, videoData } = useAppContext();
  // Safe accessor for projectId stored in global videoData (set by UploadSimple)
  // console.log("videoData in editor:", videoData);
  const projectId = videoData?.projectId ?? videoData?.projectID ?? null;
  const { setRenderingProjectId } = useAppContext();
  //const { setHandleExportFunction } = useContext(ExportContext);

  let { userData, loading, error } = useUserData(user?.uid);

  const [videoOptionSession, setVideoOptionSession] = useState(addOptions[0]);
  const [styleoption, setstyleoption] = useState(addoptionsStyle[0]);

  // Using style presets from remotion/stylePresets.tsx
  const stylePresetNames = [
    "shine",
    "drag",
    "beast",
    "frost",
    "cyber",
    "blast",
    "across",
    "good",
    "glow",
    "ice",
    "dhurandar",
    "buzz",
  ];

  const captionColors = useAppStore((state) => state.captionColors);
  const [played, setPlayed] = useState(0); // Store the played progress
  const [selectedFont, setSelectedFont] = useState(null);

  // const [color, setColor] = useState("#FFFFFFFF");
  const [selectedfontcolor, setselectedfontcolor] = useState("#00FFFF");

  // Direct style object - default to 'ice' preset
  const [selectedStyle, setSelectedStyle] = useState({
    position: "80%",
    primaryColor: "#00FFFF",
    secondaryColor: "#00FFFF",
    backgroundColor: "transparent",
    fontFamily: "Anton",
    fontSize: 100,
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: "normal",
    letterSpacing: "0.72px",
    textTransform: "none",
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
    strokeColor: "#000000",
    strokeWidth: 0,
  });

  const [styletempno, setStyletempno] = useState(2);

  // Use the hook to get resolved styles for RemotionPreview and backend
  const resolvedStyles = useResolvedStyles(selectedStyle);

  // Debug: Log whenever selectedStyle changes
  useEffect(() => {
    // console.log("==== Selected Style Updated ====");
    // console.log("Current Selected Style:", selectedStyle);
    // console.log("Style Temp Number:", styletempno);
    // console.log("Selected Font Color:", selectedfontcolor);
    // console.log("================================");
  }, [selectedStyle, styletempno, selectedfontcolor]);
  const [displayColorPicker, setDisplayColorPicker] = useState(false);
  const [isexportDropdownOpen, setisexportDropdownOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  // Add state for AI Editor Picker
  const [showAIeditorPicker, setShowAIeditorPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState({ top: 0, left: 0 });
  const mobileExportButtonRef = useRef(null);
  const mobileExportDropdownRef = useRef(null);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { theme } = useTheme();
  const pixelsPerSecond = 60;

  // Mobile state
  const [activeMobileTab, setActiveMobileTab] = useState(null); // 'captions', 'style', 'layout', 'emoji'

  const handleMobileTabClick = (tab) => {
    if (tab === "emoji") {
      // Show popup
      setPickerPosition({
        top: "auto",
        left: "50%",
      });
      setShowAIeditorPicker(!showAIeditorPicker); // Toggle logic
      setActiveMobileTab(null); // No panel for emoji, just action
    } else {
      if (activeMobileTab === tab) {
        setActiveMobileTab(null); // Close if clicking same
      } else {
        setActiveMobileTab(tab);
      }
    }
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (isexportDropdownOpen) {
        // Check if click is inside Mobile Button OR Mobile Dropdown
        const isMobileClick =
          (mobileExportButtonRef.current && mobileExportButtonRef.current.contains(event.target)) ||
          (mobileExportDropdownRef.current && mobileExportDropdownRef.current.contains(event.target));

        // Check if click is inside Desktop Button (which contains the Desktop Dropdown)
        const isDesktopClick =
          buttonRef.current && buttonRef.current.contains(event.target);

        // If click is NOT in any of these, close the dropdown
        if (!isMobileClick && !isDesktopClick) {
          setisexportDropdownOpen(false);
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isexportDropdownOpen]);
  // UseEffect for disable scroll on mobile devices
  useEffect(() => {
    if (isMobile) {
      // Disable page scroll on mobile
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      // Restore scroll on desktop
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      // Cleanup when component unmounts
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isMobile]);

  const handleFontClick = (index) => {
    // console.log("Font selected:", index);
    const presetName = stylePresetNames[index];
    // console.log("==========handle font click called=================");
    // console.log("Index: in handleFontClick", index);
    // console.log("Selected preset name:", presetName);
    if (!presetName) return;

    const style = STYLE_PRESETS[presetName];
    if (!style) return;

    // Map color to primaryColor for Remotion
    const effectiveColor = style.primaryColor || "#FFFFFF";

    // Store index for UI tracking
    setStyletempno(index + 1);
    setSelectedFont(index);
    setSelectedStyle({
      ...style,
      primaryColor: effectiveColor,
      fontSize: selectedStyle?.fontSize || style.fontSize || 100,
    });
    setselectedfontcolor(effectiveColor);
  };

  const handleColorChange = (color) => {
    setselectedfontcolor(color);
    // Also update the selectedStyle object so Remotion preview updates immediately
    if (selectedStyle) {
      setSelectedStyle({
        ...selectedStyle,
        primaryColor: color, // Update primaryColor as expected by SubtitleRenderer
        color: color, // Update color as well just in case
      });
    }
  };

  const reloadPage = () => {
    window.location.reload();
  };
  const handleClose = () => {
    setDisplayColorPicker(false);
  };

  const handleChangeComplete = (color) => {
    // console.log(color, "set hex");
    setselectedfontcolor(color.hex);
    handleColorChange(color.hex);
  };

  const handleClickd = (value, type) => {
    if (type === "position") {
      const newStyle = { ...selectedStyle, position: `${value}%` };
      setSelectedStyle(newStyle);
      setPosition(value);
    } else if (type === "fontsize") {
      const newStyle = { ...selectedStyle, fontSize: Number(value) };
      setSelectedStyle(newStyle);
      setFontsize(value);
    } else {
      setDisplayColorPicker(!displayColorPicker);
    }
  };

  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };

  const [position, setPosition] = useState(300);
  const [yPosition, setYPosition] = useState(50);
  const [Fontsize, setFontsize] = useState(isMobile ? 40 : 40);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [showfreepopup, setshowfreepopup] = useState(false);

  const [showRefresh, setshowRefresh] = useState(false);
  const [ispremium, setIspremium] = useState(false);
  const [captionSounds, setCaptionSounds] = useState([]);
  const audioRef = useRef(null);
  const [lastPlayedTimestamp, setLastPlayedTimestamp] = useState(null);
  const buttonRef = useRef(null); // Ref to the button
  const isClicked = useRef(false); // Track whether the button was clicked
  const playerRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const lastSeekTime = useRef(0);

  const FontSizesliberValue = (Fontsize / 42) * 100;
  const auth = getAuth(app);
  const db = getFirestore(app);

  // Sync currentTime changes to Remotion player
  useEffect(() => {
    if (!playerRef.current || !duration) return;

    const timeDiff = Math.abs(currentTime - lastSeekTime.current);
    // Only seek if the time difference is significant (> 0.1s)
    // This prevents micro-seeks and feedback loops
    if (timeDiff > 0.1) {
      const fps = 30;
      const targetFrame = Math.round(currentTime * fps);
      playerRef.current.seekTo(targetFrame);
      lastSeekTime.current = currentTime;
    }
  }, [currentTime, duration]);

// Default to 1 word per frame (integer)
  const [wordsPerFrame, setWordsPerFrame] = useState(1);

  // Helper to re-group captions based on dynamic word count (1, 2, 3, or 4)
  const generateCaptions = (baseCaptions, count) => {
    if (!baseCaptions || !Array.isArray(baseCaptions)) return [];

    // Ensure count is a valid number, default to 1 if something goes wrong
    const limit = typeof count === "number" && count > 0 ? count : 1;

    // Helper to safely format time
    const formatIsoTime = (seconds) => {
      const safeSeconds = !isNaN(Number(seconds)) ? Math.max(0, Number(seconds)) : 0;
      return new Date(safeSeconds * 1000).toISOString().substr(11, 12);
    };

    // 1. flattening Turn existing captions into a single stream of word objects
    const flatWords = [];
    baseCaptions.forEach((cap) => {
      // Prefer using inner words if available
      if (cap.words && cap.words.length > 0) {
        flatWords.push(
          ...cap.words.map((w) => ({
            text: w.text || w.word,
            start: Number(w.start ?? w.startSeconds ?? w.startTime ?? 0),
            end: Number(w.end ?? w.endSeconds ?? w.endTime ?? 0),
            startTime: Number(w.start ?? w.startSeconds ?? w.startTime ?? 0),
            endTime: Number(w.end ?? w.endSeconds ?? w.endTime ?? 0),
          }))
        );
      } else {
        // If no inner word data, we parse the text string
        const start = Number(cap.startSeconds ?? cap.startTime ?? 0);
        const end = Number(cap.endSeconds ?? cap.endTime ?? 0);

        if (!cap.text.trim().includes(" ")) {
          // It's already a single word
          flatWords.push({
            text: cap.text,
            start: start,
            end: end,
            startTime: start,
            endTime: end,
          });
        } else {
          // It's a sentence string with no inner word timings. Interpolate.
          const words = cap.text.trim().split(/\s+/);
          const duration = end - start;
          const timePerWord = duration / words.length;
          
          words.forEach((w, i) => {
            const wStart = start + i * timePerWord;
            const wEnd = start + (i + 1) * timePerWord;
            flatWords.push({
              text: w,
              start: wStart,
              end: wEnd,
              startTime: wStart,
              endTime: wEnd,
            });
          });
        }
      }
    });

    // Sort words by start time to ensure correct order
    flatWords.sort((a, b) => a.start - b.start);

    // 2. group Create new captions based on the 'limit' (1, 2, 3, or 4)
    const grouped = [];
    let currentGroup = [];

    flatWords.forEach((w, i) => {
      currentGroup.push(w);

      // Check if group is full OR if we are at the very last word
      if (currentGroup.length >= limit || i === flatWords.length - 1) {
        const groupStart = currentGroup[0].start;
        const groupEnd = currentGroup[currentGroup.length - 1].end;
        const groupText = currentGroup.map((gw) => gw.text).join(" ");

        grouped.push({
          id: grouped.length + 1,
          text: groupText,
          startSeconds: groupStart,
          endSeconds: groupEnd,
          startTime: formatIsoTime(groupStart),
          endTime: formatIsoTime(groupEnd),
          words: [...currentGroup], // Store inner words for future re-grouping
        });
        
        // Reset for next group
        currentGroup = [];
      }
    });

    return grouped;
  };

  const handleWordsPerFrameChange = (newCount) => {
    // newCount will now be 1, 2, 3, or 4
    setWordsPerFrame(newCount);
    
    // Re-process captions using the new count
    const newCaptions = generateCaptions(captions, newCount);
    setCaptions(newCaptions);
  };

  useEffect(() => {
    const fetchSubtitles = async () => {
      if (!srt) {
        console.error("No SRT URL provided");
        return;
      }

      try {
        let data;

        // Use our Next.js API proxy to avoid CORS issues
        try {
          const token = await auth.currentUser?.getIdToken?.();
          if (!token) {
            console.log(
              "Auth token not available; proceeding without Authorization header"
            );
          } else {
            console.log("Auth token acquired; attaching Authorization header");
          }
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL
            }/api/download-srt?srt_url=${encodeURIComponent(srt)}`,
            {
              headers: token ? { Authorization: `Bearer ${token}` } : {},
            }
          );
          data = response.data;
          console.log("SRT data fetched successfully via API proxy");
        } catch (proxyError) {
          console.error("API proxy fetch failed:", proxyError);
          throw new Error("Failed to fetch SRT file due to CORS restrictions");
        }

        const parser = new srtParser2();
        const parsedSubtitles = parser.fromSrt(data);
        // console.log("Parsed subtitles:", parsedSubtitles);

        let normalized = normalizeCaptionsArray(parsedSubtitles);
        // console.log("Normalized subtitles:", normalized);

        // Initial grouping based on preference
        // If the incoming SRT is already segmented, normalized just reflects that.
        // We might want to respect isOneword prop initially
        // But `wordsPerFrame` state init is naive.
        // Let's set initial `wordsPerFrame` based on `isOneword` prop if we haven't touched it?
        // Actually, just let the user toggle. 
        // We will just setCaptions(normalized) here as before.
        // BUT if we want the toggle to work effectively 'from start', maybe we should store normalized.

        setCaptions(normalized);
      } catch (error) {
        console.error("Error fetching or parsing SRT file:", error);
        // Try to use transcriptions as fallback if SRT fetch fails
        // if (transcriptions && Array.isArray(transcriptions)) {
        //   console.log("Using transcriptions as fallback");
        //   const normalized = normalizeCaptionsArray(transcriptions);
        //   setCaptions(normalized);
        // }
      }
    };

    fetchSubtitles();
  }, []);

  // New function to handle direct export with save
  const handleDirectExport = async () => {
    // If user is not logged in, handle login first
    if (!user) {
      const provider = new GoogleAuthProvider();
      try {
        const result = await signInWithPopup(auth, provider);
        user = result.user;
        const additionalUserInfo = getAdditionalUserInfo(result);
        userData = useUserData(user.uid);

        if (additionalUserInfo.isNewUser) {
          const userDoc = await setDoc(doc(db, "users", user.uid), {
            name: user.displayName,
            email: user.email,
            username: user.email.split("@")[0],
            image: user.photoURL,
            usertype: "free",
            videomins: 3,
          });
          sendWelcomeEmail(user.displayName, user.email);
        }
        // After successful login, proceed with export
        await handleExportWithSave();
      } catch (error) {
        console.error("Error signing up with Google: ", error);
        return;
      }
    } else {
      // User is already logged in, proceed directly
      await handleExportWithSave();
    }
  };

  useEffect(() => {
    // console.log("y postion and x position is : ", yPosition, position);
  }, [yPosition]);

  // Function to handle the actual export with save
  const handleExportWithSave = async () => {
    console.log("Starting export with save...");
    if (textPosition == "Shuffled text") {
      await downloadMp4FileFromUrl(inputVideo);
      router.push("/workspace/projects");
    } else {
      setShowWelcome(true);
      const xPosition = "45.6";
      const fontFamily = selectedStyle?.fontFamily || "Montserrat";
      const uid = user?.uid;
      let userdata;
      if (userData) {
        userdata = userData;
      }

      // console.log("userData in export:", userdata);

      let srtUrl = srt;
      // Show a loading toast
      const loadingToastId = toast.custom(<CustomToast />, {
        duration: Infinity,
      });
      try {
        // Convert captions into the new backend format:
        // [{ id, start, end, text, words: [{ word, start, end, probability }] }]
        const captionsToSend = captions.map((caption, idx) => {
          const id = caption.id ?? idx + 1;
          const start = Number(
            caption.start ??
            caption.startSeconds ??
            caption.startTime ??
            caption.timeStart
          );
          const end = Number(
            caption.end ??
            caption.endSeconds ??
            caption.endTime ??
            caption.timeEnd
          );

          // If start/end are not numeric (e.g., are SRT strings), parse them
          const parsedStart = isFinite(start)
            ? start
            : parseSrtTimeToSeconds(caption.startTime ?? caption.timeStart);
          const parsedEnd = isFinite(end)
            ? end
            : parseSrtTimeToSeconds(caption.endTime ?? caption.timeEnd);

          const text = (caption.text ?? caption.value ?? caption.content ?? "")
            .toString()
            .trim();

          // Normalize words array if present. Backend expects objects with word/start/end/probability
          let words = [];
          /* 
          if (Array.isArray(caption.words) && caption.words.length > 0) {
            words = caption.words.map((w) => ({
              word: (w.word ?? w.text ?? "").toString(),
              start: Number(w.start ?? w.startSeconds ?? 0),
              end: Number(w.end ?? w.endSeconds ?? 0),
              probability:
                typeof w.probability === "number"
                  ? w.probability
                  : w.confidence ?? 1,
            }));
          } 
          */

          return {
            id,
            startTime: parsedStart || 0,
            endTime: parsedEnd || parsedStart + 1 || 1,
            text,
            words,
          };
        });

        const token = await auth.currentUser?.getIdToken?.();
        const formData = new FormData();
        // in the gcs path only pass the file name not the completevideourl
        const urlWithoutParams = videourl.split("?")[0];
        const filename = urlWithoutParams.split("/").pop();

        formData.append("gcsPath", filename);

        // Backend expects a JSON string here
        formData.append("subtitles", JSON.stringify(captionsToSend));

        // Map numeric style index (styletempno) to backend preset names
        // stylePresetNames array: ['buzz','ice','shine', 'glow', 'buzzy', 'drag', 'across', 'blast', 'frost', 'good', 'cyber', 'beast', 'dhurandar']
        const presetNameMap = {
          1: "buzz", // index 0
          2: "ice", // index 1
          3: "shine", // index 2
          4: "beast", // index 3
          5: "glow", // index 4
          6: "blast", // index 5
          7: "frost", // index 6
          8: "dhurandar", // index 7
          9: "good", // index 8
          10: "drag", // index 9
          11: "across", // index 10
          12: "cyber", // index 11
          // 13: "dhurandar" // index 12
        };

        // styletempno is stored as a 1-based tempNo (set in handleFontClick)
        const selectedTempNo =
          typeof styletempno === "number" ? styletempno : null;
        const presetName =
          (selectedTempNo && presetNameMap[selectedTempNo]) || "minimal-white";

        // Calculate fontSize scaling factor based on preview vs backend render dimensions
        // Backend (Remotion) renders at fixed dimensions:
        // - 9:16 portrait: 1080x1920
        // - 1:1 square: 1080x1080
        // - 16:9 landscape: 1920x1080

        // Use actual preview width based on device
        const previewWidth = isMobile ? 222 : 257;

        // Backend Remotion render dimensions (fixed)
        let backendRenderWidth;
        if (videoResolution === "16:9") {
          backendRenderWidth = 1920; // Landscape: 1920x1080
        } else if (videoResolution === "1:1") {
          backendRenderWidth = 1080; // Square: 1080x1080
        } else {
          backendRenderWidth = 1080; // Portrait 9:16: 1080x1920
        }

        // Apply a dampening factor (0.5) to make text appropriately sized
        // This scaling ensures preview matches final render proportionally
        const fontSizeScaleFactor = (backendRenderWidth / previewWidth) * 0.6;
        const scaledFontSize = Math.round(Fontsize * fontSizeScaleFactor);

        // Build style object according to SubtitleStyle schema from style_guide.md
        // Improved positioning thresholds for better pixel-perfect placement
        // Top: 0-25%, Center: 25-75%, Bottom: 75-100%
        let verticalPosition;
        if (yPosition <= 25) {
          verticalPosition = "top";
        } else if (yPosition >= 75) {
          verticalPosition = "bottom";
        } else {
          verticalPosition = "center";
        }
        // convert the y-position to intergers only .
        const integerYPosition = Math.round(yPosition);

        const styleOverrides = {
          // Core Layout & Colors
          position: integerYPosition + "%", // Exact percentage for fine-tuned placement
          primaryColor: selectedfontcolor,
          backgroundColor: selectedStyle?.backgroundColor,

          // Typography
          fontSize: selectedStyle?.fontSize, // Scaled font size for backend rendering
          fontFamily: selectedStyle?.fontFamily,
          fontWeight: selectedStyle?.fontWeight,
          fontStyle: selectedStyle?.fontStyle,
          textTransform: selectedStyle?.textTransform,
          letterSpacing: selectedStyle?.letterSpacing,
          lineHeight: selectedStyle?.lineHeight,

          // Effects & Shadows
          textShadow: selectedStyle?.textShadow,
        };

        // console.log("Style payload:"  , {
        //   stylePreset: presetName,
        //   yPosition,
        //   position: styleOverrides.position,
        //   frontendFontSize: Fontsize,
        //   scaledFontSize: scaledFontSize,
        //   scaleFactor: fontSizeScaleFactor,
        //   videoResolution,
        //   backendRenderWidth,
        //   styleOverrides
        // });

        // Remove undefined values to keep payload clean
        Object.keys(styleOverrides).forEach((key) => {
          if (styleOverrides[key] === undefined) {
            delete styleOverrides[key];
          }
        });

        formData.append("stylePreset", presetName);
        formData.append("projectId", projectId);
        // usertype free or paid .
        // get usertype form the firebase and then pass free or paid here .
        const userType = userdata?.usertype;

        if (userType === "premium") {
          formData.append(
            "watermarkConfig",
            JSON.stringify({ type: userType }) // <-- THIS is valid JSON
          );
        }

        // Use resolved styles from the hook (same styles used in RemotionPreview)
        // console.log("Resolved styles being sent to backend:", resolvedStyles);
        formData.append("style", JSON.stringify(resolvedStyles));

        // Start the API call without awaiting - fire and forget
        axios
          .post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/change-style-remotion`,
            formData,
            {
              headers: {
                Authorization: token ? `Bearer ${token}` : "",
                "Content-Type": "multipart/form-data",
              },
            }
          )
          .then((response) => {
            console.log("Video processing started successfully");
            // You can add additional success handling here if needed
          })
          .catch((error) => {
            console.error("Error starting video processing:", error);
            toast.error("Failed to start video processing");
          });

        // Dismiss loading toast and navigate immediately
        toast.dismiss(loadingToastId);
        toast.success(
          "Video is being processed! You'll be notified when it's ready.",
          {
            duration: 5000,
          }
        );

        // Set the rendering project ID in context for auto-download
        setRenderingProjectId(projectId);

        // Navigate to workspace immediately
        router.push("/workspace/projects");
      } catch (error) {
        console.error("Error customizing subtitles: ", error);
        setShowWelcome(false);
      } finally {
        setShowWelcome(false);
        toast.dismiss(loadingToastId);
      }
    }
  };

  useEffect(() => {
    captionSounds.forEach((sound) => {
      // console.log(sound.file);
      const audio = new Audio(sound.file); // Preload audio files
      audio.load();
    });
  }, [captionSounds]);

  const playSound = (file) => {
    if (audioRef.current) {
      audioRef.current.pause(); // Pause any previous audio
      audioRef.current.src = file; // Set new audio source
      audioRef.current.play(); // Play the sound
    } else {
      const audio = new Audio(file); // Fallback if no ref exists
      audio.play(); // Play the sound
    }
  };

  const updateCaptionSound = (timestamp, sound) => {
    const formattedFile = sound.endsWith(".mp3")
      ? sound
      : `MainSounds/${sound}.mp3`;

    setCaptionSounds((prev) => {
      const updatedCaptions = prev.map((item) =>
        item.timestamp === timestamp ? { ...item, file: formattedFile } : item
      );

      // If the timestamp doesn't exist, add a new entry
      if (!updatedCaptions.find((item) => item.timestamp === timestamp)) {
        updatedCaptions.push({ file: formattedFile, timestamp });
      }

      // Check if currentTime matches and play the sound if it's not already played
      if (currentTime === timestamp && timestamp !== lastPlayedTimestamp) {
        setLastPlayedTimestamp(timestamp);
        playSound(formattedFile); // Play the sound for this timestamp
      }

      return updatedCaptions;
    });
  };
  // console.log(captionSounds);
  useEffect(() => {
    // Check if currentTime matches any timestamp and play the associated sound
    const soundToPlay = captionSounds.find(
      (item) => Math.abs(item.timestamp - currentTime) < 0.5
    ); // Allowing a small tolerance
    if (soundToPlay) {
      setLastPlayedTimestamp(soundToPlay.timestamp);
      let file = soundToPlay.file.replace("MainSounds", "../../assets/sounds");
      playSound(file);
      // console.log("first", soundToPlay.file);
    }
  }, [currentTime, captionSounds, lastPlayedTimestamp]);

  // const hadleUploadNewClick = async (event) => toast("Here is your toast.");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDone(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const sendWelcomeEmail = async (userName, email) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/send-welcome-email`,
        {
          email,
          userName,
        }
      );
    } catch (error) {
      console.error("There was an error sending the email!", error);
    }
  };

  const downloadMp4FileFromUrl = async (url) => {
    try {
      // console.log("Starting download from URL:", url);

      // Format the GCS URL properly
      const filename = url.split("/").pop().split("?")[0];
      const gcsUrl = `https://storage.googleapis.com/subtitlegen-output/${filename}`;

      // console.log("Formatted GCS URL:", gcsUrl);
      const token = await auth.currentUser?.getIdToken?.();

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/download-video`,
        {
          params: {
            video_url: gcsUrl,
            filename: `caps-video-${Date.now()}.mp4`,
          },
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "video/mp4" });
      const downloadUrl = window.URL.createObjectURL(blob);

      const element = document.createElement("a");
      element.href = downloadUrl;
      element.download = `caps-video-${Date.now()}.mp4`;
      element.style.display = "none";

      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      // Clean up the object URL
      setTimeout(() => {
        window.URL.revokeObjectURL(downloadUrl);
      }, 1000);

      // console.log("Video download successful");
    } catch (error) {
      console.error("Download failed:", error);
      alert(
        "Download failed. Please try again or contact support if the issue persists."
      );
    }
  };

  const handelePopupForFreeuser = ({ }) => {
    setshowfreepopup(false);
  };
  const handlwnavigationtoPricing = ({ }) => {
    setshowfreepopup(true);
  };

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      setshowRefresh(true);
      event.returnValue = ""; // Required for Chrome to show the confirmation dialog
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const handleEdit = (index, newValue, type) => {
    // console.log("index, newValue",index, newValue)
    const updatedCaptions = captions.map((caption, i) => {
      if (i === index) {
        if (type === "text") {
          // Update both text and value properties to maintain compatibility
          return {
            ...caption,
            text: newValue,
            value: newValue,
          };
        }
        // Add logic for handling timeStart and timeEnd if needed
      }
      return caption;
    });
    // console.log("updatedCaptions", updatedCaptions);
    setCaptions(updatedCaptions);
  };

  useEffect(() => {
    if (userData) {
      if (userData.usertype === "premium") {
        setIspremium(true);
      }

      const timer = setTimeout(() => {
        if (!isClicked.current) {
          // console.log(
          //   "ButtonRef:",
          //   buttonRef.current,
          //   "isClicked:",
          //   isClicked.current
          // );
        }
        if (userData.usertype === "premium" && !isClicked.current) {
          // console.log("Triggering");
          buttonRef.current.click();
        }
      }, 1200000); // 20 minutes

      return () => clearTimeout(timer);
    }
  }, [userData]);
  useEffect(() => {
    if (userData) {
      if (userData.usertype === "premium") {
        setIspremium(true);
      }
    }
  }, [userData]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [videoResolution, setVideoResolution] = useState("9:16"); // Default resolution
  const resolutions = ["9:16", "1:1", "16:9"]; // List of resolutions

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectResolution = (resolution) => {
    setVideoResolution(resolution);
    setIsDropdownOpen(false);
  };
  const scrollContainerRef = useRef(null);
  const timelineContainerRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const timelineContainer = timelineContainerRef.current;

    if (!scrollContainer || !timelineContainer) return;

    const containerWidth = scrollContainer.clientWidth;
    const totalWidth = timelineContainer.scrollWidth;
    const currentPosition = secondsToPixels(currentTime, pixelsPerSecond);
    const scrollPosition = currentPosition - containerWidth / 2;

    if (
      currentPosition > containerWidth / 2 &&
      currentPosition < totalWidth - containerWidth / 2
    ) {
      scrollContainer.scrollLeft = scrollPosition;
    }
  }, [currentTime, pixelsPerSecond]);

  const [isBottomSheetOpen, setBottomSheetOpen] = useState(false);

  const [isSliderVisible, setIsSliderVisible] = useState(false);
  // const [volume, setVolume] = useState(1); // Initial volume (1 is 100%)

  const toggleSlider = () => {
    setIsSliderVisible(!isSliderVisible);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);

    // if (videoRef?.current) {
    //   videoRef.current.volume = newVolume;
    // }
  };

  const handletimechange = (e) => {
    const newtime = e.target.value;
    setCurrentTime(newtime);
  };

  const [isLoading, setIsLoading] = useState(true);
  const [Aiemoji, setAiemoji] = useState(false);
  const [emojiStatus, setEmojiStatus] = useState("idle"); // 'idle', 'generating', 'success', 'error'

  const AIEmojiHadler = async () => {
    try {
      setAiemoji(true);
      setEmojiStatus("generating");

      // Always save current captions before applying emojis
      // This ensures we can properly toggle even after multiple applications
      setRawCaptions(JSON.parse(JSON.stringify(captions))); // Deep copy

      const captionsToSend = captions;

      const token = await auth.currentUser?.getIdToken?.();

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/aiemoji-sync`, // ✅ fixed URL
        { transcriptions: captionsToSend },
        {
          headers: token
            ? { Authorization: `Bearer ${token}` } // ✅ send Bearer token if present
            : {},
        }
      );

      const updatedtranscriptions = response.data?.transcriptions || [];
      setCaptions(updatedtranscriptions);
      setHasEmojis(true); // Mark that emojis are now applied
      // toast.success("AI Emojis added successfully!");
      setEmojiStatus("success");
      setTimeout(() => {
        setEmojiStatus("idle");
      }, 3000);
    } catch (err) {
      console.error("AI Emoji sync failed:", err);
      toast.error("Failed to apply AI Emojis. Please try again.");
      setEmojiStatus("error");
      setTimeout(() => setEmojiStatus("idle"), 3000);
    } finally {
      setAiemoji(false);
    }
  };

  // Toggle between raw captions and emoji captions
  const toggleEmojis = () => {
    if (hasEmojis && rawCaptions) {
      // Switch to raw captions (remove emojis)
      const temp = JSON.parse(JSON.stringify(captions)); // Save current emoji version
      const rawCopy = JSON.parse(JSON.stringify(rawCaptions)); // Deep copy to force re-render
      setCaptions(rawCopy);
      setRawCaptions(temp); // Store emoji version in rawCaptions
      setHasEmojis(false);
      setCurrentCaption(0); // Reset current caption to trigger update
      setCaptionVersion((prev) => prev + 1); // Force re-render
      toast.success("Emojis removed");
    } else if (!hasEmojis && rawCaptions) {
      // Switch back to emoji captions
      const temp = JSON.parse(JSON.stringify(captions)); // Save current raw version
      const emojiCopy = JSON.parse(JSON.stringify(rawCaptions)); // Deep copy to force re-render
      setCaptions(emojiCopy);
      setRawCaptions(temp); // Store raw version back
      setHasEmojis(true);
      setCurrentCaption(0); // Reset current caption to trigger update
      setCaptionVersion((prev) => prev + 1); // Force re-render
      toast.success("Emojis restored");
    } else {
      toast.error("No emoji version available. Please add emojis first.");
    }
  };

  const formatTime = (frames) => {
    const seconds = frames / 30;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative border-4">
      <div
        ref={mobileExportButtonRef}
        className="absolute overflow-hidden bg-white right-4 -top-11 md:hidden z-50 rounded-lg py-1.5 px-3"
        style={{ pointerEvents: "auto", userSelect: "none" }}
        //onClick={() => handelExportType(true)}
        onClick={(e) => {
          e.stopPropagation();
          if (ispremium) {
            handleDirectExport();
          } else {
            setisexportDropdownOpen(!isexportDropdownOpen);
          }
        }}
      >
        <div className="flex items-start justify-center font-bold text-black gap-2">
          <span className="mt-1">
            <Download size={16} />
          </span>
          <span>Export</span>
        </div>
      </div>
      {isexportDropdownOpen && (
        <div
          ref={mobileExportDropdownRef}
          className="md:hidden absolute right-0 top-0 max-w-56 w-full bg-white rounded-2xl shadow-xl z-50 p-3.5 mr-4 -mt-1">
          <div className="flex flex-col items-center text-center">
            {/* With Watermark */}
            <div
              className="w-full border-2 border-[#007BFF] text-[#007BFF] py-3 rounded-xl font-[600] cursor-pointer
      dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
              onClick={handleDirectExport}
            >
              With Watermark
            </div>

            {/* Divider */}
            <div className="h-[1px] w-[90%] my-2 bg-[#E5E5E5]" />

            <div
              className="w-full bg-[#2CC46D] text-white py-3 rounded-xl font-[600] cursor-pointer"
              onClick={() => setIsPopupOpen(true)}
            >
              Remove Watermark
            </div>
          </div>
        </div>
      )}

      {isPopupOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-black/50 ">
          <div className="relative w-[100vw] overflow-visible sm:w-[65%] sm:p-8">
            <div className="flex justify-between gap-8">
              <div className="hidden text-black dark:text-white md:block">
                <h1
                  className="text-2xl font-black"
                  style={{ fontFamily: "Gilroy, sans-serif" }}
                >
                  Say goodbye to watermarks - <br /> upgrade now.
                </h1>
                <p
                  className="mt-8 font-thin text-md"
                  style={{ fontFamily: "Gilroy, sans-serif" }}
                >
                  Export high-quality videos without any branding.
                </p>
                <Image
                  src="https://cdn.capsai.co/pay.png"
                  alt="AI"
                  width={500}
                  height={900}
                  className="mt-12"
                />
              </div>
              <Plan plandata={planData} onClose={() => setIsPopupOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {false && (
        <>
          <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full">
            <div className="fixed inset-0 z-40 w-full h-full bg-black bg-opacity-50"></div>
            <div className="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <div className="flex items-center justify-between text-[20px] ">
                    <Image src={foldericon} width={22} height={22} />
                    <h1 className="ml-[10px]">Save Your Video</h1>
                  </div>
                  <button onClick={() => setshowRefresh(false)}>
                    <IoClose className="ml-[70px] w-[33px] h-[33px]" />
                  </button>
                </div>
                <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
                  <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center self-stretch w-full min-h-[73px] text-[#757575]">
                    Your video will be stored for 24 hours in your folders so
                    you can make any edits later.
                  </div>
                </div>
                <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>
                <div className="flex justify-between item-center gap-[20px] mt-3 text-sm ">
                  <button onClick={handleDirectExport}>
                    <div className="self-stretch px-4 py-2.5 font-medium text-black dark:bg-[#29292B] dark:text-[#FFFFFF] bg-white border border-[#A8A8A8] rounded-[32px] w-[140px]">
                      Save & Export
                    </div>
                  </button>
                  <button onClick={handleDirectExport}>
                    <div className="self-stretch px-4 py-2.5 font-semibold text-center text-white dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] bg-black rounded-[32px] w-[140px]">
                      Export Anyway
                    </div>
                  </button>
                </div>
                <div className="flex  gap-2 p-3 items-center justify-center bg-[#D9EBFF] dark:bg-[#D9EBFF1A] text-[14px] rounded-lg mt-1 text-[#276EF1] ">
                  <Image src={iIcon} width={30} height={30} />
                  <span>
                    This video includes a watermark. To remove it, switch to{" "}
                    <a
                      href="/pricing"
                      className="font-semibold text-blue-500 hover:underline"
                    >
                      CapsAI Premium
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {showfreepopup && (
        <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full ">
          <div className="fixed inset-0 z-40 w-full h-full bg-black bg-opacity-50"></div>
          <div className="w-[332px] h-[308px] rounded-[14px] bg-white shadow-md p-5 z-50 dark:bg-black">
            <div className="flex flex-col items-center">
              <Image src={freeuserPopupImg} width={100} height={90} />
              <div className="flex flex-col items-center w-full mt-5">
                <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px]">
                  <div className="self-stretch w-full text-xl font-semibold text-zinc-800 dark:text-white">
                    Unlock with CapsAI Premium
                  </div>
                  <div className="mt-3.5 text-sm text-center text-black  dark:text-gray-600">
                    Plans starting at just Rs{" "}
                    <span className="text-lg font-semibold text-black dark:text-white">
                      29{" "}
                    </span>
                    no monthly <br />
                    subscription burden Pay as you Go!
                  </div>
                </div>
              </div>

              <div className="flex gap-3.5 items-center mt-5 text-sm">
                <button onClick={handelePopupForFreeuser}>
                  <div className="gap-1.5 self-stretch px-10 py-3 my-auto font-medium text-black bg-white border border-[#A8A8A8] rounded-[32px]">
                    Use free
                  </div>
                </button>
                <button>
                  <div className="gap-1.5 self-stretch px-6 py-3 my-auto font-semibold text-center text-white bg-black rounded-[32px] w-[135px]">
                    Get Premium
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* editor */}

      <div className="flex flex-col bg-black sm:bg-gray-100 dark:bg-[#27272A] w-[100vw] sm:max-w-[1470px] -ml-1 -mt-16 sm:-mt-0">
        {/* navbar */}

        <div className="items-center justify-between hidden p-3 bg-white border-b dark:bg-black md:flex">
          <div className="flex items-center justify-between text-black">
            <Link href="/" className="">
              <Image
                width={120}
                height={60}
                src={theme === "dark" ? logoDark : logo}
                alt="Logo"
              />
            </Link>
          </div>

          <div className="flex gap-2">
            <Link
              href="/upload-video"
              // onClick={reloadPage}
              className=" py-2 px-4 rounded-[10px] text-black dark:text-white bg-white dark:bg-[#1D1C20] border border-[#B0B0B0] dark:border-[#27272A] font-medium"
            >
              Upload new
            </Link>
            <div
              ref={buttonRef}
              onClick={() => {
                if (ispremium) {
                  handleDirectExport();
                } else {
                  setisexportDropdownOpen(!isexportDropdownOpen);
                }
              }}
              className="relative flex items-center gap-1.5 py-2 px-4 rounded-[10px] text-white dark:text-white bg-stone-900 dark:bg-black border border-stone-800 font-semibold dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
            >
              <Image
                src={videoIcon}
                alt="video"
                className="w-4"
              />
              Export
              <svg
                className={`w-4 h-4 ml-2 transform transition-transform ${isexportDropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
              {isexportDropdownOpen && (
                <div className="absolute right-0 top-12 mb-2 w-[208px] bg-white dark:bg-black border text-[14px] items-center rounded-lg shadow-lg z-10 p-2">
                  <div className="flex flex-col gap-[20px] text-center">
                    <div
                      className="border border-[#007BFF] px-[31px] py-[10px] text-[#007BFF] dark:text-white dark:border-none rounded-[6px] cursor-pointer dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]"
                      onClick={handleDirectExport}
                    >
                      With watermark
                    </div>
                    <div
                      className="bg-[#2CC46D] px-[31px] py-[10px] text-white dark:text-black rounded-[6px] cursor-pointer"
                      onClick={() => setIsPopupOpen(true)}
                    >
                      Remove Watermark
                    </div>
                  </div>
                </div>
              )}
            </div>
            {isPopupOpen && (
              <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-black/50 ">
                <div className="relative w-[100vw] overflow-visible rounded-2xl sm:w-[65%] sm:p-8 bg-white dark:bg-black dark:border-2 dark:border-gray-700">
                  <div className="flex justify-between gap-8 w-full">
                    <div className="hidden text-black dark:text-white sm:block">
                      <h1
                        className="text-2xl font-black"
                        style={{ fontFamily: "Gilroy, sans-serif" }}
                      >
                        Say goodbye to watermarks - <br /> upgrade now.
                      </h1>
                      <p
                        className="mt-8 font-thin text-md"
                        style={{ fontFamily: "Gilroy, sans-serif" }}
                      >
                        Export high-quality videos without any branding.
                      </p>
                      <Image
                        src="https://cdn.capsai.co/pay.png"
                        alt="AI"
                        width={500}
                        height={900}
                        className="mt-12"
                      />
                    </div>
                    <Plan
                      plandata={planData}
                      onClose={() => setIsPopupOpen(false)}
                    />
                  </div>
                </div>
              </div>
            )}
            {showAIeditorPicker && (
              <AIeditorPopUp
                position={pickerPosition}
                onClose={() => setShowAIeditorPicker(false)}
                AIEmojiHadler={AIEmojiHadler}
                Aiemoji={Aiemoji}
                toggleEmojis={toggleEmojis}
                hasEmojis={hasEmojis}
              />
            )}
            <Link
              href="/workspace/projects"
              className="p-[10px] rounded-[10px] text-white dark:text-black dark:bg-black bg-white border border-[#F0F0F0] dark:border-[#27272A] font-semibold"
            >
              <Image
                src="https://cdn.capsai.co/FolderIcon.svg"
                alt="folder Icon"
                width={24}
                height={24}
              />
            </Link>
          </div>
        </div>

        <div className="flex justify-between pl-0 md:pl-8">
          {displayColorPicker ? (
            <div
              style={{
                position: "fixed",
                top: "61%",
                left: "40%",
                transform: "translate(-50%, -50%) scale(1.3)",
                zIndex: "90",
              }}
            >
              <div
                style={{
                  position: "fixed",
                  top: "1px",
                  right: "0px",
                  bottom: "0px",
                  left: "0px",
                }}
                onClick={handleClose}
              />{" "}
              <button
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  background: "black",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  fontSize: "16px",
                  cursor: "pointer",
                  zIndex: 91,
                }}
                onClick={handleClose}
              >
                ✕
              </button>
              <SketchPicker
                color={selectedfontcolor || "#ffffff"}
                onChange={handleChangeComplete}
              />
            </div>
          ) : null}
          {/* caption edit section*/}
          <div className="hidden md:flex flex-col md:w-[600px] w-full h-[calc(100vh-40px)] border-r border-border px-4 pt-4 bg-[#FFFFFF] mt-[10px] dark:bg-black rounded-xl ">
            <TopOptionsBar
              addOptions={addOptions}
              videoOptionSession={videoOptionSession}
              handleOptionClick={handleOptionClick}
              isBottomSheetOpen={isBottomSheetOpen}
              AIEmojiHadler={AIEmojiHadler}
              Aiemoji={Aiemoji}
              toggleEmojis={toggleEmojis}
              hasEmojis={hasEmojis}
            />
            {Aiemoji ? (
              <div className="flex items-center justify-center h-full">
                <AIEmojiLoader />
              </div>
            ) : (
              <>
                <CaptionContent
                  key={`caption-content-desktop-${captionVersion}`}
                  videoOptionSession={videoOptionSession}
                  handleFontClick={handleFontClick}
                  handleClickd={handleClickd}
                  handleColorChange={handleColorChange}
                  captions={captions}
                  setCurrentCaption={setCurrentCaption}
                  currentCaption={currentCaption}
                  handleEdit={handleEdit}
                  currentTime={currentTime}
                  updateCaptionSound={updateCaptionSound}
                  selectedStyle={selectedStyle}
                  playerRef={playerRef}
                  yPosition={yPosition}
                  setYPosition={setYPosition}
                  fontSize={Fontsize}
                  setFontSize={setFontsize}
                  captionVersion={captionVersion}
                  wordsPerFrame={wordsPerFrame}
                  setWordsPerFrame={handleWordsPerFrameChange}
                />
              </>
            )}
          </div>


          {/* Mobile Bottom Sheet */}
          <BottomSheet
            isOpen={isBottomSheetOpen}
            onClose={() => setBottomSheetOpen(false)}
          >
            <div className="flex-1 px-3 w-full  h-full border-r bg-[#FFFFFF] dark:bg-black rounded-xl z-100">
              <TopOptionsBar
                addOptions={addOptions}
                videoOptionSession={videoOptionSession}
                handleOptionClick={handleOptionClick}
                isBottomSheetOpen={isBottomSheetOpen}
                AIEmojiHadler={AIEmojiHadler}
                toggleEmojis={toggleEmojis}
                hasEmojis={hasEmojis}
              />
              {Aiemoji ? (
                <div className="flex items-center justify-center h-full">
                  <AIEmojiLoader />
                </div>
              ) : (
                <>
                  <CaptionContent
                    key={`caption-content-mobile-${captionVersion}`}
                    videoOptionSession={videoOptionSession}
                    handleFontClick={handleFontClick}
                    handleClickd={handleClickd}
                    handleColorChange={handleColorChange}
                    captions={captions}
                    setCurrentCaption={setCurrentCaption}
                    currentCaption={currentCaption}
                    handleEdit={handleEdit}
                    currentTime={currentTime}
                    updateCaptionSound={updateCaptionSound}
                    selectedStyle={selectedStyle}
                    playerRef={playerRef}
                    yPosition={yPosition}
                    setYPosition={setYPosition}
                    fontSize={Fontsize}
                    setFontSize={setFontsize}
                    captionVersion={captionVersion}
                    wordsPerFrame={wordsPerFrame}
                    setWordsPerFrame={handleWordsPerFrameChange}
                  />
                </>
              )}
            </div>
          </BottomSheet>

          {/* Backdrop for mobile captions popup to close on click outside */}
          {activeMobileTab === "captions" && (
            <div
              className="fixed inset-0 z-40 bg-transparent md:hidden"
              onClick={() => setActiveMobileTab(null)}
            />
          )}

          {/* Mobile Bottom Bar (New) */}
          <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden text-white">
            {/* Simple Timeline (Fixed above tabs) */}
            {activeMobileTab !== "captions" && (
              <div className="w-full ">
                <SimpleTimeline
                  playerRef={playerRef}
                  durationInFrames={Math.max(1, Math.round(duration * 30))}
                  fps={30}
                  isMuted={isMuted}
                  setIsMuted={setIsMuted}
                  videoResolution={videoResolution}
                  setVideoResolution={setVideoResolution}
                  isDropdownOpen={isDropdownOpen}
                  setIsDropdownOpen={setIsDropdownOpen}
                  AIEmojiHadler={AIEmojiHadler}
                  Aiemoji={Aiemoji}
                  toggleEmojis={toggleEmojis}
                  hasEmojis={hasEmojis}
                  isStyleMode={activeMobileTab === "style"}
                  onCloseStyle={() => setActiveMobileTab(null)}
                  // Color picker props
                  currentStyleName={stylePresetNames[selectedFont]}
                  onToggleColorPicker={() => handleClickd(null, "colorpicker")}
                  // Layout props
                  isLayoutMode={activeMobileTab === "layout"}
                  onCloseLayout={() => setActiveMobileTab(null)}
                  layoutYPosition={yPosition}
                  setLayoutYPosition={(val) => {
                    setYPosition(val);
                    handleClickd(val, "position");
                  }}
                  layoutFontSize={Fontsize}
                  setLayoutFontSize={(val) => {
                    setFontsize(val);
                    handleClickd(val, "fontsize");
                  }}
                  onResetLayout={() => {
                    setYPosition(50);
                    handleClickd(50, "position");
                    const defaultSize = isMobile ? 40 : 40; // Default from state
                    setFontsize(defaultSize);
                    handleClickd(defaultSize, "fontsize");
                  }}
                  onColorChange={handleColorChange}
                />
              </div>
            )}

            {/* Panels Overlay */}
            {activeMobileTab &&
              activeMobileTab !== "style" &&
              activeMobileTab !== "emoji" &&
              activeMobileTab !== "layout" && (
                <div className="bg-black border-t border-[#FFFFFF33] max-h-[50vh] overflow-y-auto relative rounded-t-2xl">
                  {/* Mini Bar to close popup */}
                  {activeMobileTab === "captions" && (
                    <div className="sticky top-0 left-0 right-0 z-10 flex justify-center py-3 bg-black">
                      <div
                        className="w-12 h-1.5 bg-gray-400 rounded-full cursor-pointer"
                        onClick={() => setActiveMobileTab(null)}
                      ></div>
                    </div>
                  )}

                  {activeMobileTab === "captions" && (
                    <CaptionContent
                      captions={captions}
                      handleEdit={handleEdit}
                      currentTime={currentTime}
                      setCurrentCaption={setCurrentCaption}
                      currentCaption={currentCaption}
                      updateCaptionSound={updateCaptionSound}
                      wordsPerFrame={wordsPerFrame}
                      setWordsPerFrame={handleWordsPerFrameChange}
                      playerRef={playerRef}
                    />
                  )}
                </div>
              )}

            {activeMobileTab !== "layout" && activeMobileTab !== "captions" && (
              <div className="flex items-center px-px py-4 bg-black border-t border-[#FFFFFF4D]/30">
                {activeMobileTab === "style" ? (
                  // Style Selector (Horizontal Scroll)
                  <MobileStyleSelector
                    fonts={getFonts("dark")}
                    selectedStyle={selectedFont}
                    onSelect={handleFontClick}
                  />
                ) : (
                  // Standard Navigation Tabs
                  [
                    {
                      id: "captions",
                      label: "Captions",
                      icon: (
                        <Image
                          src="/edit-video-icons/Vector-Icon.png"
                          width={17}
                          height={17}
                          alt="Captions"
                        />
                      ),
                    },
                    {
                      id: "style",
                      label: "Style",
                      icon: (
                        <Image
                          src="/edit-video-icons/Paint-Icon.png"
                          width={17}
                          height={17}
                          alt="Style"
                        />
                      ),
                    },
                    {
                      id: "layout",
                      label: "Layout",
                      icon: (
                        <Image
                          src="/edit-video-icons/Text-Box-Icon.png"
                          width={17}
                          height={17}
                          alt="Layout"
                        />
                      ),
                    },

                    {
                      id: "emoji",
                      label: "",
                      icon: (
                        <Image
                          src="/edit-video-icons/Emoji-Icon.png"
                          width={19}
                          height={19}
                          alt="Emoji"
                        />
                      ),
                    },
                  ].map((tab) => {
                    const isEmoji = tab.id === "emoji";

                    return (
                      <div
                        key={tab.id}
                        onClick={() => handleMobileTabClick(tab.id)}
                        className={`flex justify-center items-center cursor-pointer
        border-l border-[#FFFFFF4D]/30
        first:border-l-0
        ${isEmoji ? "px-6" : "flex-1 px-6 gap-2"}
        ${activeMobileTab === tab.id ? "text-blue-500" : "text-gray-200"}
      `}
                      >
                        {tab.icon}
                        {tab.label && (
                          <span className="text-sm font-medium">
                            {tab.label}
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* videoPreivw */}
          <div className="md:w-[900px] w-[93%] mx-auto flex flex-col md:mb-[10px] mb-0 sm:-mt-[3.5rem] md:gap-3 gap-0 h-screen overflow-hidden md:h-auto md:overflow-visible">
            {/* used h-93vh so the video output not hide under the bottom bar */}
            <div className="flex md:min-h-[700px] h-[93vh] md:h-auto items-center justify-center overflow-hidden">
              <div className="flex-1 flex flex-col items-center justify-start md:h-[560px] h-full md:gap-4 rounded-b-xl">
                <div className="items-center justify-center hidden md:flex">
                  <div className="border rounded-[10px] p-1 gap-2 dark:border-[#262729] flex items-center justify-center cursor-pointer mt-6">
                    {["9:16", "1:1", "16:9"].map((resolution) => (
                      <div
                        key={resolution}
                        className={`p-2 rounded ${videoResolution === resolution
                          ? "bg-[#F0F0F0] dark:bg-[#272629]"
                          : "bg-white dark:bg-black"
                          }`}
                        onClick={() => selectResolution(resolution)}
                      >
                        <div
                          className={`rounded border-2 ${videoResolution === resolution
                            ? "border-blue-500 dark:border-white"
                            : "border-[#B0B0B0] hover:border-gray-300 dark:bg-black"
                            }`}
                          style={{
                            width:
                              resolution === "1:1"
                                ? "14px"
                                : resolution === "9:16"
                                  ? "14px"
                                  : "20px",
                            height:
                              resolution === "1:1"
                                ? "14px"
                                : resolution === "9:16"
                                  ? "20px"
                                  : "14px",
                          }}
                          aria-label={`${resolution} aspect ratio`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-center w-full h-full md:h-auto md:min-h-[550px] md:gap-0 ">
                  <div className="w-full flex items-center justify-center flex-1 md:flex-1 max-w-[280px] md:max-w-full mx-auto mb-4 ">
                    <RemotionPreview
                      key={`remotion-${captionVersion}`}
                      // className="border-4 border-red-500"
                      ref={playerRef}
                      subtitles={captions}
                      style={selectedStyle}
                      durationInFrames={Math.max(1, Math.round(duration * 30))}
                      fps={30}
                      videoSrc={inputVideo}
                      setDuration={setDuration}
                      isMuted={isMuted}
                      watermarkType={ispremium ? "premium" : "free"}
                    />
                  </div>
                  <div className="w-full md:flex hidden">
                    <SimpleTimeline
                      playerRef={playerRef}
                      durationInFrames={Math.max(1, Math.round(duration * 30))}
                      fps={30}
                      isMuted={isMuted}
                      setIsMuted={setIsMuted}
                      videoResolution={videoResolution}
                      setVideoResolution={setVideoResolution}
                      isDropdownOpen={isDropdownOpen}
                      setIsDropdownOpen={setIsDropdownOpen}
                      AIEmojiHadler={AIEmojiHadler}
                      Aiemoji={Aiemoji}
                      toggleEmojis={toggleEmojis}
                      hasEmojis={hasEmojis}
                      isStyleMode={activeMobileTab === "style"}
                      onCloseStyle={() => setActiveMobileTab(null)}
                      // Color picker props
                      currentStyleName={stylePresetNames[selectedFont]}
                      onToggleColorPicker={() => handleClickd(null, "colorpicker")}
                    />
                  </div>
                  {/* Mobile SimpleTimeline moved to fixed bottom bar */}
                  <div className="w-full h-[80px] md:hidden hidden"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Emoji Status Popup (Pill) */}
          {emojiStatus !== "idle" && emojiStatus !== "error" && (
            <div
              className="absolute z-[100] left-1/2 transform -translate-x-1/2"
              style={{
                bottom: "220px",
              }}
            >
              <div
                className="bg-[#1D1C20] p-[2px] rounded-xl flex items-center justify-between shadow-lg text-nowrap"
                style={{
                  background:
                    "linear-gradient(90deg, #FF5C00 0%, #FF005C 50%, #7000FF 100%)", // Gradient border effect
                  padding: "1px",
                }}
              >
                <div className="bg-[#1D1C20] px-4 py-3 rounded-[10px] text-white font-medium text-sm flex items-center gap-2">
                  {/* --- ICON/GIF SECTION --- */}
                  {emojiStatus === "generating" ? (
                    <img
                      src="/edit-video-icons/edit-video-aiemoji-generating-gif.gif"
                      alt="Generating"
                      className="w-5 h-5 object-contain"
                    />
                  ) : (
                    <img
                      src="/edit-video-icons/edit-video-aiemoji-complete.png"
                      alt="Success"
                      className="w-5 h-5 object-contain"
                    />
                  )}

                  {/* --- TEXT SECTION --- */}
                  <span>
                    {emojiStatus === "generating"
                      ? "Generating emojis"
                      : "AI Emojis applied!"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Editor;

const addOptions = ["Captions", "Style"];
const addoptionsStyle = ["Position", "Font Size"];
