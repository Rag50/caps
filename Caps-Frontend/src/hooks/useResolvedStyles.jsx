import { useMemo } from "react";
import { STYLE_PRESETS } from "../remotion/stylePresets";

/**
 * Custom hook to compute resolved styles for subtitle rendering
 * Merges STYLE_PRESETS with custom style overrides
 * 
 * @param {string|object} style - Either a preset name (string) or custom style object
 * @returns {object} Resolved style object with all computed properties
 */
export const useResolvedStyles = (style) => {
  const resolvedStyle = useMemo(() => {
    // Default base style
    const defaultBase = {
      position: "80%",
      primaryColor: "#FFFFFF",
      fontSize: 130,
      fontFamily: "Montserrat",
      fontWeight: 400,
    };

    // Get base style from preset or use default
    const base =
      typeof style === "string"
        ? STYLE_PRESETS[style] || defaultBase
        : defaultBase;

    if (style && typeof style === "object") {
      return {
        ...base,
        ...style,
        outline: style.outline ?? base?.outline,
        fontWeight: style.fontWeight ?? base?.fontWeight ?? 400,
      };
    }

    return {
      ...base,
      fontWeight: base?.fontWeight ?? 400,
    };
  }, [style]);

  return resolvedStyle;
};
