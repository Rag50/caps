"use client";

import React, { useEffect, useState } from "react";
import {useTheme} from "../../context/ThemeContext";


const ThumbSlide = () => {
  const [showThumb, setShowThumb] = useState(true);
  const [showText, setShowText] = useState(true);
  const { theme } = useTheme();


  useEffect(() => {
    const thumbTimer = setTimeout(() => setShowThumb(false), 4000);
    const textTimer = setTimeout(() => setShowText(false), 10000);

    return () => {
      clearTimeout(thumbTimer);
      clearTimeout(textTimer);
    };
  }, []);

  const wrapperStyle = {
    position: "absolute",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    display: showThumb || showText ? "flex" : "none",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 9999,
    marginBottom:"5px",
  };

  const textStyle = {
    fontSize: "16px",
    color: theme === "dark" ? "white" : "black",
    fontWeight: "bold",
    textAlign: "center",
    whiteSpace: "nowrap",
    opacity: showText ? 1 : 0,
    transition: "opacity 1s linear",
  };

  const thumbStyle = {
    width: "40px",
    height: "40px",
    opacity: showThumb ? 0.5 : 0,
    marginBottom: "6px",
    animation: showThumb ? "thumb-slide 1s ease-in-out infinite" : "none",
    transition: "opacity 1s linear",
    zIndex: 9999,
  };

  return (
    <div style={wrapperStyle}>
      <img src="/thumb-icon.png" alt="drag thumb" style={thumbStyle} />
      <div style={textStyle}>👈 Slide left or right to navigate frames 👉</div>

      <style>{`
        @keyframes thumb-slide {
          0% { transform: translateX(0); }
          50% { transform: translateX(60px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default ThumbSlide;
