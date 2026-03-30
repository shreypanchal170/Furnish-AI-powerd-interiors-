import type { LayoutSuggestion, Room } from "./types";

/**
 * ✨ Smart Wall Attachment Engine
 * Snaps items to the nearest wall, center, or edge.
 */
export function snapToWall(
  item: { position: [number, number, number]; w: number; d: number; rotation: number },
  room: Room
): LayoutSuggestion {
  const [x, y, z] = item.position;
  const { width: rw, length: rl } = room;
  const { w, d } = item;

  // Distances to four walls
  const distL = x - w / 2;
  const distR = rw - (x + w / 2);
  const distT = z - d / 2;
  const distB = rl - (z + d / 2);

  const minDist = Math.min(distL, distR, distT, distB);

  let nx = x;
  let nz = z;
  let nr = item.rotation;

  // 🧱 Snap Logic
  if (minDist === distL) {
    nx = w / 2;
    nr = Math.PI / 2;
  } else if (minDist === distR) {
    nx = rw - w / 2;
    nr = -Math.PI / 2;
  } else if (minDist === distT) {
    nz = d / 2;
    nr = 0;
  } else if (minDist === distB) {
    nz = rl - d / 2;
    nr = Math.PI;
  }

  return {
    id: "",
    position: [nx, y, nz] as [number, number, number],
    rotation: nr,
  };
}
