import type { ThemeName } from "./types";
import { THEME_PRESETS } from "./theme-applier";

export function generateLaminateColors(theme: ThemeName): string[] {
  const preset = THEME_PRESETS[theme] || THEME_PRESETS.modern;
  return preset.laminatePalette;
}

export function splitLaminateColors(theme: ThemeName): { primary: string; secondary: string } {
  const colors = generateLaminateColors(theme);
  return {
    primary: colors[0],
    secondary: colors[1] || colors[0],
  };
}
