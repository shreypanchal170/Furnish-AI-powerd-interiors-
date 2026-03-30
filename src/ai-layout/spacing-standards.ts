export const SPACING_STANDARDS = {
  // Clearances in Inches
  BED: 24,           // min clearance for circulation
  WARDROBE: 30,      // min clearance for drawer/shutter access
  WALKWAY_MIN: 36,   // minimum doorway/aisle width
  TV_VIEWING: 1.5,   // multiplier of screen width (suggested)
  WINDOW_CLEARANCE: 12,
  DOOR_CLEARANCE: 36,
  ACCESSORY_SPACING: 4,
};

export const getClearanceForType = (type: string): number => {
  switch (type) {
    case "bed": return SPACING_STANDARDS.BED;
    case "wardrobe": return SPACING_STANDARDS.WARDROBE;
    default: return SPACING_STANDARDS.ACCESSORY_SPACING;
  }
};
