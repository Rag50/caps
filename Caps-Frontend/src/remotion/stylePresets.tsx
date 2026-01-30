/* ================================================================== */
/* STYLE PRESET TYPES                                                 */
/* ================================================================== */

export type SubtitleStyle = {
  position?: string;

  fontFamily: string;
  fontSize: number;
  fontWeight?: number | string;
  letterSpacing?: string | null;
  textTransform?: "uppercase" | "capitalize" | "none";

  primaryColor?: string;

  gradient?: {
    colors: string[];
    angle?: number;
  } | null;

  outline?: {
    color: string;
    width: number;
  } | null;

  glow?: {
    color: string;
    blur: number;
  }[] | null;

  background?: {
    color: string;
    paddingX: number;
    paddingY: number;
    radius: number;
  } | null;

  backgroundShadow?: {
    color: string;
    offsetX: number;
    offsetY: number;
  } | null;

  animation?: {
    type: "none" | "pop" | "fade" | "slide";
    duration: number;
    fromScale?: number; // used only for pop
    toScale?: number; // used only for pop
  } | null;

  dropShadow?: {
    color: string;
    offsetX: number;
    offsetY: number;
    blur: number;
  } | null;

  boxShadow?: {
    color: string;
    offsetX: number;
    offsetY: number;
  } | null;
};

const DEFAULT_SUBTITLE_STYLE: SubtitleStyle = {
  position: "65%",
  fontFamily: "Inter",
  fontSize: 80,
  fontWeight: 700,
  letterSpacing: null,
  textTransform: "none",
  primaryColor: undefined,
  gradient: null,
  outline: null,
  glow: null,
  background: null,
  backgroundShadow: null,
  animation: null,
  dropShadow: null,
  boxShadow: null,
};

/* ================================================================== */
/* PRESET KEYS                                                        */
/* ================================================================== */

export type StylePreset =
  | "base"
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
  | "frost"
  | "good"
  | "beast"
  | "cyber"
  | "dhurandar"
  | "across";

/* ================================================================== */
/* PRESETS                                                            */
/* ================================================================== */

export const STYLE_PRESETS: Record<StylePreset, SubtitleStyle> = {
  /* -------------------------------------------------- */
  base: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "65%",
    fontFamily: "Inter",
    fontSize: 80,
    fontWeight: 700,
    primaryColor: "#ffffff",
    textTransform: "uppercase",
  },


  /* -------------------------------------------------- */
  "gradient-rainbow": {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Inter",
    fontSize: 80,
    fontWeight: 900,
    gradient: {
      colors: ["#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff"],
      angle: 90,
    },
    outline: { color: "#000", width: 5 },
    animation: {
      type: "pop", // "pop" | "fade" | "slide"
      duration: 10,
    },
  },

  /* -------------------------------------------------- */
  bam: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Rubik One",
    fontSize: 64,
    primaryColor: "#ffffff",
    glow: [{ color: "#000", blur: 20 }],
  },

  zap: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Montserrat",
    fontSize: 100,
    fontWeight: 900,
    primaryColor: "#FFE305",
    glow: [{ color: "#000", blur: 30 }],
  },

  buzz: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Rubik Glitch",
    fontSize: 80,
    primaryColor: "#FF00FF",
    letterSpacing: "0.8",
  },

  pop: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Montserrat",
    fontSize: 64,
    fontWeight: 900,
    primaryColor: "#ffffff",
  },

  ice: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Anton",
    fontSize: 80,
    primaryColor: "#00FFFF",
    glow: [{ color: "#000000ff", blur: 20}],
  },

  wave: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Playfair Display",
    fontSize: 64,
    primaryColor: "#ffffff",
  },

  shine: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Playfair Display",
    fontSize: 80,
    primaryColor: "#ffffff",
    glow: [{ color: "#ffffff", blur: 20 }],
  },

  glow: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Luckiest Guy",
    fontSize: 80,
    primaryColor: "#ffffff",
    outline: {
    color: "rgba(0, 0, 0, 1)",
    width: 20,
  },
    glow: [{ color: "#55c755ff", blur: 20}],
  },

  slime: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Zilla Slab Highlight",
    fontSize: 72,
    primaryColor: "#FFE23B",
  },

  buzzy: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Bangers",
    fontSize: 100,
    primaryColor: "#FFE23B",
  },

  clash: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "bottom",
    fontFamily: "Shojumaru",
    fontSize: 100,
    primaryColor: "#EBFF05",
  },

  drag: {
    ...DEFAULT_SUBTITLE_STYLE,
    position: "60%",
    fontFamily: "Anton",
    fontSize: 80,
    primaryColor: "#A1FF00",
    textTransform: "capitalize",

    backgroundShadow: {
    color: "rgba(0, 0, 0, 1)",
    offsetX: -8,   // SVG needs larger offsets than CSS to match look
    offsetY: 10,  // tweak until matched perfectly on video
  },
  },

  /* -------------------------------------------------- */
  blast: {
  ...DEFAULT_SUBTITLE_STYLE,
  fontFamily: "Black Han Sans",
  fontWeight: 400,
  fontSize: 80,
  textTransform: "uppercase",
  letterSpacing: "0px",
  primaryColor: "#FF4500",

  gradient: {
    angle: 90,
    colors: [
      "rgba(255, 69, 0, 1)",   // orange-red
      "rgba(255, 215, 0, 1)", // bright yellow
      "rgba(255, 69, 0, 1)"   // orange-red
    ],
  },

  glow: [
    {
      color: "rgba(255, 99, 71, 1)", // tomato color
      blur: 10,
    },
  ],

  outline: {
    color: "rgba(0,0,0,0)", // no visible stroke
    width: 0,
  },

  dropShadow: {
    offsetX: 0,
    offsetY: 4,
    blur: 15,
    color: "rgba(255, 99, 71, 1)",
  },

  background: null, // no box
},

  frost: {
  ...DEFAULT_SUBTITLE_STYLE,
  position: "60%",
  fontFamily: "Black Han Sans",
  fontSize: 80,
  fontWeight: 400,
  textTransform: "uppercase",

  gradient: {
    colors: [
      "rgba(0, 255, 255, 1)",
      "rgba(224, 255, 255, 1)",
      "rgba(173, 216, 230, 1)"
    ],
    angle: 90
  },

  glow: [
    {
      color: "rgba(135, 206, 235, 1)",
      blur: 12
    }
  ]
},

  good: {
  ...DEFAULT_SUBTITLE_STYLE,
  position: "60%",
  fontFamily: "Inter",
  fontSize: 80,
  fontWeight: 900,
  textTransform: "uppercase",

  // TEXT COLOR
  primaryColor: "#FFFB00",

  // MAIN PINK BOX
  background: {
    color: "#FC5BC1",    // pink rectangle
    paddingX: 0.8,       // slightly thicker for rounded look
    paddingY: 0.45,
    radius: 0.35         // bigger rounding for soft shape
  },

  // WHITE OFFSET BOX BEHIND IT
  boxShadow: {
    color: "#FFFFFF",
    offsetX: -25,   // ← bigger offset for correct chunky drop behind
    offsetY: 35
  }
},
  
beast: {
  ...DEFAULT_SUBTITLE_STYLE,
  fontFamily: "Bangers",
  fontWeight: 400,
  fontSize: 140,
  textTransform: "uppercase",
  letterSpacing: "0.6px",

  primaryColor: "rgba(9, 248, 39, 1)", // neon green

  gradient: null,

  outline: {
    color: "rgba(0, 0, 0, 1)",  // pure black
    width: 10,                  // matches text-shadow 1px 1px 0px
  },

  glow: null,

  dropShadow: {
    offsetX: 9,
    offsetY: 1,
    blur: 0,                   // text-shadow has NO blur
    color: "rgba(0, 0, 0, 1)",
  },

  background: null,
},

  cyber: {
  ...DEFAULT_SUBTITLE_STYLE,
  position: "60%",
  fontFamily: "Shrikhand",
  fontSize: 80,
  fontWeight: 400,

  letterSpacing: "1.44px",

  // Pink → Light Pink → Pink
  gradient: {
    colors: [
      "rgba(255, 55, 183, 1)",
      "rgba(255, 187, 230, 1)",
      "rgba(255, 55, 183, 1)",
    ],
    angle: 90,
  },

  // Dark magenta outline (from Border Color)
  outline: {
    color: "rgba(123, 22, 87, 1)",
    width: 14,
  },

  // White solid shadow (your text-shadow: 2px 2px white)
  backgroundShadow: {
    color: "rgba(255, 255, 255, 1)",
    offsetX: 8,   // SVG needs larger offsets than CSS to match look
    offsetY: 12,  // tweak until matched perfectly on video
  },

  glow: [], // disable blur-glow, not needed for this style
},

  dhurandar: {
  ...DEFAULT_SUBTITLE_STYLE,
  position: "center",
  fontFamily: "Cinzel",
  fontSize: 80,            // You can adjust for your scale
  fontWeight: 700,
  gradient: {
    colors: [
      "rgba(90, 62, 46, 1)", 
      "rgba(200, 194, 184, 1)",
      "rgba(231, 169, 118, 1)",
      "rgba(138, 74, 42, 1)"
    ],
    angle: 90
  },
  dropShadow: {
    color: "rgba(0,0,0,0.20)",
    offsetX: 0,
    offsetY: 2,
    blur: 3
  }
},

  across: {
  ...DEFAULT_SUBTITLE_STYLE,
  position: "60%",
  fontFamily: "Futura LT Pro",
  fontSize: 80,
  fontWeight: 800,
  textTransform: "uppercase",

  // Cyan → Light cyan → Cyan gradient
  gradient: {
    colors: [
      "rgba(0, 254, 255, 1)",      // bright cyan
      "rgba(123, 254, 255, 1)",    // soft middle cyan
      "rgba(0, 254, 255, 1)",      // bright cyan again
    ],
    angle: 90,
  },

  // the dark blue stroke
  outline: {
    color: "rgba(0, 60, 82, 1)",   // deep teal/blue
    width: 16,
  },

  dropShadow: {
    color: "rgba(0,60,82,1)",
    offsetX: 1,   // ← exact
    offsetY: 4,   // ← exact
    blur: 4,      // ← exact
  },
},
};
