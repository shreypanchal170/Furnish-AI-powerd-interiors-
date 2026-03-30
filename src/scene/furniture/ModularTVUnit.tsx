import React from "react";

export function Handle({ position, rotation = [0, 0, 0] }: { position: [number, number, number], rotation?: [number, number, number] }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[1, 6, 1]} />
      <meshStandardMaterial color="#999" />
    </mesh>
  );
}

interface TVUnitProps {
  w: number; h: number; d: number; 
  pColor: string; sColor: string; 
  hasLED?: boolean; ledColor?: string; 
  tvSize?: number; hasSideShelves?: boolean; 
  hasVerticalSlats?: boolean; slatPosition?: 'left' | 'right' | 'both'; 
  consoleDrawers?: number; hasSpotLights?: boolean; 
  position?: [number, number, number];
  isSelected?: boolean;
}

export const ModularTVUnit: React.FC<TVUnitProps> = ({ 
  w, h, d, pColor, sColor, 
  hasLED, ledColor, tvSize, hasSideShelves, 
  hasVerticalSlats, slatPosition, consoleDrawers, hasSpotLights, position,
  isSelected
}) => {
  // Calculate TV Screen Size (16:9 aspect ratio)
  const tvDiagonal = tvSize || 55;
  const tvW = tvDiagonal * 0.87;
  const tvH = tvDiagonal * 0.49;
  
  // Console properties
  const consoleH = 15;
  const consoleD = 18;
  const consoleW = w * 0.9;
  const drawersCount = consoleDrawers !== undefined ? consoleDrawers : 3;
  const drawerW = drawersCount > 0 ? consoleW / drawersCount : consoleW;
  
  // Slat logic
  const slatW = 2; // width of a single slat
  const slatGap = 1;
  const slatZoneW = w * 0.2; // 20% of width for slats
  const numSlats = Math.floor(slatZoneW / (slatW + slatGap));

  return (
    <group position={position}>
      {/* 1. Main Back Panel */}
      <mesh position={[0, h/2, -d/2 + 2]}>
        <boxGeometry args={[w, h, 2]} />
        <meshStandardMaterial 
          color={pColor} 
          roughness={0.7} 
          emissive={isSelected ? "#6366f1" : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>

      {/* 2. Floating Console Base & Drawers */}
      <group position={[0, consoleH/2 + 5, -d/2 + consoleD/2 + 2]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[consoleW, consoleH, consoleD]} />
          <meshStandardMaterial color={sColor} roughness={0.5} />
        </mesh>
        
        {drawersCount > 0 && Array.from({ length: drawersCount }).map((_, i) => {
          const xOffset = -consoleW/2 + (drawerW / 2) + (i * drawerW);
          return (
            <group key={`drawer-${i}`}>
              {i < drawersCount - 1 && (
                <mesh position={[xOffset + drawerW/2, 0, consoleD/2 + 0.1]}>
                  <boxGeometry args={[0.2, consoleH * 0.9, 0.2]} />
                  <meshStandardMaterial color="#222" />
                </mesh>
              )}
              <Handle position={[xOffset, consoleH * 0.2, consoleD/2 + 0.5]} rotation={[0,0,Math.PI/2]} />
            </group>
          );
        })}
      </group>

      {/* 3. TV Screen Mesh */}
      <mesh position={[0, h * 0.55, -d/2 + 3.5]}>
        <boxGeometry args={[Math.min(tvW, w * 0.8), Math.min(tvH, h * 0.6), 1]} />
        <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh position={[0, h * 0.55, -d/2 + 3.4]}>
        <boxGeometry args={[Math.min(tvW, w * 0.8) + 1, Math.min(tvH, h * 0.6) + 1, 1]} />
        <meshStandardMaterial color="#222" roughness={0.8} />
      </mesh>

      {/* 4. Side Shelves */}
      {hasSideShelves && (
        <group position={[(slatPosition === 'left' || slatPosition === 'both') ? w/2 - 8 : -w/2 + 8, h * 0.55, -d/2 + 6]}>
          {[-15, 0, 15].map((yOffset) => (
            <mesh key={`shelf-${yOffset}`} position={[0, yOffset, 0]}>
              <boxGeometry args={[12, 1, 8]} />
              <meshStandardMaterial color={sColor} roughness={0.6} />
            </mesh>
          ))}
        </group>
      )}

      {/* 5. Vertical Slat Panels */}
      {hasVerticalSlats && (
        <group position={[0, h/2, -d/2 + 3]}>
          {Array.from({ length: numSlats }).map((_, i) => {
            const slatXOffset = (i * (slatW + slatGap));
            const leftSlatX = -w/2 + 2 + slatXOffset;
            const rightSlatX = w/2 - slatZoneW + 2 + slatXOffset;

            return (
              <group key={`slat-${i}`}>
                {(slatPosition === 'left' || slatPosition === 'both') && (
                  <mesh position={[leftSlatX, 0, 0]}>
                    <boxGeometry args={[slatW, h, 1]} />
                    <meshStandardMaterial color={sColor} roughness={0.4} />
                  </mesh>
                )}
                {(slatPosition === 'right' || slatPosition === 'both') && (
                  <mesh position={[rightSlatX, 0, 0]}>
                    <boxGeometry args={[slatW, h, 1]} />
                    <meshStandardMaterial color={sColor} roughness={0.4} />
                  </mesh>
                )}
              </group>
            );
          })}
        </group>
      )}

      {/* 6. LED Edge Glow Strip */}
      {hasLED && (
        <rectAreaLight
          width={w * 0.9}
          height={2}
          intensity={5}
          position={[0, consoleH + 6, -d/2 + 4]}
          color={ledColor || "#fff2cc"}
        />
      )}

      {/* 7. Spotlights */}
      {hasSpotLights && (
        <group>
          {[-w * 0.3, 0, w * 0.3].map((x, i) => (
            <pointLight
              key={`spot-${i}`}
              position={[x, h - 2, -d/2 + 6]}
              intensity={400}
              distance={h}
              decay={2}
              color="#ffffff"
            />
          ))}
        </group>
      )}
    </group>
  );
};
