import type { LayoutSuggestion } from "./types";

export interface Box {
  min: [number, number];
  max: [number, number];
}

export function getBox(pos: [number, number, number], w: number, d: number): Box {
  const hw = w / 2;
  const hd = d / 2;
  return {
    min: [pos[0] - hw, pos[2] - hd],
    max: [pos[0] + hw, pos[2] + hd],
  };
}

export function boxesOverlap(a: Box, b: Box, margin = 0): boolean {
  return (
    a.min[0] < b.max[0] + margin &&
    a.max[0] > b.min[0] - margin &&
    a.min[1] < b.max[1] + margin &&
    a.max[1] > b.min[1] - margin
  );
}

export function detectCollision(
  candidate: { x: number; z: number; w: number; d: number },
  placedItems: (LayoutSuggestion & { w: number; d: number })[],
  margin = 2 // 2 inch default safety margin
): boolean {
  const candidateBox = getBox([candidate.x, 0, candidate.z], candidate.w, candidate.d);
  return placedItems.some((item) => {
    const itemBox = getBox(item.position, item.w, item.d);
    return boxesOverlap(candidateBox, itemBox, margin);
  });
}
