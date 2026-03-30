import type { LightingMode, LightingResult, Room } from "./types";

export function generateLighting(mode: LightingMode, room: Room): LightingResult[] {
  const lights: LightingResult[] = [];
  
  if (mode === "day") {
    lights.push({ 
      type: "directional", 
      position: [room.width, room.height, room.length], 
      intensity: 1.2, 
      color: "#fff5e6" 
    });
    lights.push({ 
      type: "ambient", 
      position: [0, 0, 0], 
      intensity: 0.8, 
      color: "#ffffff" 
    });
  } else if (mode === "night") {
    lights.push({ 
      type: "point", 
      position: [room.width / 2, room.height - 12, room.length / 2], 
      intensity: 2.5, 
      color: "#ffaa44" 
    });
    lights.push({ 
      type: "ambient", 
      position: [0, 0, 0], 
      intensity: 0.2, 
      color: "#222244" 
    });
  } else if (mode === "studio") {
    lights.push({ 
      type: "directional", 
      position: [0, 100, 100], 
      intensity: 1, 
      color: "#ffffff" 
    });
    lights.push({ 
      type: "ambient", 
      position: [0, 0, 0], 
      intensity: 1, 
      color: "#ffffff" 
    });
  } else if (mode === "4k") {
    lights.push({ 
      type: "directional", 
      position: [room.width * 1.5, room.height * 2, room.length * 1.5], 
      intensity: 1.2, 
      color: "#ffffff",
      shadowQuality: 4096,
      softShadows: true,
      neutralHDR: true
    });
    lights.push({ 
      type: "ambient", 
      position: [0, 0, 0], 
      intensity: 0.6, 
      color: "#ffffff" 
    });
  }
  
  return lights;
}
