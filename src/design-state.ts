export interface RoomConfig {
  width: number;   // mm
  length: number;  // mm
  height: number;  // mm
}

export interface PlacedFurniture {
  id: string;      // unique instance id
  typeId: string;  // references catalog
  position: [number, number, number];
  rotation: number;
}
