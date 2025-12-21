import { STYLE_PRESETS, getAllPresets } from '../../remotion/stylePresets';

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
      //bam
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
      //zap//
      tempNo: 2,
      style: {
        color: "#FFE305",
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
      //buzz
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
        textTransform: "uppercase",
      },
    },
    {
      //pop
      tempNo: 4,
      style: {
        color: "#FFFFFF",
        textShadow: "2px 2px 40px rgba(0, 0, 0, 0.60)",
        fontFamily: "Montserrat",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "900",
        lineHeight: "normal",
      },
    },
    {
      //ice
      tempNo: 5,
      style: {
        color: "#00FFFF",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Anton",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
        letterSpacing: "0.72px",
      },
    },
    {
      //wave
      tempNo: 6,
      style: {
        color: "#FFFFFF",
        fontFamily: "Playfair Display",
        fontSize: "24px",
        fontStyle: "Italic",

        textShadow:
          "2px 2px 40px rgba(255, 255, 255, 0.60), 2px 2px 40px rgba(255, 255, 255, 0.60), 2px 2px 20px rgba(255, 255, 255, 0.60), 0px 4px 40px rgba(255, 255, 255, 0.60), 2px 2px 40px rgba(255, 255, 255, 0.40), 2px 2px 40px rgba(255, 255, 255, 0.60), -2px -2px 40px rgba(255, 255, 255, 0.60), 2px 2px 20px rgba(255, 255, 255, 0.60",
      },
    },
    {
      //shine
      tempNo: 7,
      style: {
        color: "#FFFFFF",
        textShadow:
          "0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 20px rgba(0, 0, 0, 0.40), 0px 4px 30px rgba(0, 0, 0, 0.40), 0px 7px 20px rgba(0, 0, 0, 0.46)",
        fontFamily: "var(--font-schibsted-grotesk), 'Schibsted Grotesk', sans-serif",
        fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "700",
        lineHeight: "normal",
      },
    },
    {
      //glow
      tempNo: 8,
      style: {
        color: "#FFFFFF",
        leadingTrim: "both",
        textEdge: "cap",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        // webkitTextStrokeWidth: "1px",
        // WebkitTextStrokeColor: "black",
        fontFamily: "Luckiest Guy",
        // fontSize: "24px", // Updated font size
        fontStyle: "normal",
        fontWeight: "500",
        lineHeight: "normal",
        letterSpacing: "0.537px",
      },
    },
    {
      //slime
      tempNo: 9,
      style: {
        fontFamily: "Zilla Slab Highlight",
        // fontSize: "16px",
        fontStyle: "normal",
        fontWeight: 900,
        lineHeight: "normal",
        backgroundColor: "transparent",
        color: "#FFE23B",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        // backgroundImage:
        //   "linear-gradient(92deg, #00ffff 4.8%, #00ff00 40.47%, #ffff00 50.98%, #FF000D 97.54%)",
        // backgroundClip: "text",
        // WebkitBackgroundClip: "text",
        // WebkitTextFillColor: "transparent",
        // color: "transparent",
        // textShadow:
        //   "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
      },
    },
    {
      //buzzy
      tempNo: 10,
      style: {
        color: "#FFE23B",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "var(--font-bangers-google), Bangers, sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "normal",
      },
    },
    {
      //clash
      tempNo: 11,
      style: {
        color: "#ebff05",
        fontFamily: "var(--font-shojumaru), Shojumaru, sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
      },
    },
    {
      //Drag
      tempNo: 12,
      style: {
        color: "#A1FF00",
        textShadow:
          "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
        fontFamily: "Anton",
        fontSize: "22px",
        fontStyle: "Black Italic",
        fontWeight: "400",
        lineHeight: "100%",
        letterSpacing: "0%",
        textTransform: "capitalize",
      },
    },
    // {
    //   //SPICY
    //   tempNo: 13,
    //   style: {
    //     color: "#3BFFAA",
    //     textShadow:
    //       "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60),-2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
    //     fontFamily: "Spicy Rice",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: "400",
    //     lineHeight: "normal",
    //   },
    // },
    {
      // ACROSS
      tempNo: 13,
      style: {
        fontFamily: "Impact, Arial Black, sans-serif",
        fontSize: "24px",
        fontStyle: "normal",
        fontWeight: "900",
        lineHeight: "normal",
        textTransform: "uppercase",


        // Gradient fill for the text (bright cyan like the reference image)
        background: "linear-gradient(180deg, #00FFFF 0%, #00DDFF 50%, #00BBFF 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",

        // Stroke outline
        WebkitTextStrokeWidth: "0.1px",
        WebkitTextStrokeColor: "#003C52",
        
        // Drop shadow behind the text (renders below the gradient) + Neon glow effect
        filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.5)) drop-shadow(0px 0px 0px rgba(0, 255, 255, 0.8)) drop-shadow(0px 0px 0px rgba(0, 200, 255, 0.6))",

      },
    },

    {
      //BEAST
      tempNo: 14,
      style: {
        position: "40%",

        fontSize: 150,
        primaryColor: "#09F827",
        secondaryColor: "#09F827",
        // fontFamily: "Bangers, sans-serif",

        strokeWidth: 0,
        strokeColor: "transparent",

        // === IMPROVED BEAST LOOK ===
        color: "#09F827",
        fontFamily: "Bangers",
        fontWeight: "400",
        fontStyle: "normal",
        lineHeight: "normal",
        textTransform: "uppercase",
        letterSpacing: "0.6px",

        // 🔥 Outer + inner glow + thick outline + depth
      //   textShadow: `
      //   0 0 12px rgba(0, 255, 0, 0.8),
      //   0 0 24px rgba(0, 255, 0, 0.6),
      //   2px 2px 0 #000,
      //   -2px -2px 0 #000,
      //   2px -2px 0 #000,
      //   -2px 2px 0 #000,
      //   4px 6px 12px rgba(0,0,0,0.7)
      // `,

        // Black cartoon stroke (thicker)
        WebkitTextStrokeWidth: "3px",
        WebkitTextStrokeColor: "#000",
      },
    },
    {
      //PORT
      tempNo: 15,
      style: {
        color: "#FFFFFF",
        fontFamily: "Rubik Wet Paint",
        // fontSize: "24px", // Updated font size
      },
    },
    //  {
    //       //tilt
    //       tempNo: 12,
    //       style: {
    //         color: "#FFFFFF",
    //         textShadow:
    //           "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
    //         fontFamily: "Cinzel",
    //         // fontSize: "24px", // Updated font size
    //         fontStyle: "normal",
    //         fontWeight: "700",
    //         lineHeight: "normal",
    //         // backdropFilter: "blur(7px)",
    //       },
    //     },
    // {
    //   //flare
    //   tempNo: 1,
    //   style: {
    //     // color: "#FF8C00", // Bright orange color
    //     // textShadow: "0 0 10px rgba(255, 165, 0, 1), 0 0 20px rgba(255, 165, 0, 1), 0 0 30px rgba(255, 165, 0, 1), 0 0 40px rgba(255, 140, 0, 1)",
    //     // fontFamily: "Montserrat",
    //     // fontStyle: "normal",
    //     // fontWeight: "bold",
    //     // lineHeight: "normal",
    //     // textTransform: "uppercase",
    //     // letterSpacing: "2px",
    //     textShadow:
    //       "2px 2px 40px rgb(255, 69, 0), 2px 2px 40px rgb(255, 215, 0), 2px 2px 20px rgb(255, 69, 0), 0px 4px 40px rgb(255, 69, 0), 2px 2px 40px rgb(255, 69, 0), 2px 2px 40px rgb(255, 69, 0), -2px -2px 40px rgb(255, 69, 0), 2px 2px 20px rgb(255, 69, 0)",
    //     fontFamily: "Montserrat",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 900,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //     background:
    //       "linear-gradient(97deg, rgb(255, 69, 0) 2.18%, rgb(255, 215, 0) 47.8%, rgb(255, 69, 0) 88.67%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //   },
    // },
    // {
    //   //chill
    //   tempNo: 14,
    //   style: {
    //     color: "#00FFFF", // Changed to solid color
    //     textShadow: "0 0 5px #6FF2F2FF, 0 0 10px #ADD8E6,0 0 15px #4FC0E5FF", // Simplified shadow
    //     fontFamily: "Montserrat",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     textTransform: "uppercase",
    //   },
    // },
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

    // {
    //   //Galaxy
    //   tempNo: 15,
    //   style: {
    //     textShadow:
    //       "  -2.694px -2.694px 53.874px rgba(0, 0, 0, 0.60), 2.694px 2.694px 26.937px rgba(0, 0, 0, 0.60)",
    //     fontFamily: "Bangers",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     letterSpacing: "0.24px",
    //     backgroundImage: "linear-gradient(180deg, #00FFA1 12.47%, #0FF 77.94%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //   },
    // },
    // {
    //   //cream
    //   tempNo: 16,
    //   style: {
    //     fontFamily: "'Black Han Sans', sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     backgroundImage: "linear-gradient(180deg, #FF9A9E 0%, #FAD0C4 100%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //   },
    // },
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
    // {
    //   //glow
    //   tempNo: 17,
    //   style: {
    //     textShadow:
    //       "-1px 0px 0px #FFFFFF, 1px -1px 0.279px #FFFFFF, 1px 1px 0px #FFFFFF",
    //     WebkitTextStrokeWidth: "1px",
    //     WebkitTextStrokeColor: "#000000",
    //     fontFamily: "Archivo Black, sans-serif",
    //     fontSize: "24px",
    //     fontStyle: "normal",
    //     fontWeight: 400,
    //     lineHeight: "normal",
    //     letterSpacing: "0.48px",
    //     textTransform: "uppercase",
    //     backgroundImage:
    //       "linear-gradient(105deg, #FF6F00 100%, #FFFF33 100%, #FFFF33 100%, #FF6F00 100%, #FF1493 100%, #14FFD5 100%)",
    //     backgroundClip: "text",
    //     WebkitBackgroundClip: "text",
    //     WebkitTextFillColor: "transparent",
    //     color: "transparent",
    //   },
    // },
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
