# Subtitle Style API Guide

This guide details the available style presets and the schema for custom style overrides for the subtitle generation API.

## 1. JSON Payload Structure

When calling the `/render-json` endpoint, you can specify a `stylePreset` and optionally override specific properties using the `style` object.

```json
{
  "stylePreset": "zap",
  "style": {
    "primaryColor": "#FF0000",
    "fontSize": 80,
    "outline": {
      "color": "#000000",
      "width": 5
    }
  }
  // ... other fields (subtitles, video settings)
}
```

---

## 2. Style Object Schema (`SubtitleStyle`)

The `style` object supports the following properties. All are optional and will override the selected preset's defaults.

### Core Layout & Colors
| Property | Type | Description |
| :--- | :--- | :--- |
| `position` | `'top' \| 'center' \| 'bottom'` | Vertical placement of subtitles. |
| `primaryColor` | `string` (Hex/RGBA) | Main text color. |
| `secondaryColor` | `string` (Hex/RGBA) | Secondary color (often used for karaoke active word). |
| `backgroundColor` | `string` (Hex/RGBA) | Background color behind text (e.g., `'rgba(0,0,0,0.5)'`). |

### Typography
| Property | Type | Description |
| :--- | :--- | :--- |
| `fontSize` | `number` | Font size in pixels. |
| `fontFamily` | `string` | Font family name (must be available on server). |
| `fontWeight` | `string \| number` | e.g., `700`, `'bold'`, `'normal'`. |
| `fontStyle` | `'normal' \| 'italic'` | Font style. |
| `textTransform` | `'uppercase' \| 'lowercase' \| 'capitalize'` | CSS text transform. |
| `letterSpacing` | `string \| number` | e.g., `'2px'`, `0.5`. |
| `lineHeight` | `string \| number` | Line height. |

### Effects & Shadows
| Property | Type | Description |
| :--- | :--- | :--- |
| `textShadow` | `string` | Standard CSS text-shadow string. |
| `strokeColor` | `string` | Simple text stroke color. |
| `strokeWidth` | `number` | Simple text stroke width. |

### Advanced Effects (Gradients, Outlines, Glows)

**Gradient Text**
```json
"gradient": {
  "colors": ["#FF0000", "#00FF00"], // Array of colors
  "angle": 90 // Angle in degrees
}
```

**Outline (Layered or Solid)**
```json
"outline": {
  "color": "#000000",
  "width": 8,
  "style": "layered" // or "solid"
}
```

**Glow (Multiple Layers Supported)**
```json
"glow": [
  {
    "color": "rgba(255, 255, 0, 0.5)",
    "blur": 10,
    "spread": 2
  }
]
```

**Drop Shadow**
```json
"dropShadow": {
  "offsetX": 4,
  "offsetY": 4,
  "blur": 10,
  "color": "rgba(0,0,0,0.8)"
}
```

---

## 3. Available Presets

Pass these strings as the `stylePreset` value.

| Preset Name | Description / Vibe |
| :--- | :--- |
| `viral-yellow` | Classic viral yellow text with black stroke. |
| `hormozi` | (Alias for viral styles usually) |
| `zap` | **High Energy**. Yellow, thick font, heavy shadows. |
| `bam` | **Impact**. White text, intense shadows. |
| `buzz` | **Glitchy**. Pink/Magenta, glitch font. |
| `pop` | **Clean**. White text, simple shadow. |
| `ice` | **Cool**. Cyan/Blue, glowing effect. |
| `fire-orange` | **Hot**. Orange text, impact font. |
| `neon-purple` | **Vibrant**. Purple text, high contrast. |
| `gaming-green` | **Gamer**. Bright green, impact font. |
| `corporate-blue` | **Professional**. Blue text, semi-transparent background. |
| `minimal-white` | **Subtle**. White text, dark background box. |
| `bold-black` | **Stark**. Black text, white stroke. |
| `gradient-rainbow`| **Fun**. Multi-color gradient. |
| `blast-gradient` | **Explosive**. Orange/Gold gradient, glow. |
| `blast-gradient-ultra` | **Max**. Intense gradient, heavy outline, deep shadows. |
| `blast-gradient-neon` | **Cyber**. Neon pink/orange gradient, white outline. |
| `blast-gradient-heavy`| **Heavy**. Dark outline, deep 3D feel. |
| `shine` | **Glossy**. White text with soft shine. |
| `slime` | **Gooey**. Yellow/Green, highlight font. |
| `clash` | **Bold**. Yellow, unique font. |
| `drag` | **Edgy**. Green italic, condensed. |

---

## 4. Example Usage (Frontend)

```javascript
const renderRequest = {
  // ... video and subtitles ...
  stylePreset: "blast-gradient-neon", // Start with a base
  style: {
    // Override specific values
    fontSize: 90,
    gradient: {
      colors: ["#00FFFF", "#0000FF"], // Change to Blue gradient
      angle: 45
    }
  }
};

await fetch('http://localhost:3002/render-json', {
  method: 'POST',
  body: JSON.stringify(renderRequest),
  // ... headers
});
```