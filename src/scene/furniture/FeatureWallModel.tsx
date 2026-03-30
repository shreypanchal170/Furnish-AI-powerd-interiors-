import React from "react";

interface FeatureWallProps {
  w: number; 
  h: number; 
  d: number; 
  pColor: string;
  fluteW?: number; 
  fluteG?: number; 
  hasLED?: boolean; 
  ledColor?: string;
  position?: [number, number, number];
  isSelected?: boolean;
}

export const FeatureWallModel: React.FC<FeatureWallProps> = ({
  w, h, d, pColor, 
  fluteW = 1.5, 
  fluteG = 0.75, 
  hasLED, 
  ledColor,
  position = [0, h / 2, 0],
  isSelected
}) => {
  const stripCount = Math.floor(w / (fluteW + fluteG));
  const strips = [];
  for (let i = 0; i < stripCount; i++) {
    strips.push(
      <mesh key={i} position={[(i * (fluteW + fluteG)) - w/2 + fluteW/2, 0, d / 2 + 0.1]}>
        <boxGeometry args={[fluteW, h, 0.2]} />
        <meshStandardMaterial 
          color={pColor} 
          roughness={0.4} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>
    );
  }

  return (
    <group position={position}>
      {/* Base Panel */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial 
          color={pColor} 
          roughness={0.8} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.2 : 0}
        />
      </mesh>
      
      {/* Fluted Strips */}
      {strips}

      {/* LED Backlight Glow */}
      {hasLED && (
        <mesh position={[0, 0, -0.6]}>
          <boxGeometry args={[w + 4, h + 4, 0.1]} />
          <meshStandardMaterial 
            color={ledColor} 
            emissive={ledColor} 
            emissiveIntensity={2} 
            transparent 
            opacity={0.8} 
          />
        </mesh>
      )}
    </group>
  );
};
