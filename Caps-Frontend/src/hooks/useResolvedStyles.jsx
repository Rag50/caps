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
    const base =
      typeof style === "string"
        ? STYLE_PRESETS[style] || STYLE_PRESETS.base
        : STYLE_PRESETS.base;

    if (style && typeof style === "object") {
      return {
        ...base,
        ...style,
        outline: style.outline ?? base.outline,
        fontWeight: style.fontWeight ?? base.fontWeight ?? 400,
      };
    }

    return {
      ...base,
      fontWeight: base.fontWeight ?? 400,
    };
  }, [style]);

  return resolvedStyle;
};
