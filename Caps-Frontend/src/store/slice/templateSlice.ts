const templateSlice = (set: any, get: any) => ({
  captionColors: [
    { color: "#f44336" },
    { color: "#e91e62" },
    { color: "#9b27b0" },
    { color: "#683ab7" },
    { color: "#3f51b5" },
    { color: "#2194f3" },
    { color: "#03A9F4" },
    { color: "#00BCD4" },
    { color: "#009688" },
    { color: "#4CAF50" },
    { color: "#8BC34A" },
    { color: "#FFEB3B" },
    { color: "#FFC107" },
    { color: "#FF9800" },
    { color: "#FF5722" },
    { color: "#795548" },
    { color: "#9E9E9E" },
    { color: "#607D8B" },
  ],
  captionStyles: [
    {
      tempNo: 1,
      style: {
        color: "#FFFFFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Rubik One",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
      },
    },
    {
      tempNo: 2,
      style: {
        color: "#FFE305",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Black Han Sans",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
      },
    },
    {
      tempNo: 3,
      style: {
        color: "#FF00FF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Rubik Glitch",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
    {
      tempNo: 4,
      style: {
        color: "#FFFFFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "inflate-ptx-font",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "900",
        lineHeight: "normal",
      },
    },
    {
      tempNo: 5,
      style: {
        color: "#00FFFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Anton",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
    {
      tempNo: 6,
      style: {
        color: "#FFFFFF",
        fontFamily: "Work Sans",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: "500",
        lineHeight: "normal",
        display: "inline-flex",
        padding: "30px 30px",
        justifyContent: "center",
        alignItems: "center",

        borderRadius: "4px",
        background: "rgba(0, 0, 0, 0.30)",
        backdropFilter: "blur(26px)",
      },
    },
    {
      tempNo: 7,
      style: {
        color: "#FFFFFF",
        textShadow:
          "0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 20px rgba(0, 0, 0, 0.40), 0px 4px 30px rgba(0, 0, 0, 0.40), 0px 7px 20px rgba(0, 0, 0, 0.46)",
        fontFamily: "Zilla Slab Highlight",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "700",
        lineHeight: "normal",
      },
    },
    {
      tempNo: 8,
      style: {
        color: "#FFFFFF",
        leadingTrim: "both",
        textEdge: "cap",
        textShadow:
          "2.984px 2.984px 20px rgba(141, 255, 150, 0.70), 2.984px 2.984px 20px rgba(141, 255, 150, 0.70), 2.984px 2.984px 29.841px rgba(141, 255, 150, 0.70), 0px 5.968px 20px rgba(141, 255, 150, 0.70), 2.984px 2.984px 20px rgba(141, 255, 150, 0.40), 2.984px 2.984px 59.683px rgba(141, 255, 150, 0.70), -2.984px -2.984px 20px rgba(141, 255, 150, 0.70), 2.984px 2.984px 29.83px rgba(141, 255, 150, 0.40)",
        webkitTextStrokeWidth: "2px",
        webkitTextStrokeColor: "#000000",
        fontFamily: "Luckiest Guy",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
        letterSpacing: "0.537px",
      },
    },
    {
      tempNo: 9,
      style: {
        color: "#FFFFFF",
        textShadow:
          "5px 5px 10px rgba(0, 0, 0, 0.25), 3px 4px 6.9px rgba(0, 0, 0, 0.25), 0.8px 0.8px 0px #000, 0.1px 0.1px 0px #000, 0.2px 0.2px 0px #000, 0.4px 0.4px 0px #000",
        fontFamily: "Poppins Black",
        fontSize: "16px",
        fontStyle: "normal",
        fontWeight: "900",
        lineHeight: "normal",
        background:
          "linear-gradient(92deg, #00ffff 4.8%, #00ff00 40.47%, #ffff00 50.98%, #FF000D 97.54%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      },
    },
    {
      tempNo: 10,
      style: {
        color: "#FFE23B",
        textShadow:
          "1px -1px 0px #000, 1px -1px 0px #000, 1px -1px 0px #000, 1px -3px 0px rgba(0, 0, 0, 0.25), -1px 2px 0px #000, -1px 1px 10px rgba(0, 0, 0, 0.25), -1px 1px 0px rgba(0, 0, 0, 0.25), -1px 1px 10px #000",
        fontFamily: "Bangers",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
      },
    },
    {
      tempNo: 11,
      style: {
        display: "inline-flex",
        padding: "10px 18px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        color: "#EBFF05",
        fontFamily: "Varela",
        fontSize: "37.415px",
        fontStyle: "normal",
        fontWeight: "500",
        lineHeight: "normal",
        borderRadius: "10px",
        background: "rgba(0, 0, 0, 0.30)",
        backdropFilter: "blur(26px)",
      },
    },

    {
      tempNo: 12,
      style: {
        color: "#FFFFFF",
        textShadow:
          "0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 20px rgba(0, 0, 0, 0.40), 0px 4px 30px rgba(0, 0, 0, 0.40), 0px 7px 20px rgba(0, 0, 0, 0.46)",
        fontFamily: "Cinzel",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "700",
        lineHeight: "normal",
        backdropFilter: "blur(7px)",
      },
    },
    // {
    //   tempNo: 13,
    //   style: {
    //      textShadow:
    //       "-1px -1px var(--sds-size-depth-200) rgba(255, 99, 71, 0.60), 0px 8px 20px rgba(255, 189, 1, 0.20), 0px 4px 15px #FF6347",
    //     fontFamily: "Black Han Sans, sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //     background:
    //       "linear-gradient(97deg, #FF4500 2.18%, #FFD700 47.8%, #FF4500 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //   },
    // },
    // {
    //   tempNo: 14,
    //   style: {
    //     textShadow:
    //       "-1px -1px var(--sds-size-depth-200) rgba(135, 206, 235, 0.60), 0px 8px 20px rgba(135, 206, 235, 0.20), 0px 4px 15px #87CEEB",
    //     fontFamily: "Black Han Sans, sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //     background:
    //       "linear-gradient(97deg, #0FF 2.18%, #E0FFFF 47.8%, #ADD8E6 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //   },
    // },
    // {
    //   tempNo: 15,
    //   style: {
    //     textShadow:
    //       "0px 4px 40px rgba(125, 249, 255, 0.70), 1px 1px var(--sds-size-depth-200) rgba(255, 105, 180, 0.80)",
    //     fontFamily: "'Black Han Sans', sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     // background:
    //     //   "linear-gradient(97deg, #FF69B4 2.18%, #40E0D0 47.8%, #7DF9FF 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //     display: "inline-flex",
    //     padding: "8px 6px",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     borderRadius: "4px",
    //     background: "#000000",
    //   },
    // },
    // {
    //   tempNo: 16,
    //   style: {
    //     textShadow:
    //       "  -2.694px -2.694px 53.874px rgba(0, 0, 0, 0.60), 2.694px 2.694px 26.937px rgba(0, 0, 0, 0.60)",
    //     fontFamily: "Bangers",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     letterSpacing: "0.24px",
    //     background: "linear-gradient(180deg, #00FFA1 12.47%, #0FF 77.94%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //     // display: "inline-flex",
    //     // padding: "8px 6px",
    //     // justifyContent: "center",
    //     // alignItems: "center",
    //     // borderRadius: "4px",
    //   },
    // },
    // {
    //   tempNo: 17,
    //   style: {
    //     fontFamily: "'Black Han Sans', sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     background: "linear-gradient(180deg, #FF9A9E 0%, #FAD0C4 100%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //   },
    // },
  ],
});
export default templateSlice;
