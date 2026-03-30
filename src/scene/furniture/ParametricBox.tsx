import React from "react";
import { Handle } from "./ModularTVUnit";

interface ParametricBoxProps {
  w: number; 
  h: number; 
  d: number; 
  pColor: string; 
  sColor: string; 
  isSplit: boolean; 
  position: [number, number, number];
  hasHandles?: boolean; 
  castShadow?: boolean;
  isSelected?: boolean;
}

export const ParametricBox: React.FC<ParametricBoxProps> = ({ 
  w, h, d, pColor, sColor, isSplit, position, hasHandles, castShadow, isSelected 
}) => {
  if (!isSplit) {
    return (
      <group position={position}>
        <mesh castShadow={castShadow}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial 
            color={pColor} 
            roughness={0.6} 
            emissive={isSelected ? "#6366f1" : "#000000"}
            emissiveIntensity={isSelected ? 0.3 : 0}
          />
        </mesh>
        {hasHandles && h > 20 && (
          <>
            <Handle position={[w/2 - 4, 0, d/2 + 0.5]} />
            <Handle position={[-w/2 + 4, 0, d/2 + 0.5]} />
          </>
        )}
      </group>
    );
  }
  return (
    <group position={position}>
      {/* Top Half */}
      <mesh position={[0, h * 0.25, 0]} castShadow={castShadow}>
        <boxGeometry args={[w, h * 0.5, d]} />
        <meshStandardMaterial 
          color={pColor} 
          roughness={0.6} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>
      {/* Bottom Half */}
      <mesh position={[0, -h * 0.25, 0]} castShadow={castShadow}>
        <boxGeometry args={[w, h * 0.5, d]} />
        <meshStandardMaterial 
          color={sColor} 
          roughness={0.6} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>
      {hasHandles && h > 20 && (
        <>
          <Handle position={[2, h * 0.25, d/2 + 0.5]} />
          <Handle position={[-2, h * 0.25, d/2 + 0.5]} />
          <Handle position={[0, -h * 0.25 + 2, d/2 + 0.5]} rotation={[0,0,Math.PI/2]} />
        </>
      )}
    </group>
  );
};
