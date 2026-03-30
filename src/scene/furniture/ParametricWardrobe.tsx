import React from "react";
import { Handle } from "./ModularTVUnit";

interface WardrobeProps {
  w: number; 
  h: number; 
  d: number; 
  pColor: string; 
  sColor: string;
  doorStyle?: "hinged" | "sliding";
  hasLoft?: boolean;
  loftHeight?: number;
  hasMirror?: boolean;
  sensorLight?: boolean;
  position?: [number, number, number];
  isSelected?: boolean;
}

export const ParametricWardrobe: React.FC<WardrobeProps> = ({
  w, h, d, pColor, sColor,
  doorStyle = "hinged",
  hasLoft = true,
  loftHeight = 18,
  hasMirror = false,
  sensorLight = false,
  position = [0, 0, 0],
  isSelected
}) => {
  const mainH = hasLoft ? h - loftHeight : h;
  const numDoors = Math.max(1, Math.floor(w / 18)); // Door every 18 inches approx
  const doorW = w / numDoors;

  return (
    <group position={position}>
      {/* Main Carcass */}
      <mesh position={[0, mainH / 2, 0]}>
        <boxGeometry args={[w, mainH, d]} />
        <meshStandardMaterial 
          color={pColor} 
          roughness={0.8} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>

      {/* Loft Section */}
      {hasLoft && (
        <mesh position={[0, mainH + loftHeight / 2, 0]}>
          <boxGeometry args={[w, loftHeight, d]} />
          <meshStandardMaterial 
            color={pColor} 
            roughness={0.8} 
            emissive={isSelected ? "#6366f1" : "#000000"}
            emissiveIntensity={isSelected ? 0.3 : 0}
          />
        </mesh>
      )}

      {/* Shutters / Doors */}
      <group position={[0, mainH / 2, d / 2 + 0.5]}>
        {Array.from({ length: numDoors }).map((_, i) => {
          const xOffset = -w / 2 + (doorW / 2) + (i * doorW);
          const isMirrorDoor = hasMirror && (i === Math.floor(numDoors / 2));
          
          return (
            <group key={`door-${i}`} position={[xOffset, 0, 0]}>
              <mesh>
                <boxGeometry args={[doorW - 0.2, mainH - 0.4, 1]} />
                <meshStandardMaterial 
                  color={isMirrorDoor ? "#88aaff" : sColor} 
                  roughness={isMirrorDoor ? 0.05 : 0.5}
                  metalness={isMirrorDoor ? 1 : 0}
                />
              </mesh>
              {/* Loft Shutter */}
              {hasLoft && (
                <mesh position={[0, (mainH + loftHeight) / 2, 0]}>
                  <boxGeometry args={[doorW - 0.2, loftHeight - 0.4, 1]} />
                  <meshStandardMaterial color={sColor} roughness={0.5} />
                </mesh>
              )}
              {/* Handles */}
              {!isMirrorDoor && (
                <Handle 
                  position={[doorStyle === "hinged" ? (i % 2 === 0 ? doorW / 2 - 3 : -doorW / 2 + 3) : 0, 0, 0.6]} 
                />
              )}
            </group>
          );
        })}
      </group>

      {/* Sensor Light Internal Glow */}
      {sensorLight && (
        <pointLight 
          position={[0, mainH * 0.8, d / 4]} 
          intensity={50} 
          color="#fff2cc" 
          distance={w} 
        />
      )}
    </group>
  );
};
