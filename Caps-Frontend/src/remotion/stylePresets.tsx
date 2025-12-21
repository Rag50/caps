/* ================================================================== */
/* STYLE PRESET TYPES                                                 */
/* ================================================================== */

export type SubtitleStyle = {
  position?: string;

  fontFamily: string;
  fontSize: number;
  fontWeight?: number | string;
  letterSpacing?: string;
  textTransform?: "uppercase" | "capitalize" | "none";

  primaryColor?: string;

  gradient?: {
    colors: string[];
    angle?: number;
  };

  outline?: {
    color: string;
    width: number;
  };

  glow?: {
    color: string;
    blur: number;
  }[];

  background?: {
    color: string;
    paddingX: number;
    paddingY: number;
    radius: number;
  };

  backgroundShadow?: {
    color: string;
    offsetX: number;
    offsetY: number;
  };

  animation?: {
  type: "none" | "pop" | "fade" | "slide";
  duration: number;
  fromScale?: number; // used only for pop
  toScale?: number;   // used only for pop
};
};

/* ================================================================== */
/* PRESET KEYS                                                        */
/* ================================================================== */

export type StylePreset =
  | "base"
  | "viral-yellow"
  | "gaming-green"
  | "corporate-blue"
  | "hot-pink"
  | "fire-orange"
  | "neon-purple"
  | "minimal-white"
  | "bold-black"
  | "gradient-rainbow"
  | "bam"
  | "zap"
  | "buzz"
  | "pop"
  | "ice"
  | "wave"
  | "shine"
  | "glow"
  | "slime"
  | "buzzy"
  | "clash"
  | "drag"
  | "blast"
  | "blast-gradient"
  | "blast-gradient-ultra"
  | "blast-gradient-neon"
  | "blast-gradient-heavy"
  | "frost"
  | "good"
  | "beast"
  | "cyber"
  | "dhurandar";

/* ================================================================== */
/* PRESETS                                                            */
/* ================================================================== */

export const STYLE_PRESETS: Record<StylePreset, SubtitleStyle> = {
  /* -------------------------------------------------- */
  base: {
    position: "65%",
    fontFamily: "Inter",
    fontSize: 80,
    fontWeight: 700,
    primaryColor: "#ffffff",
    textTransform: "uppercase",
    animation: {
    type: "pop", // "pop" | "fade" | "slide"
    duration: 10,
  }
  },

  /* -------------------------------------------------- */
  "viral-yellow": {
    position: "center",
    fontFamily: "Montserrat",
    fontSize: 72,
    fontWeight: 900,
    primaryColor: "#FFFF00",
    outline: { color: "#000", width: 4 },
  },

  "gaming-green": {
    position: "center",
    fontFamily: "Oswald",
    fontSize: 80,
    fontWeight: 700,
    primaryColor: "#00FF00",
    outline: { color: "#000", width: 5 },
  },

  "corporate-blue": {
    position: "bottom",
    fontFamily: "Heebo",
    fontSize: 64,
    fontWeight: 700,
    primaryColor: "#00BFFF",
    background: {
      color: "rgba(0,0,0,0.6)",
      paddingX: 0.6,
      paddingY: 0.4,
      radius: 0.4,
    },
  },

  "hot-pink": {
    position: "center",
    fontFamily: "Montserrat",
    fontSize: 76,
    fontWeight: 900,
    primaryColor: "#FF1493",
    outline: { color: "#000", width: 4 },
  },

  "fire-orange": {
    position: "center",
    fontFamily: "Oswald",
    fontSize: 78,
    fontWeight: 700,
    primaryColor: "#FF4500",
    outline: { color: "#000", width: 5 },
  },

  "neon-purple": {
    position: "center",
    fontFamily: "Montserrat",
    fontSize: 74,
    fontWeight: 900,
    primaryColor: "#9D00FF",
    outline: { color: "#000", width: 4 },
  },

  "minimal-white": {
    position: "bottom",
    fontFamily: "Heebo",
    fontSize: 60,
    fontWeight: 700,
    primaryColor: "#ffffff",
    background: {
      color: "rgba(0,0,0,0.8)",
      paddingX: 0.6,
      paddingY: 0.4,
      radius: 0.3,
    },
  },

  "bold-black": {
    position: "center",
    fontFamily: "Oswald",
    fontSize: 70,
    fontWeight: 700,
    primaryColor: "#000000",
    background: {
      color: "rgba(255,255,255,0.9)",
      paddingX: 0.6,
      paddingY: 0.4,
      radius: 0.3,
    },
  },

  /* -------------------------------------------------- */
  "gradient-rainbow": {
    position: "center",
    fontFamily: "Montserrat",
    fontSize: 82,
    fontWeight: 900,
    gradient: {
      colors: ["#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff"],
      angle: 90,
    },
    outline: { color: "#000", width: 5 },
  },

  /* -------------------------------------------------- */
  bam: {
    position: "bottom",
    fontFamily: "Rubik Mono One",
    fontSize: 64,
    primaryColor: "#ffffff",
    glow: [{ color: "#000", blur: 20 }],
  },

  zap: {
    position: "bottom",
    fontFamily: "Montserrat",
    fontSize: 100,
    fontWeight: 900,
    primaryColor: "#FFE305",
    glow: [{ color: "#000", blur: 30 }],
  },

  buzz: {
    position: "bottom",
    fontFamily: "Rubik Glitch",
    fontSize: 72,
    primaryColor: "#FF00FF",
    letterSpacing: "0.08em",
  },

  pop: {
    position: "bottom",
    fontFamily: "Montserrat",
    fontSize: 64,
    fontWeight: 900,
    primaryColor: "#ffffff",
  },

  ice: {
    position: "80%",
    fontFamily: "Anton",
    fontSize: 100,
    primaryColor: "#00FFFF",
    glow: [{ color: "#00ffff", blur: 30 }],
  },

  wave: {
    position: "bottom",
    fontFamily: "Playfair Display",
    fontSize: 64,
    primaryColor: "#ffffff",
  },

  shine: {
    position: "40%",
    fontFamily: "Schibsted Grotesk",
    fontSize: 100,
    primaryColor: "#ffffff",
    glow: [{ color: "#ffffff", blur: 25 }],
  },

  glow: {
    position: "bottom",
    fontFamily: "Luckiest Guy",
    fontSize: 72,
    primaryColor: "#ffffff",
    glow: [{ color: "#ffffff", blur: 40 }],
  },

  slime: {
    position: "bottom",
    fontFamily: "Zilla Slab Highlight",
    fontSize: 72,
    primaryColor: "#FFE23B",
  },

  buzzy: {
    position: "bottom",
    fontFamily: "Bangers",
    fontSize: 100,
    primaryColor: "#FFE23B",
  },

  clash: {
    position: "bottom",
    fontFamily: "Shojumaru",
    fontSize: 100,
    primaryColor: "#EBFF05",
  },

  drag: {
    position: "bottom",
    fontFamily: "Anton",
    fontSize: 100,
    primaryColor: "#A1FF00",
    textTransform: "capitalize",
  },

  /* -------------------------------------------------- */
  blast: {
    position: "50%",
    fontFamily: "Black Han Sans",
    fontSize: 100,
    gradient: {
      colors: ["#FF4500", "#FFD700", "#FF4500"],
      angle: 90,
    },
    glow: [{ color: "#FF4500", blur: 40 }],
  },

  "blast-gradient": {
    position: "center",
    fontFamily: "Black Han Sans",
    fontSize: 80,
    gradient: {
      colors: ["#FF4500", "#FFD700", "#FF4500"],
      angle: 97,
    },
  },

  "blast-gradient-ultra": {
    position: "center",
    fontFamily: "Black Han Sans",
    fontSize: 85,
    gradient: {
      colors: ["#FF3300", "#FFD700", "#FF3300"],
      angle: 90,
    },
    outline: { color: "#000", width: 8 },
  },

  "blast-gradient-neon": {
    position: "center",
    fontFamily: "Black Han Sans",
    fontSize: 82,
    gradient: {
      colors: ["#FF0080", "#FFD700", "#FF0080"],
      angle: 45,
    },
    glow: [{ color: "#FF0080", blur: 30 }],
  },

  "blast-gradient-heavy": {
    position: "center",
    fontFamily: "Black Han Sans",
    fontSize: 88,
    gradient: {
      colors: ["#FF4500", "#FFD700", "#FF4500"],
      angle: 135,
    },
    outline: { color: "#111", width: 10 },
    glow: [{ color: "#FF4500", blur: 50 }],
  },

  frost: {
    position: "80%",
    fontFamily: "Black Han Sans",
    fontSize: 85,
    fontWeight: 400, // REQUIRED
    gradient: {
      colors: ["#00ffff", "#e0ffff", "#add8e6"],
      angle: 97,
    },
  },

  good: {
    position: "60%",
    fontFamily: "Inter",
    fontSize: 100,
    fontWeight: 900,
    background: {
      color: "#FC5BC1",
      paddingX: 0.6,
      paddingY: 0.4,
      radius: 0.25,
    },
    backgroundShadow: {
      color: "#fff",
      offsetX: -0.2,
      offsetY: 0.2,
    },
  },

  beast: {
    position: "40%",
    fontFamily: "Bangers",
    fontSize: 150,
    primaryColor: "#09F827",
    outline: { color: "#000", width: 3 },
    animation: {
    type: "fade", // "pop" | "fade" | "slide"
    duration: 10,
  }
  },

  cyber: {
    position: "60%",
    fontFamily: "Rubik Wet Paint",
    fontSize: 140,
    primaryColor: "#FF37B7",
  },

  dhurandar: {
    position: "45%",
    fontFamily: "Cinzel",
    fontSize: 110,
    gradient: {
      colors: ["#2C1A10", "#D9B08C", "#2C1A10"],
      angle: 180,
    },
    glow: [{ color: "rgba(0,0,0,0.8)", blur: 40 }],
    letterSpacing: "0.06em",
  },
};
