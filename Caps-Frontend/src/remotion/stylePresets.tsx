import React from 'react'; // ✅ Ensure this is imported

// Subtitle style presets for different viral video styles

export interface SubtitleStyle {
  // Core placement
  position?: string;

  // Colors
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;

  // Typography
  fontSize?: number | string;
  fontFamily?: string;
  fontStyle?: string;
  fontWeight?: string | number;
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textTransform?: string;
  textDecoration?: string;

  // Shadows & FX
  textShadow?: string;
  strokeColor?: string;
  strokeWidth?: number;

  // Safari-specific props
  leadingTrim?: string;
  textEdge?: string;

  // Gradient text support
  gradient?: {
    colors: string[];
    angle?: number;
  };

  // Outer Glow Layers
  glow?: {
    color: string;
    blur: number;
    spread?: number;
  }[];

  // Outline (solid or layered)
  outline?: {
    color: string;
    width: number;
    style?: 'solid' | 'layered';
  };

  // Drop Shadow
  dropShadow?: {
    offsetX: number;
    offsetY: number;
    blur: number;
    color: string;
  };

  // Inner shadow
  innerShadow?: {
    color: string;
    blur: number;
  };

  // Advanced (for gradient text hacks)
  backgroundClip?: string;
  WebkitBackgroundClip?: string;
  WebkitTextFillColor?: string;

  // ✅ NEW: Support for Raw CSS (React Objects)
  css?: React.CSSProperties;
}

export type StylePreset =
  | 'viral-yellow'
  | 'gaming-green'
  | 'corporate-blue'
  | 'hot-pink'
  | 'fire-orange'
  | 'neon-purple'
  | 'minimal-white'
  | 'bold-black'
  | 'gradient-rainbow'
  | 'blast-gradient'
  | 'blast-gradient-ultra'
  | 'blast-gradient-neon'
  | 'bam'
  | 'zap'
  | 'buzz'
  | 'pop'
  | 'shine'
  | 'slime'
  | 'buzzy'
  | 'clash'
  | 'ice'
  | 'wave'
  | 'glow'
  | 'drag'
  | 'blast-gradient-heavy'
  | 'across'
  | 'frost'
  | 'blast'
  | 'good'
  | 'beast'
  | 'cyber'
  | 'dhurandar'
  ;

export const STYLE_PRESETS: Record<StylePreset, SubtitleStyle> = {
  'viral-yellow': {
    position: 'center',
    primaryColor: '#FFFF00',
    secondaryColor: '#FFFFFF',
    fontSize: 72,
    fontFamily: 'Montserrat, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 4,
  },

  'bam': {
    position: "bottom",
    primaryColor: "#FFFFFF",
    secondaryColor: "#FFFFFF",
    fontFamily: "Rubik One",
    fontSize: 24,
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "normal",
    textShadow:
      "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
  },

  'zap': {
    position: "bottom",
    primaryColor: "#FFE305",
    secondaryColor: "#FFE305",
    fontFamily: "Montserrat",
    fontSize: 100,
    fontStyle: "normal",
    fontWeight: 900,
    lineHeight: "normal",
    textShadow:
      "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
  },

  'buzz': {
    position: "bottom",
    primaryColor: "#FF00FF",
    secondaryColor: "#FF00FF",
    fontFamily: "Rubik Glitch",
    fontSize: 24,
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "0.72px",
    textTransform: "uppercase",
    textShadow:
      "2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60), 0px 4px 40px rgba(0, 0, 0, 0.60), 2px 2px 40px rgba(0, 0, 0, 0.40), 2px 2px 40px rgba(0, 0, 0, 0.60), -2px -2px 40px rgba(0, 0, 0, 0.60), 2px 2px 20px rgba(0, 0, 0, 0.60)",
  },

  'pop': {
    position: "bottom",
    primaryColor: "#FFFFFF",
    secondaryColor: "#FFFFFF",
    fontFamily: "Montserrat",
    fontSize: 24,
    fontWeight: 900,
    textShadow: "2px 2px 40px rgba(0, 0, 0, 0.60)",
  },

  'ice': {
    position: "80%",
    primaryColor: "#00FFFF",
    secondaryColor: "#00FFFF",
    fontFamily: "Anton",
    fontSize: 100,
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "0.72px",
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'wave': {
    position: "bottom",
    primaryColor: "#FFFFFF",
    secondaryColor: "#FFFFFF",
    fontFamily: "Playfair Display",
    fontSize: 24,
    fontStyle: "italic",
    textShadow:
      "2px 2px 40px rgba(255,255,255,0.60), 2px 2px 40px rgba(255,255,255,0.60), 2px 2px 20px rgba(255,255,255,0.60), 0px 4px 40px rgba(255,255,255,0.60), 2px 2px 40px rgba(255,255,255,0.40), 2px 2px 40px rgba(255,255,255,0.60), -2px -2px 40px rgba(255,255,255,0.60), 2px 2px 20px rgba(255,255,255,0.60)",
  },

  'shine': {
    position: "80%",
    primaryColor: "#FFFFFF",
    secondaryColor: "#FFFFFF",
    fontFamily: "Schibsted Grotesk",
    fontSize: 100,
    fontWeight: 700,
    textShadow:
      "0px 4px 4px rgba(0,0,0,0.25), 0px 4px 4px rgba(0,0,0,0.25), 0px 4px 4px rgba(0,0,0,0.25), 0px 4px 20px rgba(0,0,0,0.40), 0px 4px 30px rgba(0,0,0,0.40), 0px 7px 20px rgba(0,0,0,0.46)",
  },

  'glow': {
    position: "bottom",
    primaryColor: "#FFFFFF",
    secondaryColor: "#FFFFFF",
    fontFamily: "Luckiest Guy",
    fontWeight: 500,
    letterSpacing: "0.537px",
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'slime': {
    position: "bottom",
    primaryColor: "#FFE23B",
    secondaryColor: "#FFE23B",
    fontFamily: "Zilla Slab Highlight",
    fontWeight: 900,
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'buzzy': {
    position: "bottom",
    primaryColor: "#FFE23B",
    secondaryColor: "#FFE23B",
    fontFamily: "Bangers",
    fontSize: 100,
    fontWeight: 400,
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'clash': {
    position: "bottom",
    primaryColor: "#EBFF05",
    secondaryColor: "#EBFF05",
    fontFamily: "Shojumaru",
    fontSize: 100,
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'drag': {
    position: "bottom",
    primaryColor: "#A1FF00",
    secondaryColor: "#A1FF00",
    fontFamily: "Anton",
    fontSize: 100,
    fontStyle: "italic",
    fontWeight: 400,
    textTransform: "capitalize",
    lineHeight: "100%",
    letterSpacing: "0%",
    textShadow:
      "2px 2px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60), 0px 4px 40px rgba(0,0,0,0.60), 2px 2px 40px rgba(0,0,0,0.40), 2px 2px 40px rgba(0,0,0,0.60), -2px -2px 40px rgba(0,0,0,0.60), 2px 2px 20px rgba(0,0,0,0.60)",
  },

  'gaming-green': {
    position: 'center',
    primaryColor: '#00FF00',
    secondaryColor: '#FFFFFF',
    fontSize: 80,
    fontFamily: 'Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 5,
  },

  'corporate-blue': {
    position: 'bottom',
    primaryColor: '#00BFFF',
    secondaryColor: '#FFFFFF',
    fontSize: 64,
    fontFamily: 'Helvetica Neue, Arial, sans-serif',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    strokeColor: '#000000',
    strokeWidth: 3,
  },

  'hot-pink': {
    position: 'center',
    primaryColor: '#FF1493',
    secondaryColor: '#FFFFFF',
    fontSize: 76,
    fontFamily: 'Montserrat, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 4,
  },

  'fire-orange': {
    position: 'center',
    primaryColor: '#FF4500',
    secondaryColor: '#FFFFFF',
    fontSize: 78,
    fontFamily: 'Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 5,
  },

  'neon-purple': {
    position: 'center',
    primaryColor: '#9D00FF',
    secondaryColor: '#E0E0E0',
    fontSize: 74,
    fontFamily: 'Montserrat, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 4,
  },

  'minimal-white': {
    position: 'bottom',
    primaryColor: '#FFFFFF',
    secondaryColor: '#CCCCCC',
    fontSize: 60,
    fontFamily: 'Helvetica Neue, Arial, sans-serif',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    strokeColor: '#000000',
    strokeWidth: 2,
  },

  'bold-black': {
    position: 'center',
    primaryColor: '#000000',
    secondaryColor: '#666666',
    fontSize: 70,
    fontFamily: 'Impact, Arial Black, sans-serif',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    strokeColor: '#FFFFFF',
    strokeWidth: 3,
  },

  'gradient-rainbow': {
    position: 'center',
    primaryColor: '#FF00FF',
    secondaryColor: '#00FFFF',
    fontSize: 82,
    fontFamily: 'Montserrat, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: '#000000',
    strokeWidth: 5,
  },

  'blast-gradient': {
    position: 'center',
    primaryColor: '#FFA500',
    secondaryColor: '#FFFFFF',
    fontSize: 80,
    fontFamily: 'Black Han Sans, Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: 'transparent',
    strokeWidth: 0,
    gradient: {
      colors: ['#FF4500', '#FFD700', '#FF4500'],
      angle: 97.27,
    },
    glow: [
      {
        color: 'rgba(255, 99, 71, 0.6)',
        blur: 8,
        spread: 0,
      },
      {
        color: 'rgba(255, 189, 1, 0.2)',
        blur: 20,
        spread: 4,
      },
      {
        color: '#FF6347',
        blur: 40,
        spread: 16,
      },
    ],
  },

  'blast-gradient-ultra': {
    position: 'center',
    primaryColor: '#FFA500',
    secondaryColor: '#FFFFFF',
    fontSize: 85,
    fontFamily: 'Black Han Sans, Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: 'transparent',
    strokeWidth: 0,
    gradient: {
      colors: ['#FF3300', '#FFD700', '#FF6600', '#FFD700', '#FF3300'],
      angle: 90,
    },
    outline: {
      color: '#000000',
      width: 8,
      style: 'layered',
    },
    dropShadow: {
      offsetX: 4,
      offsetY: 6,
      blur: 12,
      color: 'rgba(0, 0, 0, 0.8)',
    },
    glow: [
      {
        color: 'rgba(255, 69, 0, 0.9)',
        blur: 12,
        spread: 2,
      },
      {
        color: 'rgba(255, 215, 0, 0.6)',
        blur: 25,
        spread: 8,
      },
      {
        color: 'rgba(255, 140, 0, 0.4)',
        blur: 45,
        spread: 20,
      },
    ],
  },

  'blast-gradient-neon': {
    position: 'center',
    primaryColor: '#FFA500',
    secondaryColor: '#FFFFFF',
    fontSize: 82,
    fontFamily: 'Black Han Sans, Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: 'transparent',
    strokeWidth: 0,
    gradient: {
      colors: ['#FF0080', '#FF8C00', '#FFD700', '#FF8C00', '#FF0080'],
      angle: 45,
    },
    outline: {
      color: '#FFFFFF',
      width: 6,
      style: 'layered',
    },
    dropShadow: {
      offsetX: 5,
      offsetY: 5,
      blur: 15,
      color: 'rgba(0, 0, 0, 0.9)',
    },
    glow: [
      {
        color: 'rgba(255, 0, 128, 0.8)',
        blur: 10,
        spread: 3,
      },
      {
        color: 'rgba(255, 215, 0, 0.6)',
        blur: 20,
        spread: 8,
      },
      {
        color: 'rgba(255, 140, 0, 0.4)',
        blur: 35,
        spread: 15,
      },
    ],
  },

  'blast-gradient-heavy': {
    position: 'center',
    primaryColor: '#FFA500',
    secondaryColor: '#FFFFFF',
    fontSize: 88,
    fontFamily: 'Black Han Sans, Impact, Arial Black, sans-serif',
    backgroundColor: 'transparent',
    strokeColor: 'transparent',
    strokeWidth: 0,
    gradient: {
      colors: ['#FF4500', '#FF8C00', '#FFD700', '#FF8C00', '#FF4500'],
      angle: 135,
    },
    outline: {
      color: '#1a1a1a',
      width: 10,
      style: 'layered',
    },
    dropShadow: {
      offsetX: 6,
      offsetY: 8,
      blur: 18,
      color: 'rgba(0, 0, 0, 0.95)',
    },
    innerShadow: {
      color: 'rgba(139, 0, 0, 0.3)',
      blur: 8,
    },
    glow: [
      {
        color: 'rgba(255, 69, 0, 1)',
        blur: 15,
        spread: 4,
      },
      {
        color: 'rgba(255, 215, 0, 0.8)',
        blur: 30,
        spread: 12,
      },
      {
        color: 'rgba(255, 99, 71, 0.5)',
        blur: 50,
        spread: 25,
      },
    ],
  },

  'frost': {
    // 1. Core Positioning
    position: '80%',
    
    // 2. DISABLE defaults that cause black outlines/shadows
    primaryColor: 'transparent', 
    secondaryColor: 'transparent',
    strokeWidth: 1,             // 👈 IMPORTANT: Stops the JS helper from adding a black stroke
    strokeColor: 'transparent', // 👈 IMPORTANT: Double safety
    
    // 3. Typography
    fontSize: 85,
    fontFamily: 'Black Han Sans, sans-serif',
    
    // 4. The Raw CSS Gradient Logic
    css: {
      textTransform: 'uppercase',
      
      // BACKGROUND: We use the 'background' shorthand to overwrite color/image/everything
      background: 'linear-gradient(97deg, #00ffff 0%, #e0ffff 50%, #add8e6 100%)',
      
      // CLIPPING: The order matters for some browsers
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      
      // FILL: This makes the solid text invisible so the background shows
      color: 'transparent',
      WebkitTextFillColor: 'transparent',
      
      // SHADOW: Override any residual text-shadows
      textShadow: 'none',
      
      // GLOW: Use filter (drop-shadow) because text-shadow doesn't work on transparent text
      filter: 'drop-shadow(0px 0px 8px rgba(135, 206, 235, 0.8)) drop-shadow(0px 0px 20px #87ceeb)',
      
      // PADDING: Essential so the glow isn't cut off by the span's bounding box
      padding: '0.1em 0.2em',
    },
  },

  
  'good': {
    position: '60%',
    
    primaryColor: '#FFFB00',
    secondaryColor: '#FFFB00',
    strokeWidth: 0,
    strokeColor: 'transparent',
    
    // Default font size (change this number and the box will now scale with it)
    fontSize: 100, 
    fontFamily: 'Inter, sans-serif',
    fontWeight: 900,
    
    css: {
      fontWeight: '900',
      display: 'inline-flex',
      justifyContent: 'center',
      alignItems: 'center',
      
      backgroundColor: '#FC5BC1',
      color: '#FFFB00',
      
      // ❌ REMOVED: height: '34px', 
      
      // ✅ CHANGED: Use 'em' for padding so spacing scales with text
      // 0.4em top/bottom, 0.6em left/right
      padding: '0.4em 0.6em', 
      
      // Optional: scaling the border radius makes it look better at huge sizes
      borderRadius: '0.25em', 
      
      // Shadow
      boxShadow: '-0.2em 0.2em 0 0 #FFF',
      
      textTransform: 'uppercase',
      fontStyle: 'normal',
      
      // Reset line-height to ensure consistent vertical centering
      lineHeight: '1', 
      
      margin: '0 0.2em',
    },
  },

  'blast': {
    position: '50%',
    
    // 1. CRITICAL: Turn off Remotion's default black stroke
    // If you don't do this, you get the "black text" look.
    primaryColor: 'transparent',
    secondaryColor: 'transparent',
    strokeWidth: 0,
    strokeColor: 'transparent',
    
    // 2. Typography (Black Han Sans matches your image perfectly)
    fontSize: 100,
    fontFamily: 'Black Han Sans, Impact, sans-serif',
    
    css: {
      textTransform: 'uppercase',
      
      // 3. BACKGROUND: Left(Orange) -> Middle(Gold) -> Right(Orange)
      backgroundColor: 'transparent',
      backgroundImage: 'linear-gradient(90deg, #FF4500 0%, #FFD700 50%, #FF4500 100%)',
      
      // 4. CLIPPING: Cut the background to the shape of the letters
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      
      // 5. FILL: Make the text itself invisible so the background shows
      color: 'transparent',
      WebkitTextFillColor: 'transparent',
      
      // 6. GLOW: Use a reddish-orange drop-shadow filter
      // The image shows a soft glow, not a hard shadow.
      filter: 'drop-shadow(0px 0px 30px rgba(255, 69, 0, 0.6))',
      
      // 7. Safety: Ensure no default text-shadows interfere
      textShadow: 'none',
      
      // 8. Padding prevents the glow from being clipped by the bounding box
      padding: '0.2em',
    },
  },

  'across' : {
    "position": "60%",
    "primaryColor": "#53F8FF",
    "secondaryColor": "#A8FFFF",
    "fontSize": 80,
    "fontFamily": "Jost, Impact, Arial Black, sans-serif",
    "backgroundColor": "transparent",
    "strokeColor": "#00445F",
    "strokeWidth": 0,
    "gradient": {
      "colors": [
        "#AFFFFF",
        "#4BE4FF",
        "#19BFE7"
      ],
      "angle": 90
    },
    "outline": {
      "color": "#00445F",
      "width": 10,
      "style": "layered"
    },
    "dropShadow": {
      "offsetX": 0,
      "offsetY": 20,
      "blur": 35,
      "color": "rgba(0,0,0,0.75)"
    },
    "glow": [
      {
        "color": "rgba(0,255,255,0.7)",
        "blur": 15,
        "spread": 3
      },
      {
        "color": "rgba(0,200,240,0.4)",
        "blur": 28,
        "spread": 10
      }
    ]
  },

  'beast': {
    position: '40%',
    
    // 1. Set the Base Font Size
    // Change this number, and the stroke/shadows below will automatically scale with it.
    fontSize: 150, 
    
    primaryColor: '#09F827',
    secondaryColor: '#09F827',
    fontFamily: 'Bangers, sans-serif',
    
    // Disable default renderer stroke
    strokeWidth: 0,
    strokeColor: 'transparent',
    
    css: {
      color: '#09F827',
      fontFamily: 'Bangers',
      fontWeight: '400',
      fontStyle: 'normal',
      lineHeight: 'normal',
      textTransform: 'uppercase',
      
      // ✅ LETTER SPACING (Converted 0.6px to em)
      letterSpacing: '0.02em',
      
      // ✅ RESPONSIVE SHADOW (Converted 4px & 1px to em)
      // 4px ≈ 0.13em | 1px ≈ 0.03em
      textShadow: '0 0.13em 0.13em rgba(0, 0, 0, 5), 0.03em 0.03em 0 #000',
      
      // ✅ RESPONSIVE STROKE (Converted 1px to em)
      // We use 0.035em to keep the ratio correct
      WebkitTextStrokeWidth: '0.035em',
      WebkitTextStrokeColor: '#000',
    },
  },

  'dhurandar': {
  position: '60%',

  // Turn off default stroke colors
  primaryColor: 'transparent',
  secondaryColor: 'transparent',
  strokeWidth: 0,
  strokeColor: 'transparent',

  // Typography
  fontSize: 110, // keep same as your design
  fontFamily: 'Cinzel, serif', // Dhurandar first, Cinzel fallback

  css: {
    fontFamily: 'Cinzel, serif',
    fontStyle: 'normal',
    fontWeight: 700,
    lineHeight: 'normal',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',

    // Bronze vertical gradient like the image
    background:
  'linear-gradient(180deg, #2C1A10 0%, #7A5A45 35%, #D9B08C 55%, #7A5A45 70%, #2C1A10 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',

    // Soft top highlight + bottom shadow from your CSS
    textShadow:
      '0 -6.943px 13.886px rgba(232, 213, 189, 0.30), 0 13.886px 20.829px rgba(0, 0, 0, 0.20)',

    // Extra hazy glow like your screenshot
    filter:
      'drop-shadow(0 0 30px rgba(0, 0, 0, 0.75)) drop-shadow(0 12px 35px rgba(0, 0, 0, 0.9))',

    // Little padding so glow doesn’t get clipped
    padding: '0.2em 0.3em',
  },
},
  'cyber': {
    position: '60%',
    
    // 1. Base Size (Change this and everything scales)
    fontSize: 140,
    
    primaryColor: '#FF37B7',
    secondaryColor: '#FF37B7',
    fontFamily: 'Back Wild, cursive',
    
    // 2. Disable default renderer stroke
    strokeWidth: 0,
    strokeColor: 'transparent',
    
    // 3. CSS Styling with Responsive Units
    css: {
      color: '#FF37B7',
      fontFamily: 'Back Wild',
      fontWeight: '400',
      
      // Converted 23.52px / 24px ≈ 0.98
      lineHeight: '0.98', 
      
      // Converted 1.44px / 24px = 0.06em
      letterSpacing: '0.06em', 
      
      wordWrap: 'break-word',
      
      // Converted 2px / 24px ≈ 0.085em
      // Using #FFFFFF since opacity was 1.00
      textShadow: '0.085em 0.085em 0px #FFFFFF',
    },
  },
};


export function getStylePreset(
  preset: StylePreset,
  overrides?: Partial<SubtitleStyle>
): SubtitleStyle {
  return {
    ...STYLE_PRESETS[preset],
    ...overrides,
  };
}

export function getAllPresets(): StylePreset[] {
  return Object.keys(STYLE_PRESETS) as StylePreset[];
}