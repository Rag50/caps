const templateSlice = (set: any, get: any) => ({
  captionColors: [
    { color: "#ffffff" },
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
    { color: "#000000" },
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
        color: "#2BFF05",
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
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "500",
        lineHeight: "normal",
        display: "inline-flex",
        padding: "14px 20px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        borderRadius: "10px",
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
        fontFamily: "Sitara",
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
        webkitTextStrokeWidth: "1.5px",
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
          "linear-gradient(92deg, #0FF 4.8%, #0F0 40.47%, #FF0 50.98%, #FF000D 97.54%)",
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
        fontFamily: "Montserrat",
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
  ],
});
export default templateSlice;
