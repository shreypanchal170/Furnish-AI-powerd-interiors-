import type { LayoutSuggestion, Room } from "./types";
import { SPACING_STANDARDS } from "./spacing-standards";
import { getBox, boxesOverlap } from "./collision-detector";

export function validateWalkway(
  item: LayoutSuggestion & { w: number; d: number },
  room: Room
): boolean {
  // Check if item blocks room doors (standard 36" clearance)
  const itemBox = getBox(item.position, item.w, item.d);
  
  // Doors are at [room.width / 2, 0] (x-mid, min-z)
  const doorBox = getBox([room.width / 2, 0, 0], 36, 36);
  if (boxesOverlap(itemBox, doorBox, SPACING_STANDARDS.WALKWAY_MIN)) return false;
  
  // Windows are at [0, room.length / 2] (min-x, z-mid)
  const windowBox = getBox([0, 0, room.length / 2], 36, 12);
  if (boxesOverlap(itemBox, windowBox, SPACING_STANDARDS.WINDOW_CLEARANCE)) return false;

  return true;
}
