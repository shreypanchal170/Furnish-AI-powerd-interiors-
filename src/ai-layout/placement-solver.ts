import type { FurnitureItem, LayoutSuggestion, Room, ThemeName } from "./types";
import { getClearanceForType } from "./spacing-standards";
import { detectCollision } from "./collision-detector";
import { validateWalkway } from "./walkway-validator";
import { snapToWall } from "./snapping-engine";

export interface LayoutRequest {
  room: Room;
  furniture: FurnitureItem[];
  theme: ThemeName;
  roomType: string;
}

export function solvePlacement(request: LayoutRequest): LayoutSuggestion[] {
  const { room, furniture } = request;
  const placements: (LayoutSuggestion & { w: number; d: number })[] = [];

  // 🧭 Sorting logic: high priority (bed/sofa) first
  const sortedItems = [...furniture].sort((a, b) => a.priority - b.priority);

  for (const item of sortedItems) {
    const clearance = getClearanceForType(item.type);
    let bestPos: LayoutSuggestion | null = null;

    // Scan the grid (4" increments for performance)
    for (let x = item.width / 2; x <= room.width - item.width / 2; x += 4) {
      for (let z = item.depth / 2; z <= room.length - item.depth / 2; z += 4) {
        const candidate = { x, z, w: item.width, d: item.depth };
        const rotation = 0;

        // Collision Check (item + clearance)
        if (detectCollision({ ...candidate, w: item.width + clearance, d: item.depth + clearance }, placements)) continue;

        // Walkway access validation
        const layoutItem = { id: item.id, position: [x, 0, z] as [number, number, number], rotation, w: item.width, d: item.depth };
        if (!validateWalkway(layoutItem, room)) continue;

        // ✨ Professional Snap to nearest wall
        const snapped = snapToWall(layoutItem, room);
        
        bestPos = { ...snapped, id: item.id };
        break;
      }
      if (bestPos) break;
    }

    if (bestPos) {
      placements.push({ ...bestPos, w: item.width, d: item.depth });
    }
  }

  return placements.map(({ id, position, rotation }) => ({ id, position, rotation }));
}
