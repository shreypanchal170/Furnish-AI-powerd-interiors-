import { type PlacedFurniture } from "../useDesignStore";
import { type Room } from "../ai-layout/types";

export function calculateSnapping(
  pos: [number, number, number],
  item: PlacedFurniture,
  room: Room,
  snapEnabled: boolean,
  snapDist: number = 18
): { position: [number, number, number]; rotation?: number } {
  let finalPos = [...pos] as [number, number, number];
  let finalRot: number | undefined = undefined;

  if (snapEnabled) {
    const { width: rw, length: rl } = room;
    const hd = item.depth / 2;
    
    let minDist = Infinity;
    let snappedWall = '';

    const distLeft = pos[0];
    const distRight = rw - pos[0];
    const distBack = pos[2];
    const distFront = rl - pos[2];

    if (distLeft < minDist) { minDist = distLeft; snappedWall = 'left'; }
    if (distRight < minDist) { minDist = distRight; snappedWall = 'right'; }
    if (distBack < minDist) { minDist = distBack; snappedWall = 'back'; }
    if (distFront < minDist) { minDist = distFront; snappedWall = 'front'; }

    if (minDist < snapDist) {
      if (snappedWall === 'left') { finalPos[0] = hd; finalRot = -Math.PI / 2; }
      else if (snappedWall === 'right') { finalPos[0] = rw - hd; finalRot = Math.PI / 2; }
      else if (snappedWall === 'back') { finalPos[2] = hd; finalRot = 0; }
      else if (snappedWall === 'front') { finalPos[2] = rl - hd; finalRot = Math.PI; }
    }
  }

  return { position: finalPos, rotation: finalRot };
}
