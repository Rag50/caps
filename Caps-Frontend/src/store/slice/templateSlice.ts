// ============================================================
// templateSlice.ts - UI State Only
// ============================================================
// This slice stores ONLY user-editable values from the editor UI.
// All style presets come from @/remotion/stylePresets.ts
// ============================================================

const templateSlice = (set: any, get: any) => ({
  // Available preset names from stylePresets.ts
  availablePresets: [
    'slime',     // 0
    'bam',       // 1
    'zap',       // 2
    'buzz',      // 3
    'pop',       // 4
    'ice',       // 5
    'wave',      // 6
    'shine',     // 7
    'glow',      // 8
    'buzzy',     // 9
    'clash',     // 10
    'drag',      // 11
    'across',    // 12
    'beast',     // 13
    'frost',     // 14
  ],

  // Color picker presets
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

  // Legacy captionStyles for backward compatibility
  // These now just map to preset names
  captionStyles: [
    { tempNo: 1, presetName: 'bam' },
    { tempNo: 2, presetName: 'zap' },
    { tempNo: 3, presetName: 'buzz' },
    { tempNo: 4, presetName: 'pop' },
    { tempNo: 5, presetName: 'ice' },
    { tempNo: 6, presetName: 'wave' },
    { tempNo: 7, presetName: 'shine' },
    { tempNo: 8, presetName: 'glow' },
    { tempNo: 9, presetName: 'slime' },
    { tempNo: 10, presetName: 'buzzy' },
    { tempNo: 11, presetName: 'clash' },
    { tempNo: 12, presetName: 'drag' },
    { tempNo: 13, presetName: 'across' },
    { tempNo: 14, presetName: 'beast' },
    { tempNo: 15, presetName: 'frost' },
  ],
});

export default templateSlice;
