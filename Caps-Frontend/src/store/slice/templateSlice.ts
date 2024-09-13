const templateSlice = (set: any, get: any) => ({
  captionColors: [
    { color: "#FFFF00" },
    { color: "#00FF00" },
    { color: "#00FFFF" },
    { color: "#FF00FF" },
    { color: "#800080" },
    { color: "#FFA500" },
    { color: "#0000FF" },
    { color: "#FF0000" },
    { color: "#000000" },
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
        fontFamily: "Montserrat",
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
        fontFamily: "Poppins Black",
        fontSize: "16px",
        fontStyle: "normal",
        fontWeight: 900,
        lineHeight: "normal",
        backgroundColor: "transparent",
        backgroundImage:
          "linear-gradient(92deg, #00ffff 4.8%, #00ff00 40.47%, #ffff00 50.98%, #FF000D 97.54%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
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
    {
      //flare
      tempNo: 13,
      style: {
        textShadow:
          "1px 1px 20px rgba(255, 69, 0, 1),   1px 2px 59.683px rgba(255, 69, 0, 1), 1px 2px 29.83px rgba(255, 215, 0, 1)",
        fontFamily: "Black Han Sans",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        textTransform: "uppercase",
        backgroundColor: "transparent", // If needed, use backgroundColor for a solid color background
        backgroundImage:
          "linear-gradient(97deg, #FF4500 2.18%, #FFD700 47.8%, #FF4500 88.67%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        // color:"linear-gradient(97deg, #FF4500 2.18%, #FFD700 47.8%, #FF4500 88.67%)",
        // color: "#FFE23B",
        // textShadow:
        //   "1px -1px 0px #000, 1px -1px 0px #000, 1px -1px 0px #000, 1px -3px 0px rgba(0, 0, 0, 0.25), -1px 2px 0px #000, -1px 1px 10px rgba(0, 0, 0, 0.25), -1px 1px 0px rgba(0, 0, 0, 0.25), -1px 1px 10px #000",
        // fontFamily: "Bangers",
        // fontSize: "24px", // Updated font size
        // fontStyle: "normal",,
        // fontWeight: "400",
        // lineHeight: "normal",
      },
    },
    {
      //chill
      tempNo: 14,
      style: {
        textShadow:
          "2px 1px 20px rgba(0, 255, 255, 1), 2px 1px 29.83px rgba(173, 216, 230, 1)",
        fontFamily: "Black Han Sans, sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        textTransform: "uppercase",
        backgroundImage:
          "linear-gradient(97deg, #0FF 2.18%, #E0FFFF 47.8%, #ADD8E6 88.67%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
      },
    },
    // {
    //     //vibes
    //   tempNo: 15,
    //   style: {
    //     fontFamily: "'Black Han Sans', sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //     backgroundImage:
    //       "linear-gradient(97deg, rgba(255, 105, 180, 1), rgba(64, 224, 208, 1) 47.8%, rgba(125, 249, 255, 1) 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "text",
    //     // color: "transparent",
    //     display: "inline-flex",
    //     padding: "8px 6px",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     borderRadius: "4px",
    //     backgroundColor: "#000000",
    //     position: "relative",
    //     overflow: "hidden",
    //   },
    // },

    {
      //Galaxy
      tempNo: 15,
      style: {
        textShadow:
          "  -2.694px -2.694px 53.874px rgba(0, 0, 0, 0.60), 2.694px 2.694px 26.937px rgba(0, 0, 0, 0.60)",
        fontFamily: "Bangers",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        letterSpacing: "0.24px",
        backgroundImage: "linear-gradient(180deg, #00FFA1 12.47%, #0FF 77.94%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
      },
    },
    {
      //cream
      tempNo: 16,
      style: {
        fontFamily: "'Black Han Sans', sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        backgroundImage: "linear-gradient(180deg, #FF9A9E 0%, #FAD0C4 100%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      },
    },
    //  {
    //     //vibes
    //   tempNo: 17,
    //   style: {
    //     fontFamily: "'Black Han Sans', sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //     backgroundImage:
    //       "linear-gradient(97deg, rgba(255, 105, 180, 1), rgba(64, 224, 208, 1) 47.8%, rgba(125, 249, 255, 1) 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "text",
    //     // color: "transparent",
    //     display: "inline-flex",
    //     padding: "8px 6px",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     borderRadius: "4px",
    //     backgroundColor: "#000000",
    //     position: "relative",
    //     overflow: "hidden",
    //   },
    // },
    {

      //glow
      tempNo: 17,
      style: {
        textShadow:
          "-1px 0px 0px #FFFFFF, 1px -1px 0.279px #FFFFFF, 1px 1px 0px #FFFFFF",
        WebkitTextStrokeWidth: "1px",
        WebkitTextStrokeColor: "#000000",
        fontFamily: "Archivo Black, sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "normal",
        letterSpacing: "0.48px",
        textTransform: "uppercase",
        backgroundImage:
          "linear-gradient(105deg, #FF6F00 100%, #FFFF33 100%, #FFFF33 100%, #FF6F00 100%, #FF1493 100%, #14FFD5 100%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
      },
    },
    // {
    //   tempNo: 19,
    //   style: {
    //     textShadow:
    //       " 0px 0px 2px rgba(255, 255, 255, 0.60), 0px 0px 20px rgba(255, 255, 255, 0.60)",
    //     fontFamily: "Bangers, sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     letterSpacing: "0.48px",
    //     lineHeight: "normal",
    //     backgroundImage:
    //       "linear-gradient(97deg, #8E2DE2)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color:  "#8E2DE2",
    //   },
    // },
  ],
});
export default templateSlice;
