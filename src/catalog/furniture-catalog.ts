import type { FurnitureSpec } from "../ai-layout/types";

// ── Wall-Based & TV Wall Systems (30+ items) ──
export const wallSystems: FurnitureSpec[] = [
  { id: "tv_feature_wall_panel", name: "TV Feature Wall Panel", category: "wall-feature", defaultSize: { width: 84, height: 60, depth: 2 }, minSize: { width: 48, height: 48, depth: 1 }, maxSize: { width: 144, height: 120, depth: 4 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["horizontal", "vertical", "three-panel"], materialsSupported: ["laminate", "veneer", "acrylic", "fluted-mdf"], lightingOptions: { backlight: true, stripLight: true }, placementPriority: 1, roomCompatibility: ["living"], priceFactor: 1.4 },
  { id: "fluted_tv_panel_wall", name: "Fluted TV Wall System", category: "wall-feature", defaultSize: { width: 96, height: 96, depth: 4 }, minSize: { width: 60, height: 84, depth: 2 }, maxSize: { width: 144, height: 120, depth: 6 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["vertical"], materialsSupported: ["fluted-mdf"], lightingOptions: { backlight: true, stripLight: true }, placementPriority: 1, roomCompatibility: ["living"], priceFactor: 1.8 },
  { id: "marble_finish_tv_wall", name: "Marble TV Feature Wall", category: "wall-feature", defaultSize: { width: 96, height: 96, depth: 3 }, minSize: { width: 48, height: 48, depth: 1 }, maxSize: { width: 144, height: 120, depth: 4 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["three-panel"], materialsSupported: ["marble-laminate"], lightingOptions: { backlight: true, spotLight: true }, placementPriority: 1, roomCompatibility: ["living"], priceFactor: 2.5 },
  { id: "floating_tv_console_wall", name: "Floating TV Console Wall", category: "living", defaultSize: { width: 72, height: 12, depth: 15 }, minSize: { width: 48, height: 10, depth: 12 }, maxSize: { width: 120, height: 18, depth: 18 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["horizontal"], materialsSupported: ["laminate"], lightingOptions: { stripLight: true }, placementPriority: 2, roomCompatibility: ["living"], priceFactor: 1.2 },
  { id: "crockery_display_wall", name: "Crockery Display Wall", category: "dining", defaultSize: { width: 60, height: 84, depth: 15 }, minSize: { width: 36, height: 72, depth: 12 }, maxSize: { width: 96, height: 96, depth: 18 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["frame-border"], materialsSupported: ["glass", "laminate"], lightingOptions: { shelfLight: true }, placementPriority: 2, roomCompatibility: ["dining", "living"], priceFactor: 1.6 },
  { id: "full_headboard_panel_wall", name: "Full Headboard Feature Wall", category: "wall-feature", defaultSize: { width: 120, height: 48, depth: 4 }, minSize: { width: 60, height: 36, depth: 2 }, maxSize: { width: 180, height: 96, depth: 8 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["vertical"], materialsSupported: ["upholstery", "fluted-mdf"], lightingOptions: { backlight: true, stripLight: true }, placementPriority: 1, roomCompatibility: ["bedroom"], priceFactor: 1.9 },
  { id: "sliding_wardrobe_wall", name: "Sliding Wardrobe Wall", category: "bedroom", defaultSize: { width: 84, height: 96, depth: 24 }, minSize: { width: 48, height: 84, depth: 22 }, maxSize: { width: 144, height: 108, depth: 30 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["horizontal", "vertical", "frame-border"], materialsSupported: ["laminate", "mirror", "glass"], lightingOptions: { sensorLight: true, shelfLight: true }, placementPriority: 1, roomCompatibility: ["bedroom"], priceFactor: 2.2 },
  { id: "study_wall_unit", name: "Modular Study Wall Unit", category: "study", defaultSize: { width: 60, height: 84, depth: 15 }, minSize: { width: 36, height: 48, depth: 12 }, maxSize: { width: 96, height: 96, depth: 18 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["horizontal"], materialsSupported: ["laminate"], lightingOptions: { shelfLight: true, stripLight: true }, placementPriority: 1, roomCompatibility: ["study", "bedroom"], priceFactor: 1.5 },
];

// ── Floor-Based Modular Furniture ──
export const floorFurniture: FurnitureSpec[] = [
  { id: "hydraulic_storage_bed", name: "Hydraulic Storage Bed", category: "bedroom", defaultSize: { width: 72, height: 18, depth: 78 }, minSize: { width: 60, height: 16, depth: 72 }, maxSize: { width: 84, height: 22, depth: 84 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["laminate", "upholstery"], lightingOptions: {}, placementPriority: 1, roomCompatibility: ["bedroom"], priceFactor: 1.8 },
  { id: "l_shape_sofa", name: "L-Shape Modular Sofa", category: "living", defaultSize: { width: 110, height: 32, depth: 63 }, minSize: { width: 84, height: 30, depth: 60 }, maxSize: { width: 144, height: 36, depth: 96 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["upholstery"], lightingOptions: {}, placementPriority: 1, roomCompatibility: ["living"], priceFactor: 2.5 },
  { id: "dining_table_6", name: "6-Seater Dining Table", category: "dining", defaultSize: { width: 66, height: 30, depth: 36 }, minSize: { width: 60, height: 28, depth: 30 }, maxSize: { width: 78, height: 32, depth: 42 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["wood", "marble"], lightingOptions: {}, placementPriority: 1, roomCompatibility: ["dining"], priceFactor: 1.9 },
  { id: "study_table_storage", name: "Study Table with Side Storage", category: "study", defaultSize: { width: 54, height: 30, depth: 24 }, minSize: { width: 36, height: 28, depth: 20 }, maxSize: { width: 72, height: 32, depth: 30 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["vertical"], materialsSupported: ["laminate"], lightingOptions: { stripLight: true }, placementPriority: 2, roomCompatibility: ["study", "bedroom"], priceFactor: 1.3 },
  { id: "kitchen_island_unit", name: "Central Kitchen Island", category: "kitchen", defaultSize: { width: 60, height: 36, depth: 36 }, minSize: { width: 48, height: 34, depth: 24 }, maxSize: { width: 96, height: 42, depth: 48 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["frame-border"], materialsSupported: ["marble", "laminate"], lightingOptions: { stripLight: true }, placementPriority: 1, roomCompatibility: ["kitchen"], priceFactor: 2.8 },
  { id: "pantry_tall_unit", name: "Tall Pantry Modern Unit", category: "kitchen", defaultSize: { width: 24, height: 84, depth: 24 }, minSize: { width: 18, height: 72, depth: 22 }, maxSize: { width: 36, height: 96, depth: 26 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["vertical"], materialsSupported: ["laminate"], lightingOptions: { sensorLight: true }, placementPriority: 1, roomCompatibility: ["kitchen"], priceFactor: 2.4 },
];

// ── Storage Systems (Modular) ──
export const storageSystems: FurnitureSpec[] = [
  { id: "full_height_storage", name: "Full-Height Storage Unit", category: "storage", defaultSize: { width: 36, height: 96, depth: 18 }, minSize: { width: 24, height: 84, depth: 15 }, maxSize: { width: 48, height: 108, depth: 24 }, wallAttach: true, floorAttach: true, laminateSplitSupported: ["vertical"], materialsSupported: ["laminate"], lightingOptions: { sensorLight: true }, placementPriority: 1, roomCompatibility: ["store", "utility", "bedroom"], priceFactor: 1.4 },
  { id: "heavy_duty_rack", name: "Industrial Storage Rack", category: "storage", defaultSize: { width: 48, height: 78, depth: 24 }, minSize: { width: 36, height: 60, depth: 18 }, maxSize: { width: 72, height: 96, depth: 30 }, wallAttach: false, floorAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["metal"], lightingOptions: {}, placementPriority: 2, roomCompatibility: ["store", "utility"], priceFactor: 0.8 },
];

// ── Feature Panel Systems (High-End) ──
export const featurePanels: FurnitureSpec[] = [
  { id: "backlit_panel_wall", name: "Backlit Accent Wall Panel", category: "wall-feature", defaultSize: { width: 48, height: 96, depth: 3 }, minSize: { width: 24, height: 48, depth: 2 }, maxSize: { width: 96, height: 120, depth: 6 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["frame-border"], materialsSupported: ["acrylic", "glass"], lightingOptions: { backlight: true, stripLight: true }, placementPriority: 1, roomCompatibility: ["living", "bedroom", "dining"], priceFactor: 2.5 },
  { id: "wooden_slat_panel", name: "Wooden Slat Feature Wall", category: "wall-feature", defaultSize: { width: 96, height: 96, depth: 2 }, minSize: { width: 48, height: 48, depth: 1 }, maxSize: { width: 144, height: 120, depth: 4 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["vertical"], materialsSupported: ["wood"], lightingOptions: { backlight: true }, placementPriority: 1, roomCompatibility: ["living", "dining"], priceFactor: 2.1 },
];

// ── Partition & Space Dividers ──
export const partitions: FurnitureSpec[] = [
  { id: "vertical_slat_partition", name: "Vertical Slat Partition", category: "partition", defaultSize: { width: 48, height: 96, depth: 6 }, minSize: { width: 12, height: 84, depth: 4 }, maxSize: { width: 96, height: 120, depth: 12 }, wallAttach: false, floorAttach: true, ceilingAttach: true, laminateSplitSupported: ["vertical"], materialsSupported: ["wood", "laminate"], lightingOptions: { spotLight: true }, placementPriority: 1, roomCompatibility: ["living", "dining"], priceFactor: 1.7 },
  { id: "glass_partition_wall", name: "Toughened Glass Partition", category: "partition", defaultSize: { width: 60, height: 96, depth: 2 }, minSize: { width: 24, height: 84, depth: 1 }, maxSize: { width: 120, height: 120, depth: 4 }, wallAttach: true, floorAttach: true, ceilingAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["glass"], lightingOptions: { stripLight: true }, placementPriority: 1, roomCompatibility: ["living", "dining", "office"], priceFactor: 3.2 },
];

// ── Ceiling Design Systems ──
export const ceilingSystems: FurnitureSpec[] = [
  { id: "false_ceiling_cove", name: "Cove Light False Ceiling", category: "ceiling", defaultSize: { width: 120, height: 6, depth: 120 }, minSize: { width: 48, height: 4, depth: 48 }, maxSize: { width: 300, height: 12, depth: 300 }, wallAttach: false, floorAttach: false, ceilingAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["gypsum"], lightingOptions: { stripLight: true, spotLight: true }, placementPriority: 1, roomCompatibility: ["living", "bedroom", "dining"], priceFactor: 1.8 },
  { id: "wooden_ceiling_panel", name: "Wooden Ceiling Panel", category: "ceiling", defaultSize: { width: 48, height: 2, depth: 48 }, minSize: { width: 24, height: 1, depth: 24 }, maxSize: { width: 96, height: 4, depth: 96 }, wallAttach: false, floorAttach: false, ceilingAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["wood"], lightingOptions: { spotLight: true }, placementPriority: 2, roomCompatibility: ["living", "dining"], priceFactor: 1.5 },
];

// ── Lighting & Decor Element Systems ──
export const lightingElements: FurnitureSpec[] = [
  { id: "ceiling_spot_light", name: "Recessed Spot Light", category: "decor", defaultSize: { width: 4, height: 4, depth: 4 }, minSize: { width: 2, height: 2, depth: 2 }, maxSize: { width: 8, height: 8, depth: 8 }, wallAttach: false, floorAttach: false, ceilingAttach: true, laminateSplitSupported: ["none"], materialsSupported: ["glass", "metal"], lightingOptions: { spotLight: true }, placementPriority: 3, roomCompatibility: ["living", "bedroom", "kitchen"], priceFactor: 0.4 },
  { id: "wardrobe_sensor_light", name: "Wardrobe Sensor Strip", category: "decor", defaultSize: { width: 24, height: 0.5, depth: 0.5 }, minSize: { width: 12, height: 0.2, depth: 0.2 }, maxSize: { width: 48, height: 1, depth: 1 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["none"], materialsSupported: ["led"], lightingOptions: { stripLight: true }, placementPriority: 4, roomCompatibility: ["bedroom", "dressing"], priceFactor: 0.6 },
];

export const decorElements: FurnitureSpec[] = [
  { id: "wall_mirror_panel", name: "Full Wall Mirror Panel", category: "decor", defaultSize: { width: 24, height: 72, depth: 1 }, minSize: { width: 12, height: 24, depth: 0.5 }, maxSize: { width: 48, height: 96, depth: 2 }, wallAttach: true, floorAttach: false, laminateSplitSupported: ["none"], materialsSupported: ["mirror"], lightingOptions: { backlight: true }, placementPriority: 4, roomCompatibility: ["bedroom", "dressing", "living"], priceFactor: 1.2 },
];

export const catalog = {
  wallSystems,
  floorFurniture,
  ceilingSystems,
  storageSystems,
  featurePanels,
  partitions,
  lightingElements,
  decorElements,
};

// ── Exporting for AI/Snapping Compatibility ──
export const FURNITURE_CATALOG: FurnitureSpec[] = [
  ...wallSystems,
  ...floorFurniture,
  ...storageSystems,
  ...featurePanels,
  ...partitions,
  ...ceilingSystems,
  ...lightingElements,
  ...decorElements,
].map(item => ({ ...item, visualLevel: "4K_modular" as const }));

export function getFurnitureForRoom(roomType: string): FurnitureSpec[] {
  return FURNITURE_CATALOG.filter(f => f.roomCompatibility.includes(roomType));
}
