import type { LayoutSuggestion, ThemePreset, LightingResult, LayoutRequest } from "./types";
import { solvePlacement } from "./placement-solver";
import { applyTheme } from "./theme-applier";
import { generateLighting } from "./lighting-generator";
import { splitLaminateColors } from "./color-engine";

export type { LayoutRequest };

export interface LayoutEngineResult {
  suggestions: LayoutSuggestion[];
  theme: ThemePreset;
  lighting: LightingResult[];
  materials: { primary: string; secondary: string };
}

export function generateLayout(request: LayoutRequest): LayoutEngineResult {
  const suggestions = solvePlacement(request);
  const theme = applyTheme(request.theme);
  const lighting = generateLighting("day", request.room);
  const materials = splitLaminateColors(request.theme);

  return {
    suggestions,
    theme,
    lighting,
    materials,
  };
}
