import type { ThemeName, ThemePreset } from "./types";

export const THEME_PRESETS: Record<ThemeName, ThemePreset> = {
  modern: {
    name: "modern",
    wallColor: "#ffffff",
    floorColor: "#f0f0f0",
    laminatePalette: ["#ffffff", "#404040"],
    lightingTemp: "neutral",
  },
  luxury: {
    name: "luxury",
    wallColor: "#f5f5dc",
    floorColor: "#8b4513",
    laminatePalette: ["#gold", "#black"],
    lightingTemp: "warm",
  },
  minimal: {
    name: "minimal",
    wallColor: "#fafafa",
    floorColor: "#e0e0e0",
    laminatePalette: ["#white", "#grey"],
    lightingTemp: "cool",
  },
  scandinavian: {
    name: "scandinavian",
    wallColor: "#e8eff1",
    floorColor: "#f5f3ef",
    laminatePalette: ["#lightwood", "#white"],
    lightingTemp: "neutral",
  },
  industrial: {
    name: "industrial",
    wallColor: "#808080",
    floorColor: "#2F2F2F",
    laminatePalette: ["#darkbrown", "#black"],
    lightingTemp: "warm",
  },
  classic: {
    name: "classic",
    wallColor: "#fffaf0",
    floorColor: "#a0522d",
    laminatePalette: ["#darkwood", "#cream"],
    lightingTemp: "warm",
  },
  japandi: {
    name: "japandi",
    wallColor: "#f5f5f5",
    floorColor: "#e5e5e5",
    laminatePalette: ["#oak", "#white"],
    lightingTemp: "neutral",
  },
};

export function applyTheme(themeName: ThemeName): ThemePreset {
  return THEME_PRESETS[themeName] || THEME_PRESETS.modern;
}
