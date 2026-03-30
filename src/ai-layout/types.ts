export type RoomType =
  | "bedroom"
  | "living"
  | "kitchen"
  | "study"
  | "kids"
  | "store"
  | "office"
  | "dressing"
  | "bathroom"
  | "dining"
  | "utility";

export interface Room {
  width: number;   // inches
  length: number;  // inches
  height: number;  // inches
}

export interface Wall {
  id: string;
  start: [number, number]; // [x, z] in inches
  end: [number, number];
  height: number;
}

export type FurnitureCategory =
  | "living"
  | "bedroom"
  | "kitchen"
  | "study"
  | "kids"
  | "dining"
  | "storage"
  | "utility"
  | "wall-feature"
  | "ceiling"
  | "partition"
  | "decor";

export type LaminateSplitType =
  | "none"
  | "horizontal"
  | "vertical"
  | "three-panel"
  | "frame-border";

export interface FurnitureSpec {
  id: string;
  name: string;
  category: FurnitureCategory;
  defaultSize: { width: number; height: number; depth: number };
  minSize: { width: number; height: number; depth: number };
  maxSize: { width: number; height: number; depth: number };
  wallAttach: boolean;
  floorAttach: boolean;
  ceilingAttach?: boolean;
  laminateSplitSupported: LaminateSplitType[];
  materialsSupported: string[];
  lightingOptions: {
    backlight?: boolean;
    shelfLight?: boolean;
    sensorLight?: boolean;
    stripLight?: boolean;
    spotLight?: boolean;
    underCabinetLight?: boolean;
  };
  placementPriority: number;
  roomCompatibility: string[];
  priceFactor: number;
  visualLevel?: "4K_modular" | "standard";
}

export interface FurnitureItem {
  id: string;
  type: string;
  label: string;
  category: string;
  width: number;   // inches
  depth: number;   // inches
  height: number;  // inches
  priority: number;
  color: string;
  materialPrimary?: string;
  materialSecondary?: string;
  lightingEnabled?: boolean;
}

export interface LayoutSuggestion {
  id: string;
  position: [number, number, number];
  rotation: number;
}

export interface LightingResult {
  type: string;
  position: [number, number, number];
  intensity: number;
  color: string;
  shadowQuality?: number;
  softShadows?: boolean;
  rectLights?: boolean;
  neutralHDR?: boolean;
}

export interface LayoutRequest {
  room: Room;
  furniture: FurnitureItem[];
  theme: ThemeName;
  roomType: string;
}

export interface LayoutScore {
  total: number;
  walkway: number;
  symmetry: number;
  visualBalance: number;
  wallEfficiency: number;
}

export type ThemeName =
  | "modern"
  | "luxury"
  | "minimal"
  | "scandinavian"
  | "industrial"
  | "classic"
  | "japandi";

export type LightingMode = "day" | "night" | "studio" | "4k";
export type VisionMode = "draft" | "design" | "4k";
export type CameraMode = "top" | "front" | "left" | "right" | "perspective" | "person";
export type PlannerStep = "room" | "walls" | "furniture" | "styling" | "export";

export interface ThemePreset {
  name: ThemeName;
  wallColor: string;
  floorColor: string;
  laminatePalette: string[];
  lightingTemp: "warm" | "neutral" | "cool";
}
